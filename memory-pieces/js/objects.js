/* ObjectManager: 섬 위의 물건들. 작품 자료(JSON)를 화면의 입체로 바꾸고, 물건이 바닥이나 다른 물건 위에 자연스럽게 놓이게 한다. */
(function () {
  const T = THREE, S = MP.Scene, L = MP.Library, MAX = 260, ray = new T.Raycaster();
  /* 작품 자료의 물건 한 개: {i 번호, t 종류, p [x,y,z], r 돌림, s 크기, w 너비, h 키, a 앞뒤 기울기, b 옆 기울기, c {1:색}, m 재료, o 자세, f 표정, x 글씨, on 받침 물건 번호} */
  const num = (v, d, a, b) => { v = +v; return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; }, hex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : null;
  function clean(o) { if (!o || typeof o !== 'object' || !L.get(o.t)) return null; const p = Array.isArray(o.p) ? o.p : [], c = {}; [1, 2, 3].forEach(k => { const v = o.c && hex(o.c[k]); if (v) c[k] = v; }); return { i: num(o.i, 0, 0, 1e9) | 0, t: o.t, p: [num(p[0], 0, -11, 11), num(p[1], 0, -1, 24), num(p[2], 0, -11, 11)], r: num(o.r, 0, -1e4, 1e4), s: num(o.s, 1, .2, 5), w: num(o.w, 1, .3, 3), h: num(o.h, 1, .3, 3), a: num(o.a, 0, -7, 7), b: num(o.b, 0, -7, 7), c, m: S.MATS.some(m => m[0] === o.m) ? o.m : 'basic', o: MP.People.POSE[o.o] ? o.o : undefined, f: MP.People.FACE[o.f] ? o.f : undefined, x: o.x == null ? undefined : String(o.x).slice(0, 24), on: num(o.on, 0, 0, 1e9) | 0 }; }

  const geos = new Map();
  function geometry(o) { const d = L.get(o.t), pose = d.person ? o.o || d.pose : '', face = d.person ? o.f || d.face : '', k = [o.t, pose, face, o.c[1], o.c[2], o.c[3]].join(); let g = geos.get(k); if (!g) { const m = L.made(o.t, pose, face); g = new T.BufferGeometry(); ['position', 'normal', 'aGlow'].forEach(a => g.setAttribute(a, m.geo.attributes[a])); g.setIndex(m.geo.index); g.setAttribute('color', MP.Shape.paint(m, o.c)); g.boundingBox = m.geo.boundingBox; g.boundingSphere = m.geo.boundingSphere; geos.set(k, g); if (geos.size > 700) geos.delete(geos.keys().next().value); } return g; }
  function label(o, d) {
    const q = d.label, text = o.x == null ? q.def || '' : o.x, cv = document.createElement('canvas'), W = 512, H = Math.round(512 * q.h / q.w); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.fillStyle = q.color; g.textAlign = 'center'; g.textBaseline = 'middle';
    const draw = () => { g.clearRect(0, 0, W, H); const rows = text.split('\n').slice(0, 2), long = Math.max(...rows.map(r => r.length), 1); let f = Math.min(H / rows.length * .78, W / long * 1.12); const set = () => { g.font = f + 'px Jua, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif'; }; set(); while (f > 12 && rows.some(r => g.measureText(r).width > W * .97)) { f -= 3; set(); } rows.forEach((r, i) => g.fillText(r, W / 2, H / 2 + (i - (rows.length - 1) / 2) * f * 1.05 + f * .04)); }; draw();
    const t = new T.CanvasTexture(cv); S.glyphs(text, () => { draw(); t.needsUpdate = true; }); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(q.w, q.h), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false })); m.position.set(q.x, q.y, q.z); m.raycast = () => { }; return m;
  }
  /* 작품 하나를 이루는 묶음. 제작실, 박물관, 첫 화면이 함께 쓴다 */
  class Set3 {
    constructor(work) { this.g = new T.Group(); this.map = new Map(); this.data = []; this.land = new S.Land(work && work.land); this.g.add(this.land.g); this.root = new T.Group(); this.g.add(this.root); (work ? work.objects : []).forEach(o => this.add(o)); }
    mesh(o) { const m = new T.Mesh(geometry(o), S.material(o.m)); m.castShadow = o.m !== 'glass'; m.receiveShadow = true; m.userData.o = o; m.rotation.order = 'YXZ'; return m; }
    add(o) { const m = this.mesh(o); this.map.set(o.i, m); this.data.push(o); this.root.add(m); this.text(o, m); this.pose(o); return m; }
    text(o, m) { m.children.slice().forEach(c => { if (c.userData.label) { c.material.map.dispose(); c.material.dispose(); c.geometry.dispose(); m.remove(c); } }); const d = L.get(o.t); if (d.label) { const t = label(o, d); t.userData.label = 1; m.add(t); } }
    pose(o) { const m = this.map.get(o.i); if (!m) return; m.position.set(...o.p); m.rotation.set(o.a, o.r, o.b); m.scale.set(o.s * o.w, o.s * o.h, o.s * o.w); m.updateMatrixWorld(); }
    look(o) { const m = this.map.get(o.i); if (!m) return; m.geometry = geometry(o); m.material = S.material(o.m); m.castShadow = o.m !== 'glass'; m.children.forEach(c => { if (c.userData.hull) c.geometry = m.geometry; }); }
    remove(o) { const m = this.map.get(o.i); if (m) { this.text({ t: 'tree' }, m); this.root.remove(m); this.map.delete(o.i); } this.data = this.data.filter(q => q !== o); }
    get(i) { return this.data.find(o => o.i === i); }
    /* 자료 전체를 바꿔 끼운다(실행 취소). 달라진 것만 다시 만든다 */
    load(objects, land) { const now = this.land.get(); if (land.h !== now.h || land.s !== now.s) this.land.set(land); const keep = new Map(objects.map(o => [o.i, o])); this.data.slice().forEach(o => { const n = keep.get(o.i); if (!n || JSON.stringify(n) !== JSON.stringify(o)) this.remove(o); }); const have = new Map(this.data.map(o => [o.i, o])); const out = []; objects.forEach(o => { if (!have.has(o.i)) this.add(JSON.parse(JSON.stringify(o))); }); objects.forEach(o => out.push(this.get(o.i))); this.data = out; }
    lamps() { return this.data.filter(o => L.get(o.t).light).slice(0, 4).map(o => { const l = L.get(o.t).light; return { x: o.p[0], y: o.p[1] + l.y * o.s * o.h, z: o.p[2] + .25, c: l.c }; }); }
    /* (x,z)에서 내려다볼 때 처음 닿는 받침의 높이. skip에 든 물건은 없는 셈 친다 */
    rest(x, z, skip, from) { let y = this.land.top(x, z), on = 0; ray.set(new T.Vector3(x, from == null ? 40 : from, z), new T.Vector3(0, -1, 0)); ray.far = 60; const L2 = this.stands(skip); if (L2.length) { const h = ray.intersectObjects(L2, false).find(q => up(q) > .25); if (h && h.point.y > y) { y = h.point.y; on = h.object.userData.o.i; } } return { y, on }; }
    stands(skip) { return this.root.children.filter(m => m.userData.o && L.get(m.userData.o.t).stand && !(skip && skip.has(m.userData.o.i))); }
    /* 어떤 물건 위에 올라가 있는 것들까지 모두 */
    riders(i) { const out = []; let q = [i]; while (q.length) { const n = this.data.filter(o => q.includes(o.on) && !out.includes(o) && o.i !== i); out.push(...n); q = n.map(o => o.i); } return out; }
    dispose() { this.data.slice().forEach(o => this.remove(o)); this.land.dispose(); this.g.removeFromParent(); }
  }
  const nm = new T.Matrix3(), nv = new T.Vector3(); const up = h => { nm.getNormalMatrix(h.object.matrixWorld); return nv.copy(h.face.normal).applyMatrix3(nm).normalize().y; };
  MP.Objects = { MAX, Set3, clean, geometry, ray, up, num, hex };
})();
