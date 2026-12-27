/* MemoryCardManager: 1차시. 경험을 떠올려 기억 카드에 적는다. 제작실에서도 다시 열어 보고 고칠 수 있다. */
(function () {
  const U = MP.UI, { h, btn, field } = U;
  const EX = [['가족과 여행을 갔던 날', 'plane'], ['친구와 운동회에 참여했던 날', 'runner'], ['처음 자전거를 탔던 날', 'bike'], ['생일 파티를 했던 날', 'cake'], ['반려동물과 놀았던 날', 'dog'], ['친구와 함께 작품을 만들었던 날', 'easel']];
  const FEEL = ['기쁨', '신남', '설렘', '뿌듯함', '고마움', '편안함', '놀람', '떨림', '아쉬움', '슬픔', '속상함', '그리움'];
  const Q = [['when', '언제 있었던 일인가요?', '예: 지난 여름 방학', 60], ['where', '어디에서 있었던 일인가요?', '예: 할머니 댁 마당', 60], ['who', '누구와 함께했나요?', '예: 동생과 나', 60], ['what', '어떤 일이 있었나요?', '예: 눈사람을 만들다가 함께 넘어져서 한참 웃었다', 300], ['thing', '기억에 남는 물건이 있나요?', '예: 빨간 장갑 (없으면 비워 두어도 돼요)', 80]];
  const pic = id => { const e = h('span.pic'); MP.Editor.thumb(e, id); return e; };

  /* 새 기억: 떠올리기 → 카드 쓰기. 다 쓰면 card와 만든 사람을 돌려준다 */
  function start() {
    return new Promise(res => {
      let go = null; const me = U.open('어떤 순간이 떠오르나요?', h('div', null,
        h('p.say', null, '눈을 감고 마음에 남은 순간을 떠올려 보세요. 비슷한 것을 골라도 되고, 나만의 순간을 써도 돼요.'),
        h('div.exs', null, EX.map(x => h('button.ex', { type: 'button', onclick: () => { go = x[0]; me.close(); } }, pic(x[1]), h('span', null, x[0]))), h('button.ex.own', { type: 'button', onclick: () => { go = ' '; me.close(); } }, U.icon('pen', 40), h('span', null, '내가 직접 쓸래요')))),
        { cls: 'lg', onclose: () => go ? form({ name: go.trim() }, true).then(res) : res(null) });
    });
  }
  function form(card, fresh, author) {
    return new Promise(res => {
      let out = null; const sel = new Set((card.feel || '').split(/,\s*/).filter(Boolean)), known = f => FEEL.includes(f), extra = [...sel].filter(f => !known(f)).join(', '); let who; try { who = author != null ? author : sessionStorage.getItem('mp-who') || ''; } catch (e) { who = author || ''; }
      const F = { name: field('m-name', '기억의 이름', card.name, { ph: '예: 처음 자전거를 탔던 날', max: 40 }) }; Q.forEach(q => F[q[0]] = field('m-' + q[0], q[1], card[q[0]], { ph: q[2], max: q[3], rows: q[0] === 'what' ? 3 : 0 }));
      const by = field('m-by', '만든 사람', who, { ph: '이름이나 별명', max: 20 }), more = h('input', { id: 'm-feel', maxlength: '40', placeholder: '다른 기분을 직접 써도 돼요', 'aria-label': '다른 기분' }); more.value = extra;
      const feels = h('div.chips', null, FEEL.map(f => { const b = h('button.chip', { type: 'button', 'aria-pressed': String(sel.has(f)), onclick: () => { sel.has(f) ? sel.delete(f) : sel.add(f); b.setAttribute('aria-pressed', String(sel.has(f))); } }, f); return b; }));
      const val = f => f.querySelector('input,textarea').value.trim();
      U.open(fresh ? '기억 카드 쓰기' : '나의 기억 카드', h('div.cardform', null, h('div.two', null, F.name, by), h('div.two', null, F.when, F.where), F.who, F.what, F.thing, h('div.fld', null, h('b', null, '그때 어떤 기분이었나요?'), h('small', null, '여러 개 골라도 돼요.'), feels, more)), {
        cls: 'lg paper', keep: true, onclose: () => res(out),
        foot: c => [h('p.err', { id: 'm-err' }), btn('main', 'check', fresh ? '카드 완성, 만들러 가기' : '카드 저장', () => { if (!val(F.name)) { U.$('#m-err').textContent = '기억의 이름을 써 주세요.'; F.name.querySelector('input').focus(); return; } const k = { name: val(F.name) }; Q.forEach(q => k[q[0]] = val(F[q[0]])); k.feel = [...FEEL.filter(f => sel.has(f)), more.value.trim()].filter(Boolean).join(', '); out = { card: k, author: val(by) }; try { sessionStorage.setItem('mp-who', out.author); } catch (e) { } c(); })]
      });
    });
  }
  const TIPS = ['주제가 되는 것은 크게 만들고 중요한 자리에 놓아요.', '그때 본 것의 특징이 잘 드러나게 색과 모양을 바꿔요.', '재료와 자세, 표정을 바꾸어 나만의 방법으로 나타내요.', '하늘과 날씨로 그때의 기분을 나타내요.'];
  const rows = c => [['언제', c.when], ['어디에서', c.where], ['누구와', c.who], ['어떤 일', c.what], ['기억에 남는 물건', c.thing], ['기분', c.feel]].filter(r => r[1]);
  const show = c => h('dl.memo', null, rows(c).map(r => [h('dt', null, r[0]), h('dd', null, r[1])]));
  function peek(w, edit) { U.open(w.card.name || '나의 기억 카드', h('div', null, rows(w.card).length ? show(w.card) : h('p.say', null, '카드가 비어 있어요. 떠오르는 것을 적어 보세요.'), h('div.tips', null, h('b', null, '만들 때 생각해요'), h('ul', null, TIPS.map(t => h('li', null, t))))), { cls: 'paper', foot: c => [btn('soft', 'pen', '카드 고치기', () => { c(); edit(); }), btn('main', '', '다시 만들기로', () => c())] }); }
  const text = c => ['name', 'when', 'where', 'who', 'what', 'thing', 'feel'].map(k => c[k] || '').join(' ');
  MP.Card = { start, form, peek, show, rows, text };
})();
