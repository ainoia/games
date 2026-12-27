/* GameManager: 화면을 옮겨 다니고 모두를 이어 준다. */
(function () {
  const S = MP.Scene, C = MP.Camera, U = MP.UI, V = MP.Save, { $, h, btn } = U; let at = '', main = null, show = null, busy = false;
  const world = () => main || (main = S.world());
  function screen(k) { at = k; document.body.dataset.at = k; ['lobby', 'studio', 'museum', 'pages'].forEach(i => $('#' + i).hidden = i !== (k === 'room' || k === 'box' ? 'pages' : k)); }
  function lobbyPad() { const up = innerHeight > innerWidth * 1.05; S.setPad(up ? { b: innerHeight * .56, t: 30 } : { l: Math.min(innerWidth * .46, 560) }); }
  /* 첫 화면에는 가장 최근에 완성한 작품(없으면 예시)이 천천히 돈다 */
  function stage(keep) { if (show && keep) return; if (show) show.dispose(); const w = V.mine().find(x => x.from === 'me' && x.done && x.show) || MP.samples()[0]; show = new MP.Objects.Set3(w); const sc = world(); sc.add(show.g); S.applyEnv(sc, w.env); S.setLamps(sc, show.lamps()); S.use(sc); }
  async function go(k, id) {
    if (busy) return; busy = true; try {
      if (at === 'room') await MP.Gallery.flush(); if (at === 'studio') MP.Editor.exit(); if (at === 'museum') MP.Gallery.leave(); U.closeAll(); C.handler({ off: true }); C.spin(0);
      if (k === 'studio') { const w = V.works.get(id); if (!w) { k = 'lobby'; U.toast('작품을 찾지 못했어요.', true); } else { if (show) { show.dispose(); show = null; } screen('studio'); MP.Editor.enter(w, world()); return; } }
      if (k === 'museum') { if (show) { show.dispose(); show = null; } screen('museum'); MP.Gallery.museum(id); return; }
      screen(k); stage(false); lobbyPad(); C.limits({}); C.home(true); C.set({ pitch: .46 }, true); C.spin(.1); if (k === 'room') MP.Gallery.room(id); if (k === 'box') MP.Gallery.box(); if (k !== 'lobby') S.setPad({});
    } finally { busy = false; }
  }
  /* 나의 기억 만들기: 만들던 작품이 있으면 이어서 할지 묻는다 */
  async function make() {
    const open = V.mine().filter(w => w.from === 'me' && !w.done).slice(0, 4); if (open.length) { const k = await U.pick('나의 기억 만들기', '', [{ t: '새 기억 떠올리기', i: 'plus', v: 'new' }, ...open.map(w => ({ t: '이어서: ' + MP.Gallery.name(w) + (w.author ? ` (${w.author})` : ''), i: 'pen', v: w.id }))]); if (!k) return; if (k !== 'new') return go('studio', k); }
    const r = await MP.Card.start(); if (!r) return; const w = V.blank(r.card); w.author = r.author; try { await V.saveWork(w); } catch (e) { U.toast('이 브라우저에는 저장되지 않아요. 다 만든 뒤 작품 파일로 내보내 주세요.', true); } go('studio', w.id);
  }
  function how() { const T = [['기억 떠올리기', '[나의 기억 만들기]를 누르고 기억 카드를 써요.'], ['섬에 놓기', '아래나 왼쪽의 [물건]에서 그림을 누르면 섬에 놓여요. 물건을 누른 뒤 끌면 옮겨져요.'], ['꾸미기', '물건을 누르면 돌리고, 키우고, 복제할 수 있어요. [꾸미기]에서 색, 재료, 표정, 자세를 바꿔요.'], ['땅과 분위기', '[땅]에서 섬을 높이거나 칠하고, [분위기]에서 날씨와 하늘을 골라요.'], ['화면 돌리기', '빈 곳을 끌면 돌아가요. 두 손가락을 벌리면 다가가고, 함께 밀면 옮겨져요. 컴퓨터에서는 휠과 오른쪽 단추를 써요.'], ['사진과 완성', '[사진]으로 찍고, [완성]을 눌러 작품 이야기를 써요.'], ['감상하기', '[기억 박물관]에서 작품을 둘러보고 감상 카드를 써요.']]; U.open('게임 사용 방법', h('ol.how', null, T.map(t => h('li', null, h('b', null, t[0]), h('p', null, t[1])))), { cls: 'lg', foot: c => [btn('main', 'check', '알겠어요', () => c())] }); }
  async function boot() {
    try { S.init($('#c')); } catch (e) { $('#boot').replaceChildren(h('p', null, '이 기기에서는 3D 화면을 열 수 없어요. 크롬을 새로 고치거나 다른 태블릿에서 열어 주세요.')); return; }
    C.bind($('#c')); MP.Editor.init(); MP.Gallery.init(); const on = (id, f) => $(id).addEventListener('click', f); on('#l-make', make); on('#l-room', () => go('room')); on('#l-museum', () => go('museum')); on('#l-box', () => go('box')); on('#l-how', how); on('#s-help', how); on('#p-back', () => go('lobby'));
    try { await Promise.race([document.fonts.load('40px Jua', '기억의 조각'), new Promise(r => setTimeout(r, 2500))]); } catch (e) { }
    const r = await V.open(); await go('lobby'); $('#boot').remove(); let t; addEventListener('resize', () => { clearTimeout(t); S.size(); t = setTimeout(() => { if (at === 'studio') MP.Editor.layout(); else if (at === 'museum') MP.Gallery.layout(); else if (at === 'lobby') { lobbyPad(); C.set({ dist: C.fit() }, true); } }, 60); });
    if (r.way === 'none') U.toast('이 브라우저는 저장이 막혀 있어요. 만든 작품은 파일로 내보내 주세요.', true); else if (r.broken) U.toast('저장된 작품 가운데 읽지 못한 것이 있어요. 읽을 수 있는 것만 열었어요.', true); MP.ready = true;
  }
  MP.Game = { go, make, world, how, get at() { return at; } }; boot();
})();
