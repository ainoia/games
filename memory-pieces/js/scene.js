/* SceneManager: 화면 그리기, 빛과 그림자, 하늘과 날씨, 재료, 땅.
   바뀐 것이 있을 때만 다시 그려서 태블릿이 뜨거워지지 않게 한다(need). */
(function () {
  const T = THREE, N = 20, STEP = .5;
  const PHONE = Math.min(screen.width, screen.height) < 700;
  const U = { uGlow: { value: .3 }, uTime: { value: 0 } };

  /* ---------- 재료: 같은 물건도 나무, 돌, 천처럼 보이게 한다 ---------- */
  const MATS = [['basic', '기본'], ['clay', '점토'], ['wood', '나무'], ['stone', '돌'], ['metal', '금속'], ['glass', '유리'], ['cloth', '천']];
  const PAT = {
    clay: 'float n1=vn(vOP*7.)*.6+vn(vOP*19.)*.4; diffuseColor.rgb*=.86+.24*n1;',
    wood: 'float r=length(vOP.xz+vec2(.31,.17))*9.+vn(vOP*vec3(2.,.6,2.))*3.+vOP.y*.6; float n1=.5+.5*sin(r*3.1); float n2=vn(vOP*vec3(26.,1.6,26.)); diffuseColor.rgb*=mix(vec3(.66,.52,.42),vec3(1.06,1.,.94),.35*n1+.65*n2);',
    stone: 'float n1=vn(vOP*4.); float n2=vn(vOP*28.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33))),.35)*(.62+.38*n1+.24*step(.74,n2)-.2*step(n2,.2));',
    cloth: 'vec3 q=vOP*34.; float n1=.5+.25*(sin(q.x+q.z)+sin(q.y*1.05+q.z*.4)); diffuseColor.rgb*=.8+.3*n1;',
    metal: 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92),.12)*(.92+.12*vn(vOP*vec3(2.,60.,2.)));', glass: '', basic: ''
  };
  const NOISE = 'float vh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),f.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),f.x),f.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),f.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
  const mats = {};
  function material(k) {
    if (!PAT.hasOwnProperty(k)) k = 'basic'; if (mats[k]) return mats[k];
    const o = { vertexColors: true, roughness: .78, metalness: 0, envMapIntensity: .35 };
    if (k === 'metal') Object.assign(o, { roughness: .24, metalness: .85, envMapIntensity: 1.5 }); if (k === 'glass') Object.assign(o, { roughness: .06, transparent: true, opacity: .46, envMapIntensity: 1.6 }); if (k === 'clay' || k === 'cloth' || k === 'stone') o.roughness = .97;
    const m = new T.MeshStandardMaterial(o);
    m.onBeforeCompile = s => {
      s.uniforms.uGlow = U.uGlow;
      s.vertexShader = 'attribute float aGlow;varying float vGl;varying vec3 vOP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGl=aGlow;vOP=position;');
      s.fragmentShader = 'uniform float uGlow;varying float vGl;varying vec3 vOP;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif(vGl<.05){' + PAT[k] + '}').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*vGl*uGlow;');
    }; m.customProgramCacheKey = () => 'mp-' + k; return mats[k] = m;
  }
  const outline = new T.MeshBasicMaterial({ color: '#ffffff', side: T.BackSide, toneMapped: false });
  outline.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvec4 cn=projectionMatrix*vec4(normalize(normalMatrix*normal),0.);gl_Position.xy+=normalize(cn.xy+1e-5)*.0045*gl_Position.w;gl_Position.z+=.5/gl_Position.w;'); };

  /* ---------- 그리는 도구 ---------- */
  let R, scene, cam, env, need = 2, loops = [], small = PHONE;
  function init(canvas) {
    R = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
    cam = new T.PerspectiveCamera(32, 1, .5, 400);
    const e = new T.Scene(); e.background = new T.Color('#b9c6dd'); [['#ffffff', 0, 9, 0, 9], ['#ffe2b8', 8, 3, 3, 4], ['#a9c6ff', -8, 2, -4, 4], ['#8a7a90', 0, -9, 0, 9]].forEach(a => { const m = new T.Mesh(new T.BoxGeometry(a[4], a[4], a[4]), new T.MeshBasicMaterial({ color: a[0] })); m.position.set(a[1], a[2], a[3]); e.add(m); });
    const pm = new T.PMREMGenerator(R); env = pm.fromScene(e, .04).texture; pm.dispose();
    canvas.addEventListener('webglcontextrestored', () => { need = 3; R.shadowMap.needsUpdate = true; });
    const tick = t => { requestAnimationFrame(tick); let live = false; const dt = Math.min(.05, (t - (tick.t || t)) / 1000); tick.t = t; U.uTime.value += dt; loops.forEach(f => { if (f(dt, U.uTime.value)) live = true; }); if (live) need = Math.max(need, 1); if (need > 0 && scene) { need--; R.render(scene, cam); } };
    requestAnimationFrame(tick);
  }
  /* 안쪽 여백: 옆이나 아래에 판이 떠 있으면 남은 자리의 가운데에 섬을 둔다 */
  const pad = { l: 0, r: 0, t: 0, b: 0 };
  function size() { const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.6 : 2)); R.setSize(w, h); cam.aspect = w / h; cam.setViewOffset(w, h, (pad.r - pad.l) / 2, (pad.b - pad.t) / 2, w, h); cam.updateProjectionMatrix(); need = 2; }
  function setPad(p) { Object.assign(pad, { l: 0, r: 0, t: 0, b: 0 }, p); size(); }

  /* ---------- 하늘, 빛, 날씨 ---------- */
  const MOOD = {
    day: { n: '맑은 낮', top: '#6db7ee', bot: '#e4f4fb', sun: '#fff1d6', si: 2.5, hi: 1.25, hs: '#dff0ff', hg: '#c9b79a', glow: .1, dir: [9, 15, 7], back: '#a9cfe0' },
    dusk: { n: '노을', top: '#7b6bb8', bot: '#ffb98a', sun: '#ffb070', si: 2.5, hi: 1.0, hs: '#ffc9b8', hg: '#a5788c', glow: .6, dir: [13, 7, 3], back: '#c58fa0' },
    night: { n: '밤', top: '#141a45', bot: '#3d4a8c', sun: '#a9bdff', si: 1.05, hi: .75, hs: '#7f8fdc', hg: '#39406e', glow: 1.15, dir: [-7, 14, 6], back: '#2c3570', stars: 1 },
    rain: { n: '비 오는 날', top: '#7f93ab', bot: '#c9d5de', sun: '#dfe8f2', si: 1.1, hi: 1.35, hs: '#d5e2ee', hg: '#9a9aa8', glow: .45, dir: [6, 16, 6], back: '#8fa3b5', fall: 'rain' },
    snow: { n: '눈 오는 날', top: '#a9c4e2', bot: '#f0f5fb', sun: '#ffffff', si: 1.7, hi: 1.45, hs: '#f0f6ff', hg: '#b9c3d8', glow: .3, dir: [8, 15, 7], back: '#c3d3e6', fall: 'snow' }
  };
  const BACK = [['none', '하늘만'], ['hills', '산과 들'], ['sea', '바다'], ['city', '도시'], ['forest', '숲'], ['room', '방 안']];
  const FX = [['none', '없음'], ['petal', '꽃잎'], ['leaf', '낙엽'], ['firefly', '반딧불'], ['bubble', '비눗방울'], ['confetti', '색종이'], ['twinkle', '반짝이']];
  const defEnv = () => ({ mood: 'day', light: 1, sky: '', back: 'hills', fog: 0, fx: 'none' });

  function world() {
    const s = new T.Scene(); s.environment = env; s.fog = new T.Fog('#ffffff', 60, 200);
    const hemi = new T.HemisphereLight('#fff', '#999', 1); s.add(hemi);
    const sun = new T.DirectionalLight('#fff', 2); sun.castShadow = true; const c = sun.shadow.camera; c.left = c.bottom = -15.5; c.right = c.top = 15.5; c.near = 1; c.far = 60; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .035; sun.shadow.radius = 3; s.add(sun, sun.target);
    const lamps = [0, 1, 2, 3].map(() => { const l = new T.PointLight('#ffd9a0', 0, 7, 1.6); s.add(l); return l; });
    const sky = new T.Mesh(new T.SphereGeometry(180, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() }, st: { value: 0 } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;uniform float st;varying vec3 p;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 d=normalize(p);float t=smoothstep(-.35,.55,d.y);vec3 c=mix(b,a,t);if(st>.5){vec3 g=floor(d*70.);vec3 f=fract(d*70.)-.5;float k=step(.985,h(g))*smoothstep(.32,.0,length(f));c+=k*vec3(.9,.88,.75)*smoothstep(-.3,.1,d.y);}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' })); sky.renderOrder = -10; s.add(sky);
    s.userData = { back: null, fx: null, hemi, sun, lamps, sky }; return s;
  }
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  function backdrop(k, m) {
    const g = new T.Group(); g.userData.k = k; if (k === 'none') return g; const b = new MP.Shape(), mix = (c, t) => '#' + new T.Color(c).lerp(new T.Color(m.back), t).getHexString();
    if (k === 'hills') { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = 122 + (i % 2) * 18 + rnd(i) * 8, q = 42 + rnd(i + 40) * 14; b.sph(q, Math.cos(a) * r, -33, Math.sin(a) * r, mix(i % 2 ? '#c4ecb4' : '#aee0a6', .22 + (i % 2) * .14), { n: 28, sy: .5 }); } for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283 + .2, r = 150 + rnd(i) * 10, h = 34 + rnd(i + 9) * 18; b.cone(30, h, Math.cos(a) * r, -38, Math.sin(a) * r, mix('#8fb3c4', .62), { n: 7 }); } }
    /* 언덕 아래를 덮는 구름바다 */
    if (k === 'hills') for (let i = 0; i < 54; i++) { const a = i * 2.4, r = 104 + (i % 6) * 9 + rnd(i) * 6; b.sph(10 + rnd(i + 3) * 8, Math.cos(a) * r, -37 + rnd(i + 8) * 3, Math.sin(a) * r, mix('#ffffff', .06 + (i % 3) * .05), { n: 16, sy: .5, glow: .3 }); }
    if (k === 'sea') { b.can(150, 1, 0, -5.4, 0, mix('#5cc0e4', .12), { n: 48, e: .1 }); for (let i = 0; i < 90; i++) { const a = rnd(i) * 6.283, r = 17 + rnd(i + 99) * 75; b.box(2 + rnd(i + 7) * 3, .03, .16, Math.cos(a) * r, -4.38, Math.sin(a) * r, '#eefaff', { r: 0 }); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .5, r = 62 + rnd(i) * 22; b.sph(8 + rnd(i + 3) * 4, Math.cos(a) * r, -6, Math.sin(a) * r, mix('#86c98d', .3), { sy: .75, n: 16 }); b.can(10, 1.4, Math.cos(a) * r, -5, Math.sin(a) * r, mix('#f3dca8', .15), { n: 18 }); } }
    if (k === 'city') for (let q = 0; q < 2; q++) for (let i = 0; i < 26; i++) { const a = (i + q * .5) / 26 * 6.283, r = 52 + q * 20 + rnd(i) * 6, h = 14 + rnd(i + q * 31) * 22, w = 6 + rnd(i + 5) * 4, x = Math.cos(a) * r, z = Math.sin(a) * r; b.push(x, -16, z, 0, -a + Math.PI / 2, 0); b.box(w, h + q * 6, w, 0, 0, 0, mix(['#f2b8a0', '#a9c4ea', '#f7dba0', '#c5b4e6', '#a6d6c8'][i % 5], .25 + q * .25), { r: .3 }); if (!q) for (let y = 10; y < h - 2; y += 3) for (let u = -1; u <= 1; u++) b.box(w * .16, 1.3, .2, u * w * .28, y, -w / 2, '#ffe9b0', { r: 0, glow: rnd(i * 9 + y + u) > .4 ? .9 : .1 }); b.pop(); }
    if (k === 'forest') for (let q = 0; q < 3; q++) for (let i = 0; i < 30; i++) { const a = (i + rnd(i + q * 50) * .7) / 30 * 6.283, r = 34 + q * 14 + rnd(i) * 5, h = 13 + rnd(i + q * 17) * 9; b.push(Math.cos(a) * r, -13, Math.sin(a) * r); b.cyl(.8, 1, 6, 0, 0, 0, mix('#8f6547', q * .25), { n: 6 }); const c = mix(i % 3 ? '#5fae7a' : '#7cc284', q * .27); b.cone(4.6, h * .62, 0, 4, 0, c, { n: 8 }); b.cone(3.4, h * .5, 0, 4 + h * .36, 0, c, { n: 8 }); b.pop(); }
    if (k === 'room') { b.box(64, 1, 64, 0, -9, 0, mix('#dcae7c', .1), { r: 0 }); for (let i = -7; i <= 7; i++) b.box(.14, .05, 64, i * 4.2, -8, 0, mix('#c08f60', .1), { r: 0 }); b.can(17, .3, 0, -8, 0, mix('#f6c8cf', .1), { n: 40 }); b.can(13.5, .32, 0, -7.98, 0, mix('#fff3e2', .1), { n: 40 }); b.cyl(6, 8, 3.6, 0, -7.7, 0, mix('#c99768', .1), { n: 32 }); [[0, -32], [32, 0], [0, 32], [-32, 0]].forEach((p, i) => { b.push(p[0], -8, p[1], 0, i * -Math.PI / 2 + (i % 2 ? 0 : 0), 0); b.box(64, 44, .6, 0, 0, 0, mix(i % 2 ? '#ffdcc4' : '#ffe6cd', .12), { r: 0 }); b.box(64, 2, 1, 0, 0, 0, mix('#fffaf0', .1), { r: 0 }); b.push(0, 0, i > 1 ? -.4 : .4); if (i === 1) b.push(0, 0, -.8); b.box(15, 17, .5, -12, 13, 0, mix('#fffaf0', .1), { r: .2 }); b.box(13, 15, .5, -12, 14, .15, mix('#a9def5', .1), { r: 0, glow: .4 }); b.box(13, .6, .9, -12, 21, .1, mix('#fffaf0', .1), { r: 0 }); b.box(.6, 15, .9, -12, 14, .1, mix('#fffaf0', .1), { r: 0 }); b.box(9, 7, .6, 13, 18, 0, mix('#d59a64', .1), { r: .2 }); b.box(7.6, 5.6, .7, 13, 18.7, 0, mix('#9fd6b8', .1), { r: 0 }); if (i === 1) b.pop(); b.pop(); b.pop(); }); }
    const d = b.done(); d.geo.setAttribute('color', new T.BufferAttribute(d.col, 3)); const me = new T.Mesh(d.geo, material('basic')); me.receiveShadow = false; g.add(me); return g;
  }
  /* 떠다니는 것들: 비, 눈, 꽃잎, 반딧불 */
  function particles(k) {
    const g = new T.Group(); g.userData.k = k; if (!k || k === 'none') return g;
    const P = { rain: [420, .02, .55, ['#dcecff'], 17, 0], snow: [420, .1, .1, ['#ffffff'], 1.7, .5], petal: [150, .16, .12, ['#ffb6cc', '#ffd6e2'], 1, .9], leaf: [120, .2, .14, ['#f0a045', '#dd6440', '#f6c65c'], 1.2, 1], firefly: [90, .09, .09, ['#fff08a'], 0, .7], bubble: [80, .2, .2, ['#dff6ff', '#ffe3f6'], -.6, .5], confetti: [190, .15, .1, ['#ff6b7f', '#ffd04a', '#5fb8e8', '#8bd17c', '#b58cf0'], 1.3, .8], twinkle: [130, .075, .075, ['#fff3b8', '#ffffff'], .25, .3] }[k];
    const round = /snow|firefly|bubble|twinkle/.test(k), geo = round ? new T.IcosahedronGeometry(.5, k === 'bubble' ? 2 : 1) : k === 'rain' ? new T.BoxGeometry(1, 1, 1) : new T.CircleGeometry(.5, k === 'confetti' ? 4 : 7);
    const mt = new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: k !== 'snow' && !/petal|leaf|confetti/.test(k), opacity: k === 'rain' ? .5 : k === 'bubble' ? .4 : .95, fog: false }), n = P[0], me = new T.InstancedMesh(geo, mt, n), o = new T.Object3D(), c = new T.Color(), a = [];
    for (let i = 0; i < n; i++) { a.push([(rnd(i) - .5) * 27, rnd(i + 500) * 14, (rnd(i + 900) - .5) * (k === 'twinkle' ? 15 : 27), rnd(i + 77) * 6.283]); me.setColorAt(i, c.set(P[3][i % P[3].length])); }
    me.frustumCulled = false; g.add(me); g.userData.step = (dt, t) => { for (let i = 0; i < n; i++) { const p = a[i]; p[1] -= P[4] * dt * (.75 + rnd(i + 33) * .5); if (p[1] < -.6) p[1] = 14; if (p[1] > 14.1) p[1] = 0; const w = P[5]; o.position.set(p[0] + Math.sin(t * .9 + p[3]) * w, p[1] + (P[4] ? 0 : Math.sin(t * .8 + p[3] * 2) * .8 - p[1] * .6 + 1), p[2] + Math.cos(t * .7 + p[3]) * w); if (!round && k !== 'rain') o.rotation.set(t * 1.6 + p[3], t + p[3], t * .7); let s = 1; if (k === 'firefly' || k === 'twinkle') s = .35 + .65 * Math.max(0, Math.sin(t * 2.2 + p[3] * 3)); o.scale.set(P[1] * s, P[2] * s, P[1] * s); o.updateMatrix(); me.setMatrixAt(i, o.matrix); } me.instanceMatrix.needsUpdate = true; }; g.userData.step(0, 1); return g;
  }
  const free = g => { if (!g) return; g.removeFromParent(); g.traverse(m => { if (m.isMesh) { m.geometry.dispose(); if (m.isInstancedMesh) m.material.dispose(); } }); };
  function applyEnv(s, e) {
    const { sky, sun, hemi } = s.userData, m = MOOD[e.mood] || MOOD.day, u = sky.material.uniforms, L = e.light == null ? 1 : e.light; u.a.value.set(e.sky || m.top); u.b.value.set(m.bot); if (e.sky) u.b.value.lerp(new T.Color(e.sky), .35); u.st.value = m.stars ? 1 : 0;
    sun.color.set(m.sun); sun.intensity = m.si * L; hemi.color.set(m.hs); hemi.groundColor.set(m.hg); hemi.intensity = m.hi * (.45 + .55 * L); sun.position.set(...m.dir).multiplyScalar(1.6); U.uGlow.value = m.glow;
    const f = +e.fog || 0; s.fog.color.set(u.b.value); s.fog.near = f ? 46 - f * 26 : 90; s.fog.far = f ? 130 - f * 72 : 300;
    const D = s.userData; if (!D.back || D.back.userData.k !== e.back || D.back.userData.m !== e.mood) { free(D.back); D.back = backdrop(e.back, m); D.back.userData.m = e.mood; s.add(D.back); }
    const want = [m.fall, e.fx !== 'none' && e.fx].filter(Boolean).join(); if (D.fxk !== want) { (D.fx || []).forEach(free); D.fx = want ? want.split(',').map(particles) : []; D.fx.forEach(p => s.add(p)); D.fxk = want; }
    s.userData.e = e; shade();
  }
  /* 밤에는 가로등이나 촛불 가까이가 밝아진다(가까운 것 네 개까지) */
  function setLamps(s, list) { const g = U.uGlow.value; s.userData.lamps.forEach((l, i) => { const p = list[i]; if (p && g > .4) { l.position.set(p.x, p.y, p.z); l.color.set(p.c); l.intensity = 9 * g; } else l.intensity = 0; }); }
  function shade() { R.shadowMap.needsUpdate = true; need = Math.max(need, 2); }
  /* 웹 글꼴은 글자마다 따로 내려온다. 아직 없는 글자가 있으면 받은 뒤 다시 그린다 */
  function glyphs(t, f) { try { if (!document.fonts.check('20px Jua', t)) document.fonts.load('20px Jua', t).then(() => { f(); need = Math.max(need, 2); }, () => { }); } catch (e) { } }
  let last = 0; function run(f) { loops.push(f); }
  run((dt, t) => { const D = scene && scene.userData; if (!D || !D.fx || !D.fx.length) return false; D.acc = (D.acc || 0) + dt; if (D.acc < .032) return false; D.fx.forEach(p => p.userData.step && p.userData.step(D.acc, t)); D.acc = 0; return true; });

  /* ---------- 땅: 가로세로 20칸. 칸마다 높이(h)와 겉면(s)이 있다 ---------- */
  const SURF = [['g', '잔디', '#93cf84'], ['s', '모래', '#f3dba6'], ['n', '눈', '#fbfdff'], ['r', '돌길', '#cfc9d8'], ['w', '나무', '#d9a56e'], ['d', '흙', '#c08e68'], ['a', '물', '#6fcbea'], ['p', '분홍', '#ffc4d2'], ['y', '노랑', '#ffe08c'], ['v', '보라', '#cdb9f2']];
  const SC = Object.fromEntries(SURF.map(s => [s[0], s[2]]));
  const newLand = () => ({ h: '0'.repeat(N * N), s: 'g'.repeat(N * N) });
  class Land {
    constructor(data) { this.g = new T.Group(); this.set(data || newLand()); }
    set(d) { this.h = [...d.h].map(Number); this.s = [...d.s]; this.build(); }
    get() { return { h: this.h.join(''), s: this.s.join('') }; }
    cell(x, z) { const i = Math.floor(x + N / 2), j = Math.floor(z + N / 2); return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; }
    top(x, z) { const c = this.cell(x, z); return c < 0 ? 0 : this.h[c] * STEP - (this.s[c] === 'a' ? .14 : 0); }
    build() {
      const P = [], C = [], A = [], I = [], c = new T.Color(), v = (x, y, z, col, k) => { P.push(x, y, z); c.set(col); C.push(c.r * k, c.g * k, c.b * k); return P.length / 3 - 1; }, quad = (a, b, d, e) => I.push(a, b, d, a, d, e);
      const H = (i, j) => i < 0 || j < 0 || i >= N || j >= N ? -9 : this.h[j * N + i] * STEP - (this.s[j * N + i] === 'a' ? .14 : 0), b = .07;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const q = j * N + i, s = this.s[q], y = H(i, j), x0 = i - N / 2, z0 = j - N / 2, k = .965 + rnd(q) * .05 + ((i + j) % 2) * .018, base = SC[s] || SC.g;
        const low = [H(i, j - 1) < y - .01, H(i + 1, j) < y - .01, H(i, j + 1) < y - .01, H(i - 1, j) < y - .01], l = low[3] ? b : 0, r = low[1] ? b : 0, t = low[0] ? b : 0, u = low[2] ? b : 0;
        /* 윗면: 나무는 널빤지, 돌길은 돌 네 개로 나눈다 */
        const cells = s === 'w' ? [[0, 0, 1, .33], [0, .33, 1, .66], [0, .66, 1, 1]] : s === 'r' ? [[0, 0, .55, .5], [.55, 0, 1, .5], [0, .5, .45, 1], [.45, .5, 1, 1]] : [[0, 0, 1, 1]];
        cells.forEach((m, n) => { const g = cells.length > 1 ? .025 : 0, a = Math.max(l, m[0] + g), d = Math.min(1 - r, m[2] - g), e = Math.max(t, m[1] + g), f = Math.min(1 - u, m[3] - g), kk = cells.length > 1 ? .92 + rnd(q * 5 + n) * .13 : k; quad(v(x0 + a, y, z0 + f, base, kk), v(x0 + d, y, z0 + f, base, kk), v(x0 + d, y, z0 + e, base, kk), v(x0 + a, y, z0 + e, base, kk)); });
        if (cells.length > 1) quad(v(x0 + l, y - .02, z0 + 1 - u, base, .72), v(x0 + 1 - r, y - .02, z0 + 1 - u, base, .72), v(x0 + 1 - r, y - .02, z0 + t, base, .72), v(x0 + l, y - .02, z0 + t, base, .72));
        /* 옆면: 낮은 이웃 쪽으로 둥근 모서리와 흙벽을 세운다 */
        const side = (on, ax, az, bx, bz, ix, iz, dn) => { if (!on) return; const yb = Math.max(dn, -.62), lip = Math.min(.2, y - yb); quad(v(ax, y - b, az, base, .97), v(bx, y - b, bz, base, .97), v(bx + ix * b, y, bz + iz * b, base, k), v(ax + ix * b, y, az + iz * b, base, k)); quad(v(ax, y - lip, az, base, .84), v(bx, y - lip, bz, base, .84), v(bx, y - b, bz, base, .97), v(ax, y - b, az, base, .97)); const w = s === 'n' ? '#d5e0ee' : s === 'r' ? '#a9a3b5' : s === 's' ? '#e0bd80' : '#c4936b'; if (y - lip > yb) quad(v(ax, yb, az, w, .74), v(bx, yb, bz, w, .74), v(bx, y - lip, bz, w, 1), v(ax, y - lip, az, w, 1)); };
        side(low[2], x0, z0 + 1, x0 + 1, z0 + 1, 0, -1, H(i, j + 1)); side(low[0], x0 + 1, z0, x0, z0, 0, 1, H(i, j - 1)); side(low[1], x0 + 1, z0 + 1, x0 + 1, z0, -1, 0, H(i + 1, j)); side(low[3], x0, z0, x0, z0 + 1, 1, 0, H(i - 1, j));
        if (s === 'g' && rnd(q + 700) > .72) { const gx = x0 + .2 + rnd(q + 3) * .6, gz = z0 + .2 + rnd(q + 8) * .6; for (let n = 0; n < 3; n++) { const a = n * 2.1 + rnd(q), w = .035, hx = Math.cos(a), hz = Math.sin(a), p0 = v(gx + hx * w, y, gz + hz * w, '#7fc56c', .9), p1 = v(gx - hz * w, y, gz + hx * w, '#7fc56c', .9), p2 = v(gx + hx * .09, y + .15 + rnd(q + n) * .06, gz + hz * .09, '#a5e08f', 1); I.push(p0, p1, p2, p0, p2, p1); } }
        if (s === 'a') { const a = .2 + rnd(q) * .3, w = .3; quad(v(x0 + a, y + .012, z0 + .5 + a * .4, '#ffffff', 1), v(x0 + a + w, y + .012, z0 + .5 + a * .4, '#ffffff', 1), v(x0 + a + w, y + .012, z0 + .46 + a * .4, '#ffffff', 1), v(x0 + a, y + .012, z0 + .46 + a * .4, '#ffffff', 1)); }
      }
      let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals(); g.setAttribute('aGlow', new T.BufferAttribute(new Float32Array(g.attributes.position.count), 1));
      if (this.top3) { this.top3.geometry.dispose(); this.top3.geometry = g; } else { this.top3 = new T.Mesh(g, material('basic')); this.top3.receiveShadow = this.top3.castShadow = true; this.g.add(this.top3); this.under(); }
    }
    /* 섬 아래: 흙과 바위 */
    under() { const b = new MP.Shape(); b.box(20.3, 1, 20.3, 0, -1.55, 0, '#b98a66', { r: .4, seg: 2 }); b.box(18.6, 1.1, 18.6, 0, -2.4, 0, '#a27659', { r: .5, seg: 2 }); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = Math.sqrt(i / 22) * 8.2, q = 2.9 - r * .12; b.rock(q, Math.cos(a) * r, -2.7 - (8.5 - r) * .28, Math.sin(a) * r, i % 3 ? '#9a7360' : '#ab8470', { seed: i, sy: .95 }); } const d = b.done(); d.geo.setAttribute('color', new T.BufferAttribute(d.col, 3)); const m = new T.Mesh(d.geo, material('basic')); this.g.add(m); this.base = m; }
    dispose() { this.g.traverse(m => m.isMesh && m.geometry.dispose()); this.g.removeFromParent(); }
  }
  /* 격자 */
  function grid(land) { const P = []; const y = (x, z) => land.top(Math.min(9.99, Math.max(-9.99, x)), Math.min(9.99, Math.max(-9.99, z))) + .03; for (let i = -10; i <= 10; i++) for (let j = -10; j < 10; j++) { const a = Math.max(y(i - .01, j + .5), y(i + .01, j + .5)), c = Math.max(y(j + .5, i - .01), y(j + .5, i + .01)); P.push(i, a, j, i, a, j + 1, j, c, i, j + 1, c, i); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); return new T.LineSegments(g, new T.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55, fog: false })); }

  MP.Scene = { glyphs, N, STEP, MATS, MOOD, BACK, FX, SURF, SC, U, init, size, setPad, pad, world, applyEnv, setLamps, shade, run, material, outline, Land, newLand, defEnv, grid, use(s) { scene = s; const e = s.userData.e; if (e) U.uGlow.value = (MOOD[e.mood] || MOOD.day).glow; shade(); need = 3; }, need(n) { need = Math.max(need, n || 1); }, get cam() { return cam; }, get R() { return R; }, get scene() { return scene; } };
})();
