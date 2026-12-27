/* 사람: 몸을 관절로 나누어 자세와 표정을 바꾼다. */
(function () {
  const PI = Math.PI, DK = '#3a2838';
  /* 팔 [앞뒤, 벌림, 팔꿈치], 다리 [앞뒤, 벌림, 무릎], t 몸 기울기, y 높이 */
  const POSE = {
    stand: { n: '서 있기', a: [[0, .22, -.15], [0, .22, -.15]], l: [[0, .04, 0], [0, .04, 0]] },
    wave: { n: '손 흔들기', a: [[0, .25, -.15], [0, 2.5, -.4]], l: [[0, .05, 0], [0, .05, 0]], h: [0, 0, -.12] },
    cheer: { n: '만세', a: [[0, 2.65, 0], [0, 2.65, 0]], l: [[0, .14, 0], [0, .14, 0]], h: [-.15, 0, 0] },
    walk: { n: '걷기', a: [[.6, .15, -.3], [-.6, .15, -.3]], l: [[-.5, 0, .1], [.5, 0, .25]] },
    run: { n: '달리기', a: [[1, .2, -1.5], [-1, .2, -1.5]], l: [[-1.05, 0, .5], [.75, 0, 1.1]], t: [.2, 0, 0], y: .05 },
    jump: { n: '뛰어오르기', a: [[0, 2.2, 0], [0, 2.2, 0]], l: [[-.5, .3, 1.2], [-.2, .3, 1.3]], y: .38 },
    dance: { n: '춤추기', a: [[0, 2.5, 0], [0, 1.1, -.9]], l: [[0, .05, 0], [-.3, .6, .2]], t: [0, .2, .14] },
    hug: { n: '안아 주기', a: [[-1.35, .3, -.3], [-1.35, .3, -.3]], l: [[0, .05, 0], [0, .05, 0]] },
    hold: { n: '손 내밀기', a: [[-.75, .1, -.7], [-.75, .1, -.7]], l: [[0, .05, 0], [0, .05, 0]] },
    kick: { n: '공 차기', a: [[.6, .7, -.3], [-.5, .9, -.3]], l: [[.15, .05, .1], [-1.15, .05, .25]], t: [-.12, 0, 0] },
    think: { n: '생각하기', a: [[-.55, -.12, -1.5], [-.85, -.1, -2.1]], l: [[0, .05, 0], [0, .05, 0]], h: [.12, 0, .12] },
    sit: { n: '바닥에 앉기', a: [[.35, .4, 0], [.35, .4, 0]], l: [[-1.45, .16, .1], [-1.45, .16, .1]], y: -.33 },
    chair: { n: '의자에 앉기', a: [[-.6, .12, -.4], [-.6, .12, -.4]], l: [[-1.5, .08, 1.5], [-1.5, .08, 1.5]], y: -.33 },
    ride: { n: '올라타기', a: [[-1.15, .12, -.1], [-1.15, .12, -.1]], l: [[-1, .22, .95], [-.7, .22, .95]], y: -.36, t: [.1, 0, 0] },
    lie: { n: '눕기', a: [[0, .5, 0], [0, .5, 0]], l: [[0, .1, 0], [0, .1, 0]], t: [-PI / 2, 0, 0], y: .2, lie: 1 }
  };
  const FACE = { smile: '미소', laugh: '활짝 웃음', love: '두근두근', wow: '깜짝 놀람', sad: '슬픔', angry: '화남', calm: '담담함', sleep: '새근새근' };

  function face(b, r, f, o) {
    const at = (a, e, fn) => { b.push(0, 0, 0, -e, a, 0); b.push(0, 0, r * .985); fn(); b.pop().pop(); };
    const arc = (R, up, w) => b.tor(R, w || .012, 0, 0, 0, DK, { arc: PI, n: 9, rz: up ? 0 : PI });
    [-1, 1].forEach(s => {
      at(s * .4, .05, () => {
        if (f === 'laugh') arc(.045, true, .013); else if (f === 'sleep') arc(.04, false, .012);
        else if (f === 'love') b.heart(.045, .012, 0, 0, 0, '#ee4d6c', { bv: .008 });
        else { const k = f === 'wow' ? 1.3 : 1; b.sph(.036 * k, 0, 0, 0, DK, { sy: 1.35, sz: .5, n: 9 }); b.sph(.012 * k, .011, .02, .017, '#ffffff', { n: 6 }); }
        if (f === 'angry' || f === 'sad') b.box(.085, .018, .02, 0, .062, .005, DK, { r: .006, rz: s * (f === 'angry' ? .5 : -.45) });
        if (f === 'wow') b.box(.07, .015, .02, 0, .08, 0, DK, { r: .005 });
        if (f === 'sad') b.sph(.016, .012, -.075, .012, '#7ec4f2', { n: 7, sy: 1.5 });
      });
      at(s * .68, -.2, () => b.sph(.05, 0, 0, -.012, '#ff9f98', { sz: .35, sy: .75, n: 9 }));
      if (o.glasses) { at(s * .4, .05, () => b.tor(.075, .011, 0, 0, .03, '#5a4a78', { n: 14 })); }
      if (o.old) at(s * .75, .16, () => b.box(.05, .008, .012, 0, 0, 0, '#d59b80', { r: .003 }));
    });
    if (o.glasses) at(0, .05, () => b.box(.07, .015, .02, 0, 0, .03, '#5a4a78', { r: .005 }));
    if (o.stache) at(0, -.2, () => { b.sph(.05, -.04, 0, .01, '3' + o.hc, { sy: .5, sz: .5, n: 8 }); b.sph(.05, .04, 0, .01, '3' + o.hc, { sy: .5, sz: .5, n: 8 }); });
    at(0, f === 'laugh' ? -.24 : -.3, () => {
      if (f === 'laugh') { b.cyl(.075, .075, .02, 0, 0, 0, '#9c2f45', { rx: PI / 2, rz: 0, n: 16, sz: 1 }); b.box(.16, .08, .05, 0, .012, .006, o.skin, { r: .01 }); b.sph(.035, 0, -.045, .012, '#ff8a94', { sy: .6, sz: .3, n: 8 }); }
      else if (f === 'wow') b.sph(.036, 0, 0, 0, '#9c2f45', { sy: 1.35, sz: .4, n: 9 });
      else if (f === 'sad' || f === 'angry') { b.push(0, -.03, 0); arc(.045, true); b.pop(); }
      else if (f === 'calm') b.box(.07, .014, .018, 0, 0, 0, DK, { r: .005 });
      else if (f === 'sleep') b.sph(.018, 0, 0, 0, '#9c2f45', { sz: .5, n: 7 });
      else { b.push(0, .03, 0); arc(.05, false); b.pop(); }
    });
  }

  function hair(b, r, o) {
    const c = '3' + (o.hc || '#4a3130'), k = o.hair, cap = (t, tilt, s) => b.dome(r * (s || 1.07), 0, .01, 0, c, { t: t, rx: tilt, n: 18 });
    const bang = n => { for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 1.7; b.sph(.085, Math.sin(a) * r * .95, r * .6 - Math.abs(a) * .03, Math.cos(a) * r * .8, c, { sy: .85, sz: .6, ry: a, n: 9 }); } };
    if (k === 'bald') { [-1, 1].forEach(s => { b.sph(.1, s * r * .92, 0, -.06, c, { sx: .55, sy: 1.2, n: 9 }); }); b.sph(.17, 0, -.02, -r * .82, c, { sz: .5, sx: 1.4, n: 9 }); return; }
    if (k === 'curly') { for (let i = 0; i < 15; i++) { const y = 1 - i / 14 * 1.05, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.4; const z = Math.sin(a) * q; if (y < .45 && z > .25) continue; b.sph(.13, Math.cos(a) * q * r * .92, y * r * .92 + .02, z * r * .92 - .02, c, { n: 9 }); } bang(4); return; }
    cap(k === 'short' || k === 'crop' ? 1.6 : 1.75, -.5);
    if (k !== 'crop') bang(k === 'part' ? 4 : 5); else b.sph(.12, 0, r * .84, r * .35, c, { sx: 1.7, sy: .6, n: 10 });
    if (k === 'bob') { b.sph(r * 1.02, 0, -.03, -.05, c, { sy: .98, sx: 1.1, sz: .92 }); }
    if (k === 'long') { b.box(r * 1.95, .52, .2, 0, -.42, -.17, c, { r: .09, seg: 2 }); }
    if (k === 'pony') { b.sph(.09, 0, .12, -r * 1.06, '1#ff7d6b', { n: 8 }); b.cap(.09, .24, 0, -.08, -r * 1.2, c, { rx: -.25 }); }
    if (k === 'twin') [-1, 1].forEach(s => { b.sph(.05, s * r * 1.02, .06, -.05, '1#ff7d6b', { n: 7 }); b.cap(.075, .2, s * r * 1.2, -.1, -.05, c, { rz: s * .25 }); });
    if (k === 'bun') b.sph(.13, 0, r * .95, -.12, c, { n: 10 });
  }

  /* o: s 키, hair, hc 머리색, skin, top 윗옷, bot 바지, skirt 치마, hat 모자, glasses 안경, old 주름, stache 콧수염, apron, scarf */
  function person(b, o, opt) {
    const P = POSE[opt.pose] || POSE[o.pose] || POSE.stand, f = FACE[opt.face] ? opt.face : (o.face || 'smile'), skin = o.skin || '#ffd9bd', s = o.s || 1; o = Object.assign({}, o, { skin });
    const L1 = .21, HIP = .46, SH = .84, top = '1' + (o.top || '#ff8b7a'), bot = '2' + (o.bot || '#5b7fc7'), t = P.t || [0, 0, 0];
    b.push(0, 0, 0, 0, 0, 0, s); b.push(0, P.y || 0, 0, t[0], t[1], t[2]);
    if (P.lie) b.push(0, -.75, 0);
    [-1, 1].forEach((d, i) => {
      const l = P.l[i]; b.push(d * .105, HIP, 0, l[0], 0, d * l[1]); b.cap(.092, .12, 0, -.1, 0, o.skirt ? skin : bot); b.push(0, -L1, 0, l[2], 0, 0); b.cap(o.skirt ? .07 : .082, .1, 0, -.08, 0, o.short || o.skirt ? skin : bot); b.sph(.1, 0, -.19, .045, o.shoe || '#fff6ea', { sy: .62, sz: 1.35, n: 10 }); b.pop().pop();
      const a = P.a[i]; b.push(d * .2, SH, 0, a[0], 0, d * a[1]); b.cap(.07, .1, 0, -.07, 0, top); b.push(0, -.17, 0, a[2], 0, 0); b.cap(.058, .1, 0, -.06, 0, o.sleeve ? top : skin); b.sph(.068, 0, -.165, 0, skin, { n: 9 }); b.pop().pop();
    });
    b.lathe([[0, -.04], [.16, -.03], [.215, .05], [.215, .16], [.19, .3], [.15, .42], [.09, .47], [0, .48]], 0, HIP - .02, 0, top, { sz: .82 });
    if (o.skirt) b.lathe([[.17, .2], [.23, .08], [.32, -.12], [.3, -.14], [0, -.05]], 0, HIP - .01, 0, bot); else b.lathe([[0, -.06], [.15, -.05], [.21, .03], [.216, .1], [.2, .11]], 0, HIP - .02, 0, bot, { sz: .84 });
    if (o.apron) b.box(.26, .34, .04, 0, HIP + .02, .17, '#fff4df', { r: .02 });
    if (o.tie) b.poly([[0, .1], [.045, .03], [0, -.2], [-.045, .03]], .02, 0, .8, .165, '2#c94f4f');
    if (o.stripe) [.1, .22].forEach(y => b.tor(.2, .022, 0, HIP + y, 0, '#ffffff', { rx: PI / 2, sy: .82, n: 18 }));
    if (o.scarf) b.tor(.15, .055, 0, .93, 0, '2#e2574c', { rx: PI / 2, n: 14 });
    const h = P.h || [0, 0, 0], r = .3; b.push(0, .96, 0, h[0], h[1], h[2]); b.push(0, r * .82, 0);
    b.sph(r, 0, 0, 0, skin, { sy: .95, sz: .96, n: 20 }); [-1, 1].forEach(d => b.sph(.06, d * r * .98, -.02, 0, skin, { sx: .6, n: 8 })); b.sph(.022, 0, -.05, r * .97, '#f5b999', { n: 7 });
    face(b, r * .97, f, o); hair(b, r, o);
    if (o.hat === 'cap') { b.dome(r * 1.12, 0, .05, -.01, '2#3f6fd0', { t: 1.35, rx: -.12 }); b.sph(.17, 0, .15, r * 1.0, '2#3f6fd0', { sy: .16, sx: 1.1, n: 10 }); }
    if (o.hat === 'straw') { b.can(r * 1.6, .05, 0, .13, 0, '2#f0cf86', { rx: -.08 }); b.dome(r * 1.02, 0, .13, 0, '2#f0cf86', { sy: .85 }); b.tor(r * 1.01, .03, 0, .19, 0, '1#ff8b7a', { rx: PI / 2 }); }
    if (o.hat === 'beanie') { b.dome(r * 1.13, 0, .06, 0, '2#e2574c', { t: 1.45, rx: -.12 }); b.tor(r * 1.08, .05, 0, .11, .01, '#fff6ea', { rx: PI / 2 - .12 }); b.sph(.09, 0, r * 1.25, -.05, '#fff6ea', { n: 9 }); }
    if (o.hat === 'party') { b.cone(.17, .36, 0, .24, 0, '2#ffcf4a', { rx: -.05 }); b.sph(.055, 0, .61, -.02, '#ff7d9c', { n: 8 }); }
    if (o.hat === 'ribbon') { [-1, 1].forEach(d => b.sph(.08, d * .08, r * .98, .06, '2#ff6d8f', { sx: 1.1, sy: .75, sz: .5, rz: d * .4, n: 9 })); b.sph(.04, 0, r * .98, .09, '2#ff6d8f', { n: 7 }); }
    b.pop().pop(); if (P.lie) b.pop(); b.pop().pop();
  }
  MP.People = { POSE, FACE, person };
})();
