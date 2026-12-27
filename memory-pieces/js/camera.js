/* CameraController: 돌리기, 다가가기, 옮기기. 마우스와 손가락을 모두 받는다. */
(function () {
  const T = THREE, S = MP.Scene, lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const V = { yaw: .78, pitch: .62, dist: 40, x: 0, y: 0, z: 0 }, W = Object.assign({}, V); let spin = 0, bounds = 11, min = 5, max = 75, hold = null;
  function place() { const c = S.cam, p = Math.cos(V.pitch); c.position.set(V.x + Math.sin(V.yaw) * p * V.dist, V.y + Math.sin(V.pitch) * V.dist, V.z + Math.cos(V.yaw) * p * V.dist); c.lookAt(V.x, V.y, V.z); c.updateMatrixWorld(); }
  /* 화면 모양에 맞추어 섬 전체가 보이는 거리 */
  function fit(size) { const w = innerWidth, h = innerHeight, vw = Math.max(120, w - S.pad.l - S.pad.r), vh = Math.max(120, h - S.pad.t - S.pad.b), t = Math.tan(16 * Math.PI / 180); return lim((size || 14.6) / t * Math.max(h / vh * .74, h / vw), 8, 170); }
  S.run(dt => { if (spin && !hold) { W.yaw += spin * dt; } let d = 0; const k = 1 - Math.pow(.00002, dt); for (const q in W) { const e = W[q] - V[q]; if (Math.abs(e) > 1e-4) { V[q] += e * k; d = 1; } else V[q] = W[q]; } if (d || spin) place(); return !!(d || spin); });
  function pan(dx, dy) { const k = V.dist * .00108 * (800 / innerHeight), s = Math.sin(W.yaw), c = Math.cos(W.yaw); W.x = lim(W.x - (dx * c + dy * s) * k * 1, -bounds, bounds); W.z = lim(W.z + (dx * s - dy * c) * k, -bounds, bounds); }
  const api = {
    V, W, place, fit, pan,
    set(o, now) { Object.assign(W, o); if (now) { Object.assign(V, W); place(); S.need(2); } }, spin(v) { spin = v; },
    limits(o) { bounds = o.bounds == null ? 11 : o.bounds; min = o.min || 5; max = o.max || 75; },
    home(now, size) { const d = fit(size); max = Math.max(75, d * 1.25); api.set({ yaw: .78, pitch: .62, dist: d, x: 0, y: size ? W.y : 0, z: 0 }, now); },
    zoom(k) { W.dist = lim(W.dist * k, min, max); }, turn(a, b) { W.yaw += a; W.pitch = lim(W.pitch + (b || 0), .1, 1.45); }, get() { return ['yaw', 'pitch', 'dist', 'x', 'y', 'z'].map(k => +W[k].toFixed(3)); }, put(a, now) { if (Array.isArray(a) && a.length === 6 && a.every(Number.isFinite)) { api.set({ yaw: a[0], pitch: lim(a[1], .1, 1.45), dist: lim(a[2], 4, 170), x: lim(a[3], -12, 12), y: lim(a[4], -2, 12), z: lim(a[5], -12, 12) }, now); return true; } }
  };
  /* 손짓 받기. h: down(e) 가 참을 주면 카메라 대신 물건을 옮긴다 */
  let H = {}, pts = new Map(), mode = '', moved = 0, last = null, start = 0; api.handler = h => { H = h || {}; pts.clear(); mode = ''; hold = null; };
  api.bind = el => {
    const two = () => { const a = [...pts.values()]; return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2, d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), a: Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) }; };
    el.addEventListener('pointerdown', e => { if (H.off) return; try { el.setPointerCapture(e.pointerId); } catch (_) { } pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); hold = 1; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (pts.size === 1) { moved = 0; start = performance.now(); mode = e.button === 2 || e.button === 1 || e.shiftKey || H.panMode ? 'pan' : H.down && H.down(e) ? 'obj' : 'turn'; last = { x: e.clientX, y: e.clientY }; } else if (pts.size === 2) { if (mode === 'obj' && H.cancel) H.cancel(); mode = 'two'; moved = 99; last = two(); } });
    el.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) { if (H.hover && e.pointerType === 'mouse') H.hover(e); return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (mode === 'two' && pts.size >= 2) { const n = two(); api.zoom(last.d / Math.max(20, n.d)); let da = n.a - last.a; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; if (Math.abs(da) < .5) api.turn(da, 0); pan(n.x - last.x, n.y - last.y); last = n; return; } moved += Math.abs(dx) + Math.abs(dy); const slack = e.pointerType === 'mouse' ? 4 : 10; if (moved < slack) return; if (mode === 'obj') H.move && H.move(e); else if (mode === 'pan') pan(dx, dy); else if (mode === 'turn') api.turn(-dx * .0062, dy * .005); });
    const up = e => { if (!pts.delete(e.pointerId)) return; if (!pts.size) { const tap = moved < (e.pointerType === 'mouse' ? 4 : 10) && e.type === 'pointerup'; if (mode === 'obj') H.up && H.up(e, tap); if (tap && mode !== 'two' && H.tap) H.tap(e); mode = ''; hold = null; } else if (mode === 'two') { mode = 'turn'; } };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('wheel', e => { if (H.off) return; e.preventDefault(); api.zoom(Math.exp(lim(e.deltaY, -120, 120) * .0016)); }, { passive: false });
  };
  MP.Camera = api;
})();
