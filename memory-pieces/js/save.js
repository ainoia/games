/* SaveManager: 작품과 감상 기록을 이 기기의 브라우저(IndexedDB)에 저장한다. 안 되는 브라우저에서는 localStorage를 쓴다.
   작품은 JSON 파일로 내보내고 가져올 수 있다. 밖에서 온 자료는 clean()을 거쳐 알맞은 값만 남긴다. */
(function () {
  const O = MP.Objects, S = MP.Scene, KEY = 'memory-pieces-1', N2 = S.N * S.N;
  const works = new Map(), reviews = new Map(); let db = null, way = 'idb', broken = 0;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7), str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
  const CARD = ['name', 'when', 'where', 'who', 'what', 'thing', 'feel'];

  function cleanWork(w) {
    if (!w || typeof w !== 'object' || !Array.isArray(w.objects)) return null;
    const seen = new Set(); let lost = 0, top = 1; const objects = []; w.objects.slice(0, O.MAX).forEach(o => { const c = O.clean(o); if (!c) { lost++; return; } if (!c.i || seen.has(c.i)) c.i = 0; else seen.add(c.i); objects.push(c); top = Math.max(top, c.i); }); objects.forEach(o => { if (!o.i) o.i = ++top; });
    let land = w.land; if (!land || typeof land.h !== 'string' || !new RegExp('^[0-8]{' + N2 + '}$').test(land.h) || typeof land.s !== 'string' || land.s.length !== N2 || [...land.s].some(c => !S.SC[c])) { if (land) lost++; land = S.newLand(); } else land = { h: land.h, s: land.s };
    const e = w.env || {}, D = S.defEnv(), pick = (L, v, d) => (Array.isArray(L) ? L.some(x => x[0] === v) : L[v]) ? v : d;
    const env = { mood: pick(S.MOOD, e.mood, 'day'), light: O.num(e.light, 1, .3, 1.7), sky: O.hex(e.sky) || '', back: pick(S.BACK, e.back, D.back), fog: O.num(e.fog, 0, 0, 1), fx: pick(S.FX, e.fx, 'none') };
    const card = {}, c = w.card || {}; CARD.forEach(k => card[k] = str(c[k], k === 'what' ? 300 : 80));
    const photos = (Array.isArray(w.photos) ? w.photos : []).filter(p => p && typeof p.u === 'string' && p.u.length < 1.6e6 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.u)).slice(0, 8).map(p => ({ id: str(p.id, 30) || uid(), u: p.u }));
    const t = v => Number.isFinite(+v) && +v > 0 ? +v : Date.now();
    return { v: 1, id: str(w.id, 40) || uid(), from: ['me', 'import', 'sample'].includes(w.from) ? w.from : 'me', author: str(w.author, 20), card, title: str(w.title, 40), moment: str(w.moment, 200), story: str(w.story, 600), point: str(w.point, 300), objects, land, env, cam: Array.isArray(w.cam) && w.cam.length === 6 && w.cam.every(Number.isFinite) ? w.cam.slice() : null, photos, cover: photos.some(p => p.id === w.cover) ? w.cover : (photos[0] || {}).id || '', done: !!w.done, show: w.show !== false, created: t(w.created), updated: t(w.updated), lost };
  }
  const cleanReview = r => r && typeof r === 'object' && typeof r.work === 'string' ? { id: str(r.id, 40) || uid(), work: r.work.slice(0, 40), title: str(r.title, 40), by: str(r.by, 20), a: [0, 1, 2, 3].map(i => str((r.a || [])[i], 300)), at: +r.at || Date.now() } : null;

  const req = r => new Promise((y, n) => { r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); });
  const store = (n, m) => db.transaction(n, m).objectStore(n);
  function lsPut() { localStorage.setItem(KEY, JSON.stringify({ works: [...works.values()], reviews: [...reviews.values()] })); }
  async function open() {
    try { db = await new Promise((y, n) => { const r = indexedDB.open('memory-pieces', 1); r.onupgradeneeded = () => { r.result.createObjectStore('works', { keyPath: 'id' }); r.result.createObjectStore('reviews', { keyPath: 'id' }); }; r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); r.onblocked = () => n(new Error('blocked')); setTimeout(() => n(new Error('slow')), 4000); }); db.onversionchange = () => db.close(); }
    catch (e) { way = 'ls'; try { localStorage.setItem(KEY + '-t', '1'); localStorage.removeItem(KEY + '-t'); } catch (e2) { way = 'none'; } }
    let W = [], V = []; try { if (way === 'idb') { W = await req(store('works', 'readonly').getAll()); V = await req(store('reviews', 'readonly').getAll()); } else if (way === 'ls') { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); W = d.works || []; V = d.reviews || []; } } catch (e) { broken++; }
    W.forEach(w => { const c = cleanWork(w); if (c) { if (c.lost) broken++; delete c.lost; works.set(c.id, c); } else broken++; }); V.forEach(r => { const c = cleanReview(r); if (c) reviews.set(c.id, c); });
    if (way === 'idb' && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
    return { way, broken };
  }
  async function put(kind, o) { (kind === 'works' ? works : reviews).set(o.id, o); if (way === 'idb') await req(store(kind, 'readwrite').put(o)); else if (way === 'ls') lsPut(); else throw new Error('none'); }
  async function del(kind, id) { (kind === 'works' ? works : reviews).delete(id); if (way === 'idb') await req(store(kind, 'readwrite').delete(id)); else if (way === 'ls') lsPut(); }

  const blank = card => { const now = Date.now(); return { v: 1, id: uid(), from: 'me', author: '', card: Object.assign({}, card), title: '', moment: '', story: '', point: '', objects: [], land: S.newLand(), env: S.defEnv(), cam: null, photos: [], cover: '', done: false, show: true, created: now, updated: now }; };
  const pack = (list, photo) => JSON.stringify({ app: 'memory-pieces', v: 1, at: Date.now(), works: list.map(w => Object.assign({}, w, photo ? {} : { photos: [], cover: '' })), reviews: [...reviews.values()].filter(r => list.some(w => w.id === r.work)) });
  /* 가져오기: 이미 같은 작품이 있으면 덮어쓰지 않고 새 이름표로 넣는다 */
  async function take(text) {
    let d; try { d = JSON.parse(text); } catch (e) { throw new Error('작품 파일을 읽지 못했어요. 파일이 잘렸거나 다른 파일이에요.'); }
    if (!d || d.app !== 'memory-pieces' || !Array.isArray(d.works)) throw new Error('「기억의 조각」 작품 파일이 아니에요. 다른 파일을 골라 주세요.');
    let n = 0, bad = 0, lost = 0; const ids = {};
    for (const raw of d.works.slice(0, 60)) { const w = cleanWork(raw); if (!w) { bad++; continue; } lost += w.lost; delete w.lost; const old = w.id; if (works.has(w.id) || w.from === 'sample') w.id = uid(); ids[old] = w.id; w.from = 'import'; w.done = true; await put('works', w); n++; }
    for (const raw of (Array.isArray(d.reviews) ? d.reviews : []).slice(0, 400)) { const r = cleanReview(raw); if (!r || !ids[r.work]) continue; r.work = ids[r.work]; r.id = uid(); await put('reviews', r); }
    if (!n) throw new Error('파일 안에 읽을 수 있는 작품이 없어요. 작품을 다시 내보내 주세요.'); return { n, bad, lost };
  }
  MP.Save = { open, works, reviews, blank, uid, pack, take, cleanWork, CARD, get way() { return way; }, saveWork: w => { w.updated = Date.now(); return put('works', w); }, delWork: async id => { for (const r of [...reviews.values()]) if (r.work === id) await del('reviews', r.id); await del('works', id); }, saveReview: r => put('reviews', r), delReview: id => del('reviews', id), mine: () => [...works.values()].sort((a, b) => b.updated - a.updated), coverOf: w => (w.photos.find(p => p.id === w.cover) || w.photos[0] || {}).u || w.thumb || '' };
})();
