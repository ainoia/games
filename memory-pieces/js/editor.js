/* EditorManager: 3D 제작실. 물건을 놓고, 옮기고, 고치고, 땅을 빚고, 분위기를 바꾸고, 사진을 찍는다. */
(function () {
  const T = THREE, S = MP.Scene, C = MP.Camera, L = MP.Library, O = MP.Objects, U = MP.UI, { $, h, btn, icon } = U;
  let w = null, set = null, scene = null, sel = null, tab = 'item', cat = 'nature', stamp = '', grid = null, gridOn = false, hist = [], at = -1, soon = 0, dirty = false, saveT = 0, ring, hull, busyMode = '', edge = 9.85;
  const COL = [['#ef4b4b', '빨강'], ['#ff8a3d', '주황'], ['#ffcb3d', '노랑'], ['#58b85c', '초록'], ['#3f86e0', '파랑'], ['#8b62d6', '보라'], ['#ff7fae', '분홍'], ['#94633f', '갈색'], ['#ffffff', '흰색'], ['#3b3542', '검정'], ['#a7a2b3', '회색'], ['#ffd9bd', '살구'], ['#ffc2c7', '연분홍'], ['#ffd6b0', '연주황'], ['#fff0b3', '연노랑'], ['#c4ecb8', '연두'], ['#b5ebdf', '민트'], ['#b9e2fa', '하늘'], ['#c5cdfa', '연보라'], ['#ecc9f5', '라일락'], ['#e6c9a6', '모래색'], ['#1f7a72', '청록'], ['#24407e', '남색'], ['#a3203f', '자주']];
  const SKY = [['', '자동'], ['#6db7ee', '하늘'], ['#b9e2fa', '연하늘'], ['#ff9f7a', '노을'], ['#ffc2d6', '분홍'], ['#b79bea', '보라'], ['#ffe08a', '노랑'], ['#8fd8c4', '민트'], ['#1a1f4d', '밤하늘'], ['#8a93a3', '흐림']];

  /* ---------- 물건 그림(미리 그려 둔 한 장짜리 그림에서 잘라 쓴다) ---------- */
  const TW = 14; function thumb(e, id) { const i = L.list.findIndex(d => d.id === id), rowsN = Math.ceil(L.list.length / TW); e.classList.add('th'); e.style.backgroundImage = 'url(assets/items.webp)'; e.style.backgroundSize = TW * 100 + '% ' + rowsN * 100 + '%'; e.style.backgroundPosition = (i % TW) / (TW - 1) * 100 + '% ' + Math.floor(i / TW) / (rowsN - 1) * 100 + '%'; }

  /* ---------- 되돌리기 ---------- */
  const snap = () => JSON.stringify({ o: set.data, l: set.land.get(), e: w.env });
  function commit() { clearTimeout(soon); soon = 0; const s = snap(); if (s === hist[at]) return; hist = hist.slice(0, at + 1); hist.push(s); if (hist.length > 80) hist.shift(); at = hist.length - 1; bar(); touch(); }
  function commitSoon() { clearTimeout(soon); soon = setTimeout(commit, 420); touch(); }
  function jump(d) { if (soon) commit(); const n = at + d; if (n < 0 || n >= hist.length) return; at = n; const s = JSON.parse(hist[at]), id = sel && sel.i; pickObj(null); set.load(s.o, s.l); w.env = s.e; S.applyEnv(scene, w.env); after(); if (id && set.get(id)) pickObj(set.get(id)); if (tab === 'mood') draw(); bar(); touch(); U.sfx('tap'); }
  function bar() { $('#undo').disabled = at <= 0; $('#redo').disabled = at >= hist.length - 1; }

  /* ---------- 저장: 손을 멈추면 1.5초 뒤에 저절로 저장한다 ---------- */
  function touch() { dirty = true; state('저장할 것이 있어요'); clearTimeout(saveT); saveT = setTimeout(() => save(false), 1500); }
  function state(t, cls) { const e = $('#save'); e.lastChild.textContent = t === '저장됨' ? '저장됨' : t === '저장 실패' ? '저장 실패' : '저장'; e.title = t; e.className = 'tb ' + (cls || ''); }
  function pull() { w.objects = JSON.parse(JSON.stringify(set.data)); w.land = set.land.get(); w.cam = C.get(); }
  async function save(say) { if (!w) return true; clearTimeout(saveT); pull(); dirty = false; const me = w; try { await MP.Save.saveWork(me); if (w === me && !dirty) state('저장됨', 'ok'); if (say) U.toast('작품을 저장했어요.'); return true; } catch (e) { dirty = true; if (w === me) state('저장 실패', 'bad'); U.toast(e && e.name === 'QuotaExceededError' ? '저장할 자리가 모자라요. 작품 보관함에서 사진이나 작품을 줄여 주세요.' : '이 브라우저에 저장하지 못했어요. 작품 보관함에서 파일로 내보내 주세요.', true); return false; } }

  /* ---------- 고르기 ---------- */
  function pickObj(o) {
    if (sel) { const m = set.map.get(sel.i); if (m && hull) m.remove(hull); } hull = null; sel = o; ring.visible = !!o;
    if (o) { const m = set.map.get(o.i); hull = new T.Mesh(m.geometry, S.material.outline || S.outline); hull.userData.hull = 1; hull.raycast = () => { }; hull.renderOrder = -1; m.add(hull); halo(); }
    $('#quick').hidden = !o || !!busyMode; $('#studio').classList.toggle('sel', !!o); if (o) $('#qname').textContent = L.get(o.t).n; if (!o && tab === 'fix' && !wide()) setTab('item'); else if (tab === 'fix' || wide()) drawFix(); layout(); S.need(2);
  }
  function halo() { if (!sel) return; const g = O.geometry(sel).boundingSphere, r = Math.min(4, Math.max(.35, g.radius * sel.s * sel.w * .8)); ring.scale.setScalar(r); const y = set.rest(sel.p[0], sel.p[2], new Set([sel.i, ...set.riders(sel.i).map(o => o.i)])).y; ring.position.set(sel.p[0], Math.min(y, sel.p[1]) + .06, sel.p[2]); }
  function after() { S.setLamps(scene, set.lamps()); halo(); S.shade(); if (gridOn) drawGrid(); }
  function drawGrid() { if (grid) { grid.geometry.dispose(); grid.removeFromParent(); grid = null; } if (gridOn) { grid = S.grid(set.land); scene.add(grid); } S.need(2); }

  /* ---------- 화면 좌표 ↔ 섬 ---------- */
  const nd = (x, y) => new T.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), plane = new T.Plane(), hitp = new T.Vector3(), cl = v => Math.min(edge, Math.max(-edge, v));
  function hitObj(x, y) { O.ray.setFromCamera(nd(x, y), S.cam); O.ray.far = 500; const h1 = O.ray.intersectObjects(set.root.children, false)[0]; if (h1) { const g = O.ray.intersectObject(set.land.top3, false)[0]; if (!g || g.distance > h1.distance - .05) return h1.object.userData.o; } let best = null, bd = 24; const v = new T.Vector3(); set.data.forEach(o => { const m = set.map.get(o.i), b = m.geometry.boundingBox; v.set(0, (b.min.y + b.max.y) / 2, 0).applyMatrix4(m.matrixWorld).project(S.cam); const d = Math.hypot((v.x + 1) / 2 * innerWidth - x, (1 - v.y) / 2 * innerHeight - y); if (d < bd) { bd = d; best = o; } }); return best; }
  function onPlane(x, y, py) { O.ray.setFromCamera(nd(x, y), S.cam); plane.set(new T.Vector3(0, 1, 0), -py); return O.ray.ray.intersectPlane(plane, hitp) ? hitp : null; }
  /* 손가락 아래에 있는 땅이나 받침. 옆면에 닿으면 그 앞쪽 바닥에 놓는다 */
  function ground(x, y, skip) {
    O.ray.setFromCamera(nd(x, y), S.cam); O.ray.far = 500; const L2 = [set.land.top3, ...set.stands(skip)], q = O.ray.intersectObjects(L2, false)[0]; let px, pz, from = null;
    if (q) { px = q.point.x; pz = q.point.z; from = q.point.y + .3; if (O.up(q) < .3) { const n = q.face.normal.clone().transformDirection(q.object.matrixWorld); px += n.x * .25; pz += n.z * .25; } } else { const p = onPlane(x, y, 0); if (!p) return null; px = p.x; pz = p.z; }
    if (gridOn) { px = Math.round(px * 2) / 2; pz = Math.round(pz * 2) / 2; } px = cl(px); pz = cl(pz); return Object.assign({ x: px, z: pz }, set.rest(px, pz, skip, from));
  }

  /* ---------- 놓기 ---------- */
  /* 섬에 견주어 알맞은 처음 크기. 사람과 의자, 자전거는 서로 크기가 맞아야 한다 */
  const sizeOf = d => /^(field|mountain|bighill|terrace|river|train)$/.test(d.id) ? 1.15 : d.cat === 'land' || d.cat === 'build' ? 1.6 : 2;
  /* 사람과 동물은 보는 쪽을 바라보고, 물건은 옆모습이 함께 보이게 비스듬히 놓는다 */
  const face = d => d.person || d.cat === 'animal' ? Math.round(C.W.yaw / DEG) * DEG : Math.floor(C.W.yaw / (Math.PI / 2)) * Math.PI / 2;
  let nid = 1; function make(t, x, z, y, on) { const d = L.get(t); if (set.data.length >= O.MAX) { U.toast('물건은 ' + O.MAX + '개까지 놓을 수 있어요. 쓰지 않는 것을 지우고 놓아 주세요.', true); return null; } const o = O.clean({ i: nid++, t, s: sizeOf(d), p: [x, y + (d.lift || 0), z], r: face(d), on }); set.add(o); bounce(o); return o; }
  function bounce(o) { const m = set.map.get(o.i); if (!m) return; let t = 0; const f = dt => { if (!f.on) return false; t += dt * 3.6; if (t >= 1 || !m.parent) { f.on = false; if (m.parent) set.pose(o); S.shade(); return true; } const k = 1 + Math.pow(2, -9 * t) * Math.sin((t * 9 - .75) * 2.1) * .8; m.scale.set(o.s * o.w * k, o.s * o.h * k, o.s * o.w * k); S.shade(); return true; }; f.on = true; live.push(f); }
  const live = []; S.run(dt => { let r = false; for (let i = live.length - 1; i >= 0; i--) { if (live[i](dt)) r = true; if (!live[i].on) live.splice(i, 1); } return r; });
  /* 목록에서 누르면 보고 있는 곳 가까이의 빈자리에 놓는다 */
  function drop(t) { const d = L.get(t), c = ground(innerWidth / 2 + (S.pad.l - S.pad.r) / 2, innerHeight / 2 + (S.pad.t - S.pad.b) / 2, new Set(set.data.map(o => o.i))) || { x: 0, z: 0 }; let x = c.x, z = c.z; const R = q => { const g = O.geometry(q).boundingSphere; return Math.min(2, g.radius * q.s * .62); }, r = Math.min(2, L.made(t, d.pose, d.face).geo.boundingSphere.radius * sizeOf(d) * .62); for (let i = 0; i < 90; i++) { const a = i * 2.4, k = Math.sqrt(i) * .55, X = cl(c.x + Math.cos(a) * k), Z = cl(c.z + Math.sin(a) * k); if (!set.data.some(o => Math.hypot(o.p[0] - X, o.p[2] - Z) < R(o) + r - .15)) { x = X; z = Z; break; } } const q = set.rest(x, z); const o = make(t, x, z, q.y, q.on); if (o) { U.sfx('pop'); pickObj(o); after(); commit(); } }

  /* ---------- 손짓 ---------- */
  let drag = null, stroke = null;
  const hand = {
    down(e) {
      if (busyMode) return false;
      if (tab === 'land') { const c = landHit(e); if (c < 0) return false; stroke = { done: new Set(), before: set.land.get() }; dig(c); return true; }
      if (stamp) return false; const o = hitObj(e.clientX, e.clientY); if (!o) return false; if (o !== sel) { if (e.pointerType !== 'mouse') return false; pickObj(o); U.sfx('pick'); drag = { fresh: true }; } else drag = {};
      const m = set.map.get(o.i), v = new T.Vector3(...o.p).project(S.cam); Object.assign(drag, { o, ox: (v.x + 1) / 2 * innerWidth - e.clientX, oy: (1 - v.y) / 2 * innerHeight - e.clientY, r: set.riders(o.i) }); drag.skip = new Set([o.i, ...drag.r.map(q => q.i)]); drag.lift = o.p[1] - set.rest(o.p[0], o.p[2], drag.skip, o.p[1] + .4).y; if (Math.abs(drag.lift) < .04) drag.lift = 0; void m; return true;
    },
    move(e) {
      if (stroke) { const c = landHit(e); if (c >= 0) dig(c); return; } if (!drag) return; const o = drag.o, x = e.clientX + drag.ox, y = e.clientY + drag.oy; let g; if (drag.lift > .3) { const p = onPlane(x, y, o.p[1]); if (!p) return; let X = cl(p.x), Z = cl(p.z); if (gridOn) { X = Math.round(X * 2) / 2; Z = Math.round(Z * 2) / 2; } g = Object.assign({ x: X, z: Z }, set.rest(X, Z, drag.skip)); g.y = o.p[1] - drag.lift; } else g = ground(x, y, drag.skip); if (!g) return; shift(o, drag.r, g.x - o.p[0], g.y + drag.lift - o.p[1], g.z - o.p[2]); o.on = drag.lift > .3 ? 0 : g.on; halo(); S.shade(); drag.moved = 1;
    },
    up(e, tap) { if (stroke) { stroke = null; settle(); after(); commit(); return; } if (drag) { if (drag.moved) { S.setLamps(scene, set.lamps()); U.sfx('tap'); commit(); } drag = null; } void tap; },
    cancel() { if (stroke) { set.land.set(stroke.before); const s = JSON.parse(hist[at]); set.load(s.o, s.l); stroke = null; pickObj(null); after(); } if (drag) { commit(); drag = null; } },
    tap(e) {
      if (busyMode === 'view') return; if (busyMode || tab === 'land') return;
      const o = hitObj(e.clientX, e.clientY); if (stamp) { const g = ground(e.clientX, e.clientY); if (!g) return; const n = make(stamp, g.x, g.z, g.y, g.on); if (n) { n.r = (n.i * 2.4) % 6.28; set.pose(n); U.sfx('pop'); after(); commit(); } return; }
      if (o) { if (o !== sel) { U.sfx('pick'); pickObj(o); } } else if (sel) pickObj(null);
    }
  };
  const shift = (o, r, x, y, z) => [o, ...r].forEach(q => { q.p[0] = cl(q.p[0] + x); q.p[1] = Math.min(24, Math.max(-1, q.p[1] + y)); q.p[2] = cl(q.p[2] + z); set.pose(q); });

  /* ---------- 땅 빚기 ---------- */
  const land = { mode: 'up', size: 2, s: 's' };
  function landHit(e) { O.ray.setFromCamera(nd(e.clientX, e.clientY), S.cam); O.ray.far = 500; const q = O.ray.intersectObject(set.land.top3, false)[0]; if (!q) return -1; const n = q.face.normal, up = n.y > .5; return set.land.cell(q.point.x - (up ? 0 : n.x * .1), q.point.z - (up ? 0 : n.z * .1)); }
  function dig(c) { const G = set.land, N = S.N, ci = c % N, cj = Math.floor(c / N), a = -Math.floor((land.size - 1) / 2), ch = []; for (let j = 0; j < land.size; j++) for (let i = 0; i < land.size; i++) { const x = ci + a + i, z = cj + a + j; if (x < 0 || z < 0 || x >= N || z >= N) continue; const q = z * N + x; if (stroke.done.has(q)) continue; stroke.done.add(q); const y0 = G.h[q] * S.STEP - (G.s[q] === 'a' ? .14 : 0); if (land.mode === 'up') G.h[q] = Math.min(8, G.h[q] + 1); else if (land.mode === 'down') G.h[q] = Math.max(0, G.h[q] - 1); else if (land.mode === 'flat') G.h[q] = G.h[c]; else G.s[q] = land.s; const y1 = G.h[q] * S.STEP - (G.s[q] === 'a' ? .14 : 0); if (y1 !== y0) ch.push([q, y1 - y0]); } if (ch.length || land.mode === 'paint') { G.build(); ch.forEach(k => set.data.forEach(o => { if (G.cell(o.p[0], o.p[2]) === k[0]) { o.p[1] += k[1]; set.pose(o); } })); U.sfx('dig'); S.shade(); } }
  /* 땅 모양이 바뀐 뒤 파묻힌 물건을 땅 위로 올린다 */
  function settle() { set.data.forEach(o => { const y = set.land.top(o.p[0], o.p[2]); if (o.p[1] < y - .02) { o.p[1] = y; set.pose(o); } }); }

  /* ---------- 고치기 ---------- */
  const DEG = Math.PI / 12, lim = (v, a, b) => Math.min(b, Math.max(a, v));
  function act(k, ev) {
    const o = sel; if (!o) return; const rd = set.riders(o.i), re = () => { set.pose(o); };
    const reseat = () => { const sk = new Set([o.i, ...rd.map(q => q.i)]); void sk; rd.filter(q => q.on === o.i).forEach(q => { const n = set.rest(q.p[0], q.p[2], new Set([q.i, ...set.riders(q.i).map(z => z.i)])); shift(q, set.riders(q.i), 0, n.y - q.p[1], 0); q.on = n.on; }); };
    const turn = a => { o.r = +(o.r + a).toFixed(4); re(); const c = Math.cos(a), s = Math.sin(a); rd.forEach(q => { const x = q.p[0] - o.p[0], z = q.p[2] - o.p[2]; q.p[0] = cl(o.p[0] + x * c + z * s); q.p[2] = cl(o.p[2] - x * s + z * c); q.r += a; set.pose(q); }); };
    const near = f => { const y = C.W.yaw; let x = Math.sin(y) * f, z = Math.cos(y) * f; const sk = new Set([o.i, ...rd.map(q => q.i)]), was = set.rest(o.p[0], o.p[2], sk, o.p[1] + .4).y, lift = o.p[1] - was, nx = cl(o.p[0] + x), nz = cl(o.p[2] + z), n = set.rest(nx, nz, sk, o.p[1] + 1.2); shift(o, rd, nx - o.p[0], n.y + lift - o.p[1], nz - o.p[2]); o.on = n.on; };
    const A = {
      left: () => turn(-DEG), right: () => turn(DEG), big: () => { o.s = lim(+(o.s * 1.1).toFixed(3), .2, 5); re(); reseat(); }, small: () => { o.s = lim(+(o.s / 1.1).toFixed(3), .2, 5); re(); reseat(); },
      up: () => { shift(o, rd, 0, .25, 0); o.on = 0; }, down: () => { const fl = set.rest(o.p[0], o.p[2], new Set([o.i, ...rd.map(q => q.i)]), o.p[1] + .1); const y = Math.max(fl.y, o.p[1] - .25); shift(o, rd, 0, y - o.p[1], 0); if (y === fl.y) o.on = fl.on; }, front: () => near(.5), behind: () => near(-.5),
      tall: () => { o.h = lim(+(o.h * 1.12).toFixed(3), .3, 3); re(); reseat(); }, short: () => { o.h = lim(+(o.h / 1.12).toFixed(3), .3, 3); re(); reseat(); }, wide: () => { o.w = lim(+(o.w * 1.12).toFixed(3), .3, 3); re(); }, thin: () => { o.w = lim(+(o.w / 1.12).toFixed(3), .3, 3); re(); },
      tiltf: () => { o.a = +(o.a + DEG).toFixed(4); re(); }, tiltb: () => { o.a = +(o.a - DEG).toFixed(4); re(); }, tiltl: () => { o.b = +(o.b + DEG).toFixed(4); re(); }, tiltr: () => { o.b = +(o.b - DEG).toFixed(4); re(); }, plain: () => { o.a = o.b = 0; o.w = o.h = 1; re(); reseat(); },
      floor: () => { const n = set.rest(o.p[0], o.p[2], new Set([o.i, ...rd.map(q => q.i)]), o.p[1] + .1); shift(o, rd, 0, n.y - o.p[1], 0); o.on = n.on; }
    };
    if (k === 'copy') { const q = JSON.parse(JSON.stringify(o)); if (set.data.length >= O.MAX) return U.toast('물건은 ' + O.MAX + '개까지 놓을 수 있어요.', true); q.i = nid++; const y = C.W.yaw, d = Math.min(1.6, Math.max(.5, O.geometry(o).boundingSphere.radius * o.s * .8)); const n0 = set.rest(o.p[0], o.p[2], new Set([o.i]), o.p[1] + .4).y; q.p[0] = cl(q.p[0] + Math.cos(y) * d); q.p[2] = cl(q.p[2] - Math.sin(y) * d); const n = set.rest(q.p[0], q.p[2], null, q.p[1] + .6); q.p[1] = n.y + (o.p[1] - n0); q.on = n.on; set.add(q); bounce(q); pickObj(q); U.sfx('pop'); after(); return commit(); }
    if (k === 'del') { pickObj(null); set.remove(o); rd.forEach(q => { if (q.on === o.i) { const n = set.rest(q.p[0], q.p[2], new Set([q.i, ...set.riders(q.i).map(z => z.i)])); shift(q, set.riders(q.i), 0, n.y - q.p[1], 0); q.on = n.on; } }); U.sfx('del'); after(); return commit(); }
    if (!A[k]) return; A[k](); after(); if (!ev) U.sfx('tap'); commitSoon(); if (k === 'plain') drawFix();
  }
  /* 꾹 누르고 있으면 되풀이된다 */
  function hold(b, k) { let t; const stop = () => { clearTimeout(t); t = 0; }; b.addEventListener('pointerdown', e => { if (e.button) return; const again = () => { t = setTimeout(() => { act(k, 1); again(); }, 90); }; stop(); t = setTimeout(again, 380); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, stop)); b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('click', () => act(k)); return b; }

  /* ---------- 판(도구 상자) ---------- */
  const wide = () => innerWidth >= 1180 && innerHeight >= 600;
  function setTab(t) { tab = t; document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.t === t))); if (t !== 'item' && stamp) setStamp(''); if (t === 'land' && sel) pickObj(null); $('#dock').classList.remove('shut'); draw(); layout(); }
  function draw() { ({ item: drawItems, land: drawLand, mood: drawMood, fix: drawFix })[tab](); }
  let query = '';
  function drawItems() {
    const P = $('#pane'); P.replaceChildren(); const inp = h('input', { id: 'find', type: 'search', placeholder: '물건 찾기 (예: 바다, 생일)', autocomplete: 'off', 'aria-label': '물건 찾기' }); inp.value = query; const hint = L.hint(MP.Card.text(w.card)); if (cat === 'hint' && !hint.length) cat = 'nature';
    const cats = h('div.cats', { role: 'group', 'aria-label': '갈래' }, [['all', '모두'], ...(hint.length ? [['hint', '내 기억']] : []), ...L.cats].map(c => h('button', { type: 'button', 'data-c': c[0], onclick: () => { cat = c[0]; query = inp.value = ''; fill(); } }, c[1]))), list = h('div.items', { id: 'items' });
    const st = h('button.stamp', { type: 'button', id: 'stamp', 'aria-pressed': String(!!stampOn), onclick: () => { stampOn = !stampOn; if (!stampOn) setStamp(''); st.setAttribute('aria-pressed', String(stampOn)); if (stampOn) U.toast('물건을 고르고 섬을 여러 번 눌러 보세요.'); } }, icon('stamp'), h('span', null, '여러 번 놓기'));
    function fill() { cats.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!query && b.dataset.c === cat))); const L2 = query ? L.search(query) : cat === 'all' ? L.list : cat === 'hint' ? hint : L.list.filter(d => d.cat === cat); list.replaceChildren(...L2.map(cell)); if (!L2.length) list.append(h('p.none', null, '찾는 물건이 없어요. 다른 낱말로 찾거나 「모양 조각」으로 직접 만들어 보세요.')); list.scrollTop = 0; }
    inp.addEventListener('input', () => { query = inp.value.trim(); fill(); }); P.append(h('div.find', null, h('label', null, icon('search', 22), inp), st), cats, list); fill();
  }
  let stampOn = false;
  function cell(d) {
    const p = h('span.pic'); thumb(p, d.id); const b = h('button.item', { type: 'button', 'data-id': d.id, 'aria-label': d.n, 'aria-pressed': String(stamp === d.id) }, p, h('span', null, d.n)); let from = null, made = null;
    b.addEventListener('click', () => { if (b._drag) { b._drag = false; return; } if (stampOn) { setStamp(stamp === d.id ? '' : d.id); return; } drop(d.id); });
    /* 마우스로는 목록에서 끌어다 바로 놓을 수도 있다 */
    b.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button && !stampOn) { from = [e.clientX, e.clientY]; b.setPointerCapture(e.pointerId); } });
    b.addEventListener('pointermove', e => { if (!from) return; const D = $('#dock').getBoundingClientRect(), out = e.clientX < D.left || e.clientX > D.right || e.clientY < D.top || e.clientY > D.bottom; if (!made && out && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 8) { const g = ground(e.clientX, e.clientY); if (g) { made = make(d.id, g.x, g.z, g.y, g.on); if (made) { pickObj(made); U.sfx('pop'); } } b._drag = true; } else if (made) { const sk = new Set([made.i]), g = ground(e.clientX, e.clientY, sk); if (g) { made.p = [g.x, g.y + (d.lift || 0), g.z]; made.on = g.on; set.pose(made); halo(); S.shade(); } } });
    const end = () => { if (made) { after(); commit(); } from = made = null; }; b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('dragstart', e => e.preventDefault()); return b;
  }
  function setStamp(id) { stamp = id; if (!id) { stampOn = false; const s = $('#stamp'); if (s) s.setAttribute('aria-pressed', 'false'); } if (id && sel) pickObj(null); document.querySelectorAll('.item').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id))); $('#studio').classList.toggle('stamping', !!id); $('#stamptip').hidden = !id; if (id) $('#stamptip span').textContent = L.get(id).n + ': 섬을 누를 때마다 놓여요'; }
  const chips = (list, cur, fn, cls) => h('div.chips' + (cls ? '.' + cls : ''), null, list.map(c => { const b = h('button.chip', { type: 'button', 'aria-pressed': String(c[0] === cur), 'aria-label': c[1], title: c[1], onclick: () => { b.parentNode.querySelectorAll('[aria-pressed=true]').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); fn(c[0]); } }, cls === 'sw' ? (c[0] ? null : '자동') : c[1]); if (cls === 'sw' && c[0]) b.style.background = c[0]; return b; }));
  const sec = (t, ...k) => h('section', null, h('h3', null, t), k);
  function drawLand() {
    const P = $('#pane'); P.replaceChildren(h('div.scroll', null, h('p.hintline', null, '도구를 고르고 섬 위를 문질러 보세요.'),
      sec('도구', h('div.modes', null, [['up', 'up', '높이기'], ['down', 'down', '낮추기'], ['flat', 'minus', '평평하게'], ['paint', 'brush', '칠하기']].map(m => { const b = btn('mode', m[1], m[2], () => { land.mode = m[0]; drawLand(); }, { 'aria-pressed': String(land.mode === m[0]) }); return b; }))),
      sec('크기', chips([[1, '한 칸'], [2, '네 칸'], [3, '아홉 칸'], [5, '넓게']], land.size, v => land.size = v)),
      sec('겉면', h('div.surf', null, S.SURF.map(s => h('button', { type: 'button', 'aria-pressed': String(land.mode === 'paint' && land.s === s[0]), onclick: () => { land.s = s[0]; land.mode = 'paint'; drawLand(); } }, h('i', { style: { background: s[2] } }), s[1])))),
      sec('섬 전체', h('div.row', null, btn('soft', 'brush', '고른 겉면으로 모두 칠하기', () => { const g = set.land.get(); g.s = land.s.repeat(400); set.land.set(g); settle(); set.data.forEach(() => 0); after(); commit(); U.sfx('dig'); }), btn('soft', 'minus', '섬을 평평하게', () => { const g = set.land.get(), old = set.data.map(o => o.p[1] - set.land.top(o.p[0], o.p[2])); g.h = '0'.repeat(400); set.land.set(g); set.data.forEach((o, i) => { o.p[1] = set.land.top(o.p[0], o.p[2]) + old[i]; set.pose(o); }); after(); commit(); U.sfx('dig'); })))));
  }
  function drawMood() {
    const e = w.env, up = (k, v) => { w.env = Object.assign({}, w.env, { [k]: v }); S.applyEnv(scene, w.env); S.setLamps(scene, set.lamps()); commitSoon(); }, sl = (id, t, k, a, b, st, l, r) => { const i = h('input', { type: 'range', id, min: String(a), max: String(b), step: String(st), 'aria-label': t }); i.value = w.env[k]; i.addEventListener('input', () => up(k, +i.value)); return sec(t, h('div.slide', null, h('small', null, l), i, h('small', null, r))); };
    $('#pane').replaceChildren(h('div.scroll', null, sec('날씨와 시간', h('div.moods', null, Object.entries(S.MOOD).map(([k, m]) => h('button', { type: 'button', 'aria-pressed': String(e.mood === k), onclick: () => { up('mood', k); drawMood(); } }, h('i', { style: { background: `linear-gradient(${m.top},${m.bot})` } }), m.n)))), sl('light', '빛의 밝기', 'light', .4, 1.6, .05, '어둡게', '밝게'), sec('하늘 색', chips(SKY, e.sky, v => up('sky', v), 'sw')), sec('배경', chips(S.BACK, e.back, v => up('back', v))), sl('fog', '안개', 'fog', 0, 1, .05, '없음', '짙게'), sec('둘레에 떠다니는 것', chips(S.FX, e.fx, v => up('fx', v)))));
  }
  let slot = 1;
  function drawFix() {
    const P = wide() ? $('#side') : $('#pane'); if (!wide() && tab !== 'fix') return; if (!sel) { P.replaceChildren(h('p.hintline', null, '섬에 있는 물건을 누르면 색과 모양을 바꿀 수 있어요.')); return; } const o = sel, d = L.get(o.t), look = () => { set.look(o); if (hull) hull.geometry = set.map.get(o.i).geometry; S.shade(); commitSoon(); }; if (slot > d.s.length) slot = 1; const m = L.made(o.t, d.person ? o.o || d.pose : '', d.person ? o.f || d.face : ''), cur = () => o.c[slot] || m.base[slot];
    const rep = (k, i, t) => hold(btn('mini', i, t, null, { 'aria-label': t }), k), cust = h('input', { type: 'color', id: 'cust', 'aria-label': '다른 색 고르기', value: cur() }); cust.addEventListener('input', () => { o.c = Object.assign({}, o.c, { [slot]: cust.value }); look(); });
    const wear = f => { const g = O.geometry(o); void g; f(); look(); };
    P.replaceChildren(h('div.scroll', null, h('h2.fixname', null, d.n),
      sec('색', d.s.length > 1 && chips(d.s.map((n, i) => [i + 1, n]), slot, v => { slot = v; drawFix(); }, 'slot'), h('div.pal', null, COL.map(c => h('button', { type: 'button', 'aria-label': c[1], title: c[1], 'aria-pressed': String(cur().toLowerCase() === c[0]), style: { background: c[0] }, onclick: e => { o.c = Object.assign({}, o.c, { [slot]: c[0] }); P.querySelectorAll('.pal button').forEach(b => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true'); cust.value = c[0]; look(); U.sfx('tap'); } }))), h('div.row', null, h('label.cust', null, cust, h('span', null, '다른 색')), btn('soft', 'fresh', '처음 색으로', () => { o.c = {}; look(); drawFix(); }))),
      d.label && sec('글씨', (() => { const i = h('input', { id: 'words', maxlength: '24', placeholder: '하고 싶은 말을 써요' }); i.value = o.x == null ? d.label.def || '' : o.x; i.addEventListener('input', () => { o.x = i.value; set.text(o, set.map.get(o.i)); S.need(2); commitSoon(); }); return i; })()),
      d.person && sec('표정', chips(Object.entries(MP.People.FACE), o.f || d.face, v => wear(() => o.f = v))), d.person && !d.fixPose && sec('자세', chips(Object.entries(MP.People.POSE).map(([k, v]) => [k, v.n]), o.o || d.pose, v => wear(() => o.o = v))),
      sec('재료', chips(S.MATS, o.m, v => { o.m = v; look(); })),
      sec('모양', h('div.grid4', null, rep('tall', 'up', '길쭉하게'), rep('short', 'down', '납작하게'), rep('wide', 'plus', '넓게'), rep('thin', 'minus', '좁게'), rep('tiltf', 'turnr', '앞으로 기울이기'), rep('tiltb', 'turnl', '뒤로 기울이기'), rep('tiltl', 'turnl', '왼쪽으로 기울이기'), rep('tiltr', 'turnr', '오른쪽으로 기울이기')), h('div.row', null, btn('soft', 'fresh', '처음 모양으로', () => act('plain')), btn('soft', 'drop', '바닥에 내려놓기', () => act('floor'))))));
  }
  function toFix() { if (wide()) { $('#side').scrollTop = 0; return; } setTab('fix'); }

  /* ---------- 자리 잡기 ---------- */
  function layout() {
    if (!w) return; const W = innerWidth, H = innerHeight, up = H > W * 1.05, st = $('#studio'); st.classList.toggle('port', up); st.classList.toggle('wide', wide()); $('#side').hidden = !wide() || !sel || !!busyMode; const D = $('#dock'); D.hidden = !!busyMode; if (busyMode) return S.setPad(busyMode === 'photo' ? { b: up ? 210 : 120, t: 56 } : {}); const r = D.getBoundingClientRect(); st.style.setProperty('--dh', up ? r.height + 'px' : '0px'); st.style.setProperty('--dw', up ? '0px' : r.width + 'px'); S.setPad(up ? { b: r.height, t: 100 } : { l: r.width, t: 50, r: $('#side').hidden ? 0 : 290 });
  }

  /* ---------- 미리보기와 사진 ---------- */
  function mode(m) { busyMode = m; pickObj(null); setStamp(''); $('#studio').dataset.mode = m; if (m) { ring.visible = false; if (grid) grid.visible = false; } else if (grid) grid.visible = true; C.spin(m === 'view' ? .16 : 0); layout(); frame(); S.need(3); }
  function frame() { const f = $('#frame'); f.hidden = busyMode !== 'photo'; if (f.hidden) return; const p = S.pad, vw = innerWidth - 24, vh = innerHeight - p.t - p.b - 12, k = Math.min(vw / 4, vh / 3), fw = k * 4, fh = k * 3; Object.assign(f.style, { width: fw + 'px', height: fh + 'px', left: (innerWidth - fw) / 2 + 'px', top: p.t + (innerHeight - p.t - p.b - fh) / 2 + 'px' }); f._h = fh; }
  function take(fw) { const R = S.R, c = S.cam, fov = c.fov, vis = grid && grid.visible, rg = ring.visible; if (hull) hull.visible = false; ring.visible = false; if (grid) grid.visible = false; const H = $('#frame')._h && busyMode === 'photo' ? $('#frame')._h : innerHeight; R.setPixelRatio(1); R.setSize(fw, fw * .75, false); c.clearViewOffset(); c.aspect = 4 / 3; if (busyMode === 'photo') c.fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * H / innerHeight) * 180 / Math.PI; c.updateProjectionMatrix(); R.shadowMap.needsUpdate = true; R.render(scene, c); const u = R.domElement.toDataURL('image/jpeg', .86); c.fov = fov; if (hull) hull.visible = true; ring.visible = rg; if (grid) grid.visible = vis; S.size(); return u; }
  function shoot() { if (w.photos.length >= 8) return U.toast('사진은 여덟 장까지예요. 아래 사진을 눌러 지우고 찍어 주세요.', true); const p = { id: MP.Save.uid(), u: take(1200) }; w.photos.push(p); if (!w.cover) w.cover = p.id; U.sfx('shot'); const f = $('#flash'); f.className = ''; void f.offsetWidth; f.className = 'on'; strip(); touch(); }
  function strip() { $('#strip').replaceChildren(...w.photos.map(p => h('button', { type: 'button', 'aria-label': p.id === w.cover ? '대표 사진' : '사진', onclick: () => MP.Gallery.photo(w, p, () => { strip(); touch(); }) }, h('img', { src: p.u, alt: '' }), p.id === w.cover && h('b', null, '대표')))); }
  /* 사진이 없으면 처음 시점에서 한 장 찍어 대표 사진으로 쓴다 */
  function autoCover() { if (w.photos.length) return; const v = C.get(); mode('photo'); C.home(true); const p = { id: MP.Save.uid(), u: take(1200) }; w.photos.push(p); w.cover = p.id; mode(''); C.put(v, true); }

  /* ---------- 완성 ---------- */
  function finish() {
    pickObj(null); if (!set.data.length) return U.toast('섬이 비어 있어요. 떠오르는 것을 하나라도 놓아 보세요.', true); autoCover();
    const F = { title: U.field('f-title', '작품 제목', w.title || w.card.name, { max: 40 }), author: U.field('f-author', '만든 사람', w.author, { max: 20, ph: '이름이나 별명' }), moment: U.field('f-moment', '내가 표현한 특별한 순간', w.moment || [w.card.when, w.card.where, w.card.name].filter(Boolean).join(', '), { max: 200 }), story: U.field('f-story', '작품에 담은 이야기', w.story, { rows: 4, max: 600, ph: '그때 어떤 일이 있었고, 어떤 마음이었는지 써 보세요.' }), point: U.field('f-point', '가장 중요하게 표현한 부분', w.point, { rows: 2, max: 300, ph: '무엇을 크게, 어떤 색으로, 어디에 놓았나요?' }) }, v = k => F[k].querySelector('input,textarea').value.trim();
    U.open('작품 완성하기', h('div.cardform', null, h('div.two', null, F.title, F.author), F.moment, F.story, F.point, h('p.say.sm', null, '다 쓰지 않아도 돼요. 나의 작품실에서 언제든 고칠 수 있어요.')), { cls: 'lg paper', keep: true, foot: c => [h('p.err', { id: 'f-err' }), btn('soft', '', '더 만들래요', () => c()), btn('main', 'check', '완성해서 전시하기', async () => { if (!v('title')) { $('#f-err').textContent = '작품 제목을 써 주세요.'; F.title.querySelector('input').focus(); return; } Object.keys(F).forEach(k => w[k] = v(k)); w.done = true; w.show = true; if (!await save(false)) { $('#f-err').textContent = '저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.'; return; } const id = w.id; c(); U.sfx('done'); MP.Game.go('room', id); U.toast('작품이 완성되었어요. 기억 박물관에도 전시했어요.'); })] });
  }
  async function leave() { if (soon) commit(); if (dirty) await save(false); MP.Game.go('lobby'); }

  /* ---------- 열고 닫기 ---------- */
  function init() {
    const Q = [['left', 'turnl', '왼쪽 돌리기'], ['right', 'turnr', '오른쪽 돌리기'], ['big', 'big', '크게'], ['small', 'small', '작게'], ['up', 'up', '높이 올리기'], ['down', 'down', '높이 내리기'], ['front', 'front', '앞으로'], ['behind', 'behind', '뒤로'], ['copy', 'copy', '복제'], ['del', 'trash', '삭제']], short = { left: '왼쪽', right: '오른쪽', up: '올리기', down: '내리기' };
    $('#qbtns').append(btn('q fix', 'brush', '꾸미기', toFix, { id: 'q-fix' }), ...Q.map(q => { const b = btn('q', q[1], short[q[0]] || q[2], null, { 'aria-label': q[2], id: 'q-' + q[0] }); return q[0] === 'copy' || q[0] === 'del' ? (b.addEventListener('click', () => act(q[0])), b) : hold(b, q[0]); }));
    const on = (id, f) => $(id).addEventListener('click', f); document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => { if (b.dataset.t === tab && b.dataset.t !== 'fix') { $('#dock').classList.toggle('shut'); layout(); } else setTab(b.dataset.t); }));
    on('#undo', () => jump(-1)); on('#redo', () => jump(1)); on('#save', () => { if (soon) commit(); save(true); }); on('#exit', leave); on('#t-card', () => MP.Card.peek(w, async () => { const r = await MP.Card.form(w.card, false, w.author); if (r) { w.card = r.card; w.author = r.author; if (tab === 'item') drawItems(); touch(); U.toast('기억 카드를 고쳤어요.'); } }));
    on('#t-view', () => { mode('view'); }); on('#t-photo', () => { mode('photo'); strip(); }); on('#t-done', finish); on('#v-exit', () => mode('')); on('#p-exit', () => mode('')); on('#p-shot', shoot); on('#p-in', () => C.zoom(.86)); on('#p-out', () => C.zoom(1.16)); on('#stamptip', () => setStamp(''));
    on('#t-reset', async () => { if (await U.ask('처음부터 다시 할까요?', '섬에 놓은 물건과 땅, 분위기가 모두 지워져요. 기억 카드와 사진은 남아요.', '모두 지우기', '그대로 둘래요', true)) { pickObj(null); set.load([], S.newLand()); w.env = S.defEnv(); S.applyEnv(scene, w.env); after(); commit(); if (tab === 'mood') draw(); U.toast('섬을 비웠어요. 되돌리기를 누르면 다시 살릴 수 있어요.'); } });
    on('#c-left', () => C.turn(-Math.PI / 4)); on('#c-right', () => C.turn(Math.PI / 4)); on('#c-in', () => C.zoom(.8)); on('#c-out', () => C.zoom(1.25)); on('#c-home', () => { C.home(); }); on('#c-pan', () => { hand.panMode = !hand.panMode; $('#c-pan').setAttribute('aria-pressed', String(hand.panMode)); U.toast(hand.panMode ? '끌면 화면이 옮겨져요. 다시 누르면 꺼져요.' : '끌면 화면이 돌아가요.'); }); on('#c-grid', () => { gridOn = !gridOn; $('#c-grid').setAttribute('aria-pressed', String(gridOn)); drawGrid(); if (gridOn) U.toast('격자를 켰어요. 물건이 칸에 맞추어 움직여요.'); });
    const rg = new T.RingGeometry(1, 1.13, 48); rg.rotateX(-Math.PI / 2); ring = new T.Mesh(rg, new T.MeshBasicMaterial({ color: '#ff5f7f', transparent: true, opacity: .9, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4 })); ring.visible = false;
    addEventListener('keydown', e => {
      if (!w || U.busy || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (busyMode) { if (e.key === 'Escape') mode(''); return; } if (e.ctrlKey || e.metaKey) { if (k === 'z') { e.preventDefault(); jump(e.shiftKey ? 1 : -1); } if (k === 'y') { e.preventDefault(); jump(1); } if (k === 'd') { e.preventDefault(); act('copy'); } if (k === 's') { e.preventDefault(); save(true); } return; }
      if (!sel) return; const m = { delete: 'del', backspace: 'del', arrowup: 'behind', arrowdown: 'front', q: 'left', e: 'right', '+': 'big', '=': 'big', '-': 'small', pageup: 'up', pagedown: 'down' }[k]; if (m) { e.preventDefault(); act(m); } else if (k === 'escape') pickObj(null); else if (k === 'arrowleft' || k === 'arrowright') { e.preventDefault(); const y = C.W.yaw, f = k === 'arrowleft' ? -.5 : .5, r = set.riders(sel.i), sk = new Set([sel.i, ...r.map(q => q.i)]), a = set.rest(sel.p[0], sel.p[2], sk, sel.p[1] + .4).y, X = cl(sel.p[0] + Math.cos(y) * f), Z = cl(sel.p[2] - Math.sin(y) * f), n = set.rest(X, Z, sk, sel.p[1] + 1.2); shift(sel, r, X - sel.p[0], n.y - a, Z - sel.p[2]); after(); commitSoon(); }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden && w) { if (soon) commit(); if (dirty) save(false); } }); addEventListener('pagehide', () => { if (w && dirty) save(false); }); addEventListener('baeum-menu-leave', () => { if (w) { if (soon) commit(); if (dirty) save(false); } });
  }
  function enter(work, sc) {
    w = work; scene = sc; set = new O.Set3(w); nid = Math.max(0, ...set.data.map(o => o.i)) + 1; scene.add(set.g, ring); S.applyEnv(scene, w.env); tab = 'item'; cat = L.hint(MP.Card.text(w.card)).length ? 'hint' : 'nature'; query = ''; stampOn = false; stamp = ''; busyMode = ''; $('#studio').dataset.mode = ''; sel = null; hull = null; ring.visible = false; hand.panMode = false; $('#c-pan').setAttribute('aria-pressed', 'false'); $('#quick').hidden = true; $('#stamptip').hidden = true; $('#frame').hidden = true; hist = []; at = -1; hist.push(snap()); at = 0; dirty = false; bar(); state('저장됨', 'ok'); S.use(scene); C.spin(0); C.limits({}); setTab('item'); C.home(true); if (w.cam) C.put(w.cam, true); C.handler(hand); after();
  }
  function exit() { if (!w) return; clearTimeout(saveT); clearTimeout(soon); soon = 0; pickObj(null); if (grid) { grid.geometry.dispose(); grid.removeFromParent(); grid = null; } gridOn = false; $('#c-grid').setAttribute('aria-pressed', 'false'); set.dispose(); ring.removeFromParent(); C.spin(0); w = null; set = null; }
  MP.Editor = { init, enter, exit, thumb, TW, layout: () => { layout(); frame(); if (w && tab === 'fix' && wide()) setTab('item'); if (w && wide()) drawFix(); }, get work() { return w; }, get set() { return set; }, get sel() { return sel; }, pickObj, act, drop, jump, save, take };
})();
