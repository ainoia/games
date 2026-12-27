/* Shape: 기본 도형을 이어 붙여 물건 하나를 한 덩어리 입체로 만든다.
   색 적는 법: '#ff0000' 은 바꿀 수 없는 색, '1#ff0000' 은 아이가 바꿀 수 있는 첫째 색(2, 3은 둘째, 셋째 색).
   상자, 기둥, 뿔은 y가 바닥 높이이고, 공은 y가 가운데 높이다. */
window.MP = window.MP || {};
(function () {
  const T = THREE, cache = new Map();
  const memo = (k, f) => { let g = cache.get(k); if (!g) { g = f(); if (!g.index) { const n = g.attributes.position.count, a = new Uint32Array(n); for (let i = 0; i < n; i++) a[i] = i; g.setIndex(new T.BufferAttribute(a, 1)); } cache.set(k, g); } return g; };

  /* 모서리가 둥근 상자 */
  function rbox(w, h, d, r, seg) {
    r = Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001); if (r <= .004) return new T.BoxGeometry(w, h, d);
    const n = seg * 2 + 1, g = new T.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, q = g.attributes.normal, v = new T.Vector3(), c = new T.Vector3();
    const half = [w / 2, h / 2, d / 2], snap = (t, H) => { const s = Math.round((t + .5) * n) - n / 2, k = Math.abs(s) - .5; return [Math.sign(s) * (H - r), Math.sign(s) * k / seg]; };
    for (let i = 0; i < p.count; i++) {
      const a = [p.getX(i), p.getY(i), p.getZ(i)].map((t, j) => snap(t, half[j]));
      c.set(a[0][0], a[1][0], a[2][0]); v.set(a[0][1], a[1][1], a[2][1]);
      const ax = [q.getX(i), q.getY(i), q.getZ(i)], m = ax.findIndex(t => Math.abs(t) > .5);
      const e = v.toArray(); for (let j = 0; j < 3; j++) e[j] = j === m ? 1 * Math.sign(ax[j]) : Math.tan(e[j] * Math.PI / 4);
      v.set(e[0], e[1], e[2]).normalize(); q.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
    }
    return g;
  }
  const poly = pts => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); return s; };
  const star = (R, r, n) => poly([...Array(n * 2)].map((_, i) => { const a = Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }));
  const heart = k => { const s = new T.Shape(); s.moveTo(0, -.9 * k); s.bezierCurveTo(-1.5 * k, .1 * k, -.9 * k, 1.15 * k, 0, .45 * k); s.bezierCurveTo(.9 * k, 1.15 * k, 1.5 * k, .1 * k, 0, -.9 * k); return s; };

  class Shape {
    constructor() { this.p = []; this.n = []; this.c = []; this.s = []; this.g = []; this.i = []; this.base = {}; this.m = new T.Matrix4(); this.st = []; this._c = new T.Color(); }
    push(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { this.st.push(this.m.clone()); this.m.multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), typeof s === 'number' ? new T.Vector3(s, s, s) : new T.Vector3(...s))); return this; }
    pop() { this.m = this.st.pop(); return this; }
    add(geo, x, y, z, col, o) {
      o = o || {}; const M = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new T.Vector3(o.sx || 1, o.sy || 1, o.sz || 1)).premultiply(this.m), N = new T.Matrix3().getNormalMatrix(M);
      const slot = col[0] === '#' ? 0 : +col[0], hex = slot ? col.slice(1) : col; if (slot && !this.base[slot]) this.base[slot] = hex; this._c.set(hex);
      const p = geo.attributes.position, n = geo.attributes.normal, b = this.p.length / 3, v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(M); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(N).normalize(); this.n.push(v.x, v.y, v.z);
        this.c.push(this._c.r, this._c.g, this._c.b); this.s.push(slot); this.g.push(o.glow || 0);
      }
      const ix = geo.index.array; for (let i = 0; i < ix.length; i++) this.i.push(ix[i] + b); return this;
    }
    box(w, h, d, x, y, z, c, o) { o = o || {}; const r = o.r == null ? Math.min(.06, w * .22, h * .22, d * .22) : o.r, s = o.seg || 1; return this.add(memo(['b', w, h, d, r, s].join(), () => rbox(w, h, d, r, s)), x, y + h / 2, z, c, o); }
    cyl(rt, rb, h, x, y, z, c, o) { const n = (o && o.n) || 16; return this.add(memo(['c', rt, rb, h, n].join(), () => new T.CylinderGeometry(rt, rb, h, n)), x, y + h / 2, z, c, o); }
    /* 위아래 모서리가 둥근 기둥 */
    can(R, h, x, y, z, c, o) { const e = Math.min((o && o.e) || R * .22, h * .45), n = (o && o.n) || 18, k = (o && o.top) || 1; return this.add(memo(['n', R, h, e, n, k].join(), () => { const P = [[0, -h / 2]]; for (let i = 0; i <= 3; i++) { const a = i * Math.PI / 6; P.push([R - e + Math.sin(a) * e, -h / 2 + e - Math.cos(a) * e]); } for (let i = 0; i <= 3; i++) { const a = i * Math.PI / 6; P.push([(R - e + Math.cos(a) * e) * k, h / 2 - e + Math.sin(a) * e]); } P.push([0, h / 2]); return new T.LatheGeometry(P.map(q => new T.Vector2(Math.max(0, q[0]), q[1])), n); }), x, y + h / 2, z, c, o); }
    cone(r, h, x, y, z, c, o) { return this.cyl(0.0001, r, h, x, y, z, c, o); }
    sph(r, x, y, z, c, o) { const n = (o && o.n) || 14; return this.add(memo(['s', r, n].join(), () => new T.SphereGeometry(r, n, Math.round(n * .7))), x, y, z, c, o); }
    dome(r, x, y, z, c, o) { const n = (o && o.n) || 16, t = (o && o.t) || Math.PI / 2; return this.add(memo(['d', r, n, t].join(), () => new T.SphereGeometry(r, n, 8, 0, Math.PI * 2, 0, t)), x, y, z, c, o); }
    rock(r, x, y, z, c, o) { const s = (o && o.seed) || 1; return this.add(memo(['r', r, s].join(), () => { const g = new T.DodecahedronGeometry(r, 1), p = g.attributes.position, h = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(t => t.toFixed(3)).join(); if (!h.has(k)) h.set(k, .86 + .26 * Math.abs(Math.sin(h.size * 12.9 + s * 7.7))); const q = h.get(k); p.setXYZ(i, p.getX(i) * q, p.getY(i) * q, p.getZ(i) * q); } g.computeVertexNormals(); return g; }), x, y, z, c, o); }
    cap(r, l, x, y, z, c, o) { const n = (o && o.n) || 10; return this.add(memo(['k', r, l, n].join(), () => new T.CapsuleGeometry(r, l, 4, n)), x, y, z, c, o); }
    tor(R, r, x, y, z, c, o) { const a = (o && o.arc) || Math.PI * 2, n = (o && o.n) || 24; return this.add(memo(['t', R, r, a, n].join(), () => new T.TorusGeometry(R, r, 8, n, a)), x, y, z, c, o); }
    /* 옆선을 아래에서 위로 도는 차례로 맞추어 겉면이 바깥을 보게 한다 */
    lathe(pts, x, y, z, c, o) { if (pts.reduce((t, p, i) => { const q = pts[(i + 1) % pts.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0) < 0) pts = pts.slice().reverse(); return this.add(memo('l' + JSON.stringify(pts) + ((o && o.n) || 18), () => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), (o && o.n) || 18)), x, y, z, c, o); }
    tube(pts, r, c, o) { return this.add(memo('u' + JSON.stringify(pts) + r, () => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), pts.length * 5, r, 7)), 0, 0, 0, c, o); }
    ext(shape, key, d, x, y, z, c, o) { const bv = o && o.bv != null ? o.bv : .04; return this.add(memo('x' + key + d + bv, () => { const g = new T.ExtrudeGeometry(shape(), { depth: d, bevelEnabled: bv > 0, bevelSize: bv, bevelThickness: bv, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -d / 2); return g; }), x, y, z, c, o); }
    poly(pts, d, x, y, z, c, o) { return this.ext(() => poly(pts), JSON.stringify(pts), d, x, y, z, c, Object.assign({ bv: .02 }, o)); }
    star(R, d, x, y, z, c, o) { return this.ext(() => star(R, R * .5, 5), 'star' + R, d, x, y, z, c, o); }
    heart(k, d, x, y, z, c, o) { return this.ext(() => heart(k), 'heart' + k, d, x, y, z, c, o); }
    /* 두 지점을 잇는 막대 */
    bar(a, b, r, c, o) { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length(), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()), e = new T.Euler().setFromQuaternion(q); return this.add(memo(['c', r, r, 1, 8].join(), () => new T.CylinderGeometry(r, r, 1, 8)), (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, c, Object.assign({ rx: e.x, ry: e.y, rz: e.z, sy: L }, o)); }
    done() {
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('aGlow', new T.Float32BufferAttribute(this.g, 1)); g.setIndex(this.i); g.computeBoundingBox(); g.computeBoundingSphere();
      /* 아래쪽을 조금 어둡게 해서 바닥에 놓인 느낌을 준다 */
      const lo = g.boundingBox.min.y, H = Math.max(.3, g.boundingBox.max.y - lo) * .6, c = new Float32Array(this.c); for (let i = 0; i < c.length / 3; i++) { const k = .84 + .16 * Math.min(1, (this.p[i * 3 + 1] - lo) / H); c[i * 3] *= k; c[i * 3 + 1] *= k; c[i * 3 + 2] *= k; }
      return { geo: g, col: c, slot: new Uint8Array(this.s), base: this.base };
    }
  }
  /* 고른 색으로 칠한 새 색 배열. 같은 자리의 밝고 어두운 차이는 그대로 살린다. */
  const lum = c => .25 * c.r + .6 * c.g + .15 * c.b + .02;
  Shape.paint = function (made, over) {
    const c = made.col.slice(), P = {}; let any = false;
    for (const k in over) if (over[k] && made.base[k]) { P[k] = { c: new T.Color(over[k]), l: lum(new T.Color(made.base[k])) }; any = true; }
    if (any) for (let i = 0; i < made.slot.length; i++) { const q = P[made.slot[i]]; if (!q) continue; const o = i * 3, r = lum({ r: c[o], g: c[o + 1], b: c[o + 2] }) / q.l; for (let j = 0; j < 3; j++) { const v = [q.c.r, q.c.g, q.c.b][j]; c[o + j] = r <= 1 ? v * r : v + (1 - v) * Math.min(.6, (r - 1) * .5); } }
    return new T.BufferAttribute(c, 3);
  };
  MP.Shape = Shape;
})();
