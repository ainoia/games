"use strict";
// Optional early-finisher playground. No main-case stars or checkpoints are changed.
const SORT_BANK = [
 ["머리","아이의 [[머리]]를 빗어요.","못의 [[머리]]를 망치로 두드려요.",0,"몸의 위쪽 부분과 못의 위쪽 부분처럼 윗부분이라는 뜻이 이어져요."],
 ["뿌리","나무의 [[뿌리]]가 땅속으로 뻗어요.","문제의 [[뿌리]]를 찾아 해결해요.",0,"식물의 바탕과 문제의 근본처럼 무엇의 근본이라는 뜻이 이어져요."],
 ["꼬리","강아지가 [[꼬리]]를 흔들어요.","연의 [[꼬리]]에 색종이를 달았어요.",0,"동물의 뒤에 달린 부분과 연의 뒤에 길게 달린 부분이라는 뜻이 이어져요."],
 ["날개","새가 [[날개]]를 펼쳐 하늘을 날아요.","비행기의 [[날개]]를 점검해요.",0,"하늘을 날 수 있도록 돕는 부분이라는 뜻이 서로 이어져요."],
 ["손","친구가 [[손]]을 내밀어요.","일할 [[손]]이 부족해요.",0,"몸의 손에서 일을 하는 사람이라는 뜻으로 이어져요."],
 ["목","목도리를 [[목]]에 둘렀어요.","병의 좁은 [[목]]에 리본을 묶었어요.",0,"머리와 몸을 잇는 부분에서 물건의 좁은 부분이라는 뜻으로 이어져요."],
 ["허리","운동을 하다가 [[허리]]를 굽혔어요.","산의 [[허리]]쯤에 작은 집이 보여요.",0,"몸의 가운데 부분에서 산의 가운데 부분이라는 뜻으로 이어져요."],
 ["씨","사과의 [[씨]]를 심어요.","작은 오해가 다툼의 [[씨]]가 되었어요.",0,"식물이 자라는 시작에서 어떤 일이 생기는 시작이나 원인이라는 뜻으로 이어져요."],
 ["기둥","나무 [[기둥]]이 지붕을 받쳐요.","할머니는 우리 가족의 든든한 [[기둥]]이에요.",0,"건물을 받치는 물체에서 어떤 집단을 든든하게 이끄는 사람이라는 뜻으로 이어져요."],
 ["마디","손가락의 [[마디]]를 구부려요.","대나무의 [[마디]]를 관찰해요.",0,"이어지는 부분을 나누는 마디라는 뜻이 관련 있어요."],
 ["배","달콤한 [[배]]를 먹어요.","[[배]]를 타고 섬으로 가요.",1,"과일과 물 위를 다니는 탈것의 뜻은 서로 관련이 없어요."],
 ["눈","[[눈]]을 감고 생각해요.","하얀 [[눈]]이 내렸어요.",1,"보는 기관과 하늘에서 내리는 얼음 결정은 서로 다른 낱말이에요."],
 ["밤","[[밤]]을 구워 먹어요.","어두운 [[밤]]에 별을 봐요.",1,"나무 열매와 해가 진 뒤의 때는 뜻이 서로 관련이 없어요."],
 ["풀","제비꽃 옆에 [[풀]]이 자라요.","[[풀]]로 종이를 붙여요.",1,"식물과 붙이는 물질은 뜻이 서로 관련이 없어요."],
 ["말","다정한 [[말]]을 건네요.","[[말]]이 힘차게 달려요.",1,"언어와 동물의 뜻은 서로 관련이 없어요."],
 ["병","유리 [[병]]에 물을 담아요.","[[병]]이 나서 약을 먹어요.",1,"물건을 담는 용기와 몸이 아픈 상태는 뜻이 서로 관련이 없어요."],
 ["사과","빨간 [[사과]]를 먹어요.","잘못을 인정하고 진심으로 [[사과]]를 했어요.",1,"과일과 미안함을 전하는 일은 뜻이 서로 관련이 없어요."],
 ["차","따뜻한 [[차]]를 마셔요.","[[차]]를 타고 학교에 가요.",1,"마시는 음료와 탈것은 뜻이 서로 관련이 없어요."],
 ["김","솥에서 [[김]]이 올라와요.","밥을 [[김]]에 싸서 먹어요.",1,"수증기와 바다에서 자라는 먹는 김은 뜻이 서로 관련이 없어요."],
 ["벌","[[벌]]이 꽃에 앉아요.","규칙을 어긴 일로 [[벌]]을 받아요.",1,"곤충과 잘못에 대한 처벌은 뜻이 서로 관련이 없어요."],
 ["연기","굴뚝에서 [[연기]]가 나요.","배우가 멋진 [[연기]]를 보여 줘요.",1,"불이 탈 때 나오는 뿌연 연기와 역할을 표현하는 일은 뜻이 서로 관련이 없어요."]
];
const MATCH_BANK = [
 ["[[배]]를 타고 바다를 건넜어요.","물 위를 다니는 탈것"],
 ["달콤한 [[배]]를 한 조각 먹었어요.","껍질을 깎아 먹는 과일"],
 ["[[눈]]을 크게 뜨고 책을 읽어요.","세상을 보는 몸의 기관"],
 ["지붕 위에 하얀 [[눈]]이 쌓였어요.","하늘에서 내리는 흰 얼음 결정"],
 ["종이에 [[풀]]을 발라 붙였어요.","종이 등을 붙이는 물질"],
 ["고운 [[풀]]이 들판에 자랐어요.","땅에서 자라는 작은 식물"],
 ["고소한 [[밤]]을 구워 먹었어요.","밤나무에서 열리는 열매"],
 ["어두운 [[밤]]에 달을 봤어요.","해가 진 뒤부터 뜨기 전까지의 때"],
 ["마구간에서 [[말]]에게 먹이를 줬어요.","사람을 태우고 달리기도 하는 동물"],
 ["친구에게 고운 [[말]]을 건넸어요.","생각이나 느낌을 표현하는 언어"],
 ["[[병]]에 물을 담아 두었어요.","액체 등을 담는 용기"],
 ["[[병]]에 걸려 병원에서 치료받았어요.","몸이 아픈 상태"],
 ["비행기의 [[날개]]를 고쳐요.","비행기가 뜰 수 있게 돕는 부분"],
 ["새가 [[날개]]를 퍼덕여요.","새가 날 때 사용하는 몸의 부분"],
 ["나무의 [[뿌리]]가 깊이 뻗었어요.","식물을 떠받치고 물을 흡수하는 부분"],
 ["문제의 [[뿌리]]를 찾아 고쳤어요.","어떤 일이 생긴 근본이나 원인"],
 ["필요한 돈이 많이 [[들어요]].","돈이 필요하다"],
 ["가방을 두 손으로 [[들어요]].","물건을 위로 올리다"],
 ["편지를 정성껏 [[썼어요]].","글자나 기호를 적다"],
 ["약의 맛이 아주 [[써요]].","단맛이 아닌 쓴맛이 나다"],
 ["시계를 손목에 [[찼어요]].","몸의 일부에 물건을 두르다"],
 ["운동장에서 공을 [[찼어요]].","발로 물체를 밀거나 내지르다"],
 ["목이 아파 감기에 [[걸렸어요]].","몸에 병이 생기다"],
 ["숙제를 끝내는 데 한 시간이 [[걸렸어요]].","시간이 필요하다"]
];
const RELAY_BANK = [
 {cat:"낱말의 뜻",ask:"‘풀’이 무엇인지 알려 주는 단서는?",lines:["수아는 미술 시간에 [[풀]]을 사용했어요.","창가에는 하얀 커튼이 있었어요.","종이에 풀을 바르자 종이끼리 붙었어요.","수아의 필통은 파란색이었어요."],correct:2,why:"종이에 발라 서로 붙게 했으므로 붙이는 물질이라는 뜻이에요.",hint:"풀을 사용한 뒤 어떤 일이 일어났는지 찾아요."},
 {cat:"낱말의 뜻",ask:"‘차다’의 뜻을 짐작하게 하는 단서는?",lines:["형이 물을 한 모금 마셨어요.","물이 [[차다]]고 말했어요.","컵은 하얀색이었어요.","얼음 때문에 손이 시릴 만큼 물이 차가웠어요."],correct:3,why:"얼음과 차가운 느낌은 온도가 낮다는 뜻을 알려 줘요.",hint:"물의 온도를 알 수 있는 문장을 찾아요."},
 {cat:"낱말의 뜻",ask:"‘배’가 가리키는 물건을 밝혀 주는 단서는?",lines:["상인이 [[배]]를 가져왔어요.","껍질을 깎고 과일을 한 조각씩 나누어 주었어요.","가게 문은 초록색이었어요.","시장에는 손님이 많았어요."],correct:1,why:"껍질을 깎아 나눈 과일이므로 과일인 배예요.",hint:"상인이 배로 무엇을 했는지 살펴봐요."},
 {cat:"낱말의 뜻",ask:"‘들다’의 뜻을 밝혀 주는 단서는?",lines:["친구들은 공동 화단을 꾸미기로 했어요.","꽃을 사는 데 돈이 [[들어요]].","화분 하나에 오천 원을 내야 했어요.","화단 옆에는 벤치가 있었어요."],correct:2,why:"오천 원을 내야 한다는 까닭으로 돈이 필요하다는 뜻이에요.",hint:"얼마를 내야 하는지 알려 주는 문장을 찾아요."},
 {cat:"가리키는 말",ask:"‘그것’이 무엇인지 알려 주는 단서는?",lines:["유나는 책상 위의 초록색 봉투를 집었어요.","친구가 교실에 들어왔어요.","[[그것]]에는 초대장이 들어 있었어요.","창밖에는 구름이 떠 있었어요."],correct:0,why:"앞에서 말한 초록색 봉투를 ‘그것’이라고 다시 가리켜요.",hint:"초대장이 어디에 들어 있을지 앞의 기록에서 찾아요."},
 {cat:"가리키는 말",ask:"‘그곳’이 어느 장소인지 알려 주는 단서는?",lines:["가족과 함께 주말에 나갔어요.","날씨가 아주 맑았어요.","우리는 동네 작은 도서관에 갔어요.","[[그곳]]에서 그림책을 빌렸어요."],correct:2,why:"앞 문장에서 장소인 동네 작은 도서관이 나왔어요.",hint:"앞에서 어느 장소에 갔는지 살펴봐요."},
 {cat:"가리키는 말",ask:"‘이러한 행동’이 무엇인지 알려 주는 단서는?",lines:["학생들이 새 약속을 정했어요.","수돗물을 틀어 놓고 자리를 비우면 물이 낭비돼요.","[[이러한 행동]]은 하지 않기로 했어요.","종이에 약속을 적었어요."],correct:1,why:"수돗물을 틀어 놓고 자리를 비우는 행동을 가리켜요.",hint:"하지 않기로 한 행동이 어느 문장에 나왔나요?"},
 {cat:"가리키는 말",ask:"‘그날’이 언제인지 알려 주는 단서는?",lines:["민아는 달력을 펼쳤어요.","달력에 별 스티커가 붙어 있었어요.","다음 주 금요일에 학급 축제를 열기로 했어요.","[[그날]]에는 친구들과 함께 공연할 거예요."],correct:2,why:"앞에서 말한 다음 주 금요일을 가리켜요.",hint:"공연하기로 한 날짜를 찾으세요."},
 {cat:"이야기의 중심 생각",ask:"서로 도우면 어려움을 이겨 낼 수 있다는 생각의 중요한 단서는?",lines:["친구들은 종이로 큰 성을 만들었어요.","성의 지붕이 자꾸 무너졌어요.","친구들의 가방은 모두 책상 옆에 있었어요.","서로 방법을 알려 주고 힘을 모으자 튼튼한 성이 완성됐어요."],correct:3,why:"서로 도와 문제를 해결한 행동과 결과가 중심 생각을 보여 줘요.",hint:"어떤 행동으로 문제가 해결됐는지 찾아요."},
 {cat:"이야기의 중심 생각",ask:"꾸준히 노력하면 점점 나아질 수 있다는 생각의 중요한 단서는?",lines:["준이는 줄넘기를 세 번 넘다 실패했어요.","운동장의 나무가 흔들렸어요.","준이는 매일 연습해 마침내 스무 번을 넘었어요.","친구의 운동화는 파란색이었어요."],correct:2,why:"꾸준한 연습 끝에 달라진 결과가 글쓴이의 생각을 뒷받침해요.",hint:"준이가 노력한 뒤 어떻게 달라졌나요?"},
 {cat:"주장과 근거",ask:"‘쓰레기를 줄이기 위해 개인 물병을 쓰자’는 주장의 근거는?",lines:["운동회가 다음 달에 열린다.","일회용 컵을 많이 쓰면 버려지는 쓰레기가 늘어난다.","운동장에는 큰 나무가 있다.","운동회에서 개인 물병을 사용하자."],correct:1,why:"일회용 컵이 쓰레기를 늘린다는 까닭이 개인 물병을 쓰자는 주장을 뒷받침해요.",hint:"왜 개인 물병을 사용해야 하는지 살펴봐요."},
 {cat:"주장과 근거",ask:"‘복도에서는 천천히 걷자’는 주장을 뒷받침하는 문장은?",lines:["우리 학교 복도는 길다.","복도 벽에 학생들의 그림이 붙어 있다.","복도에서 뛰면 모퉁이에서 친구와 부딪힐 수 있다.","복도에서는 천천히 걷자."],correct:2,why:"부딪힐 위험이 있다는 근거가 천천히 걷자는 주장을 뒷받침해요.",hint:"천천히 걸어야 하는 까닭을 찾으세요."}
];
const PRACTICE_MODES = {
 sort:{title:"낱말 분류 작업대",desc:"같은 모양의 낱말 쪽지를 두 상자 중 알맞은 곳에 분류해요.",image:2,rule:"뜻 사이에 관련이 있는지 살펴 8장의 쪽지를 분류해요."},
 match:{title:"뜻풀이 기억 카드",desc:"뒤집힌 문장 카드와 알맞은 뜻풀이 카드를 찾아 짝을 맞춰요.",image:3,rule:"한 번에 두 장을 뒤집어 문장과 뜻풀이 4쌍을 찾아요."},
 relay:{title:"단서 구조대",desc:"낱말의 뜻, 가리키는 말, 중심 생각을 알려 주는 단서를 찾아요.",image:5,rule:"6개의 작은 기록에서 꼭 필요한 단서를 찾아 구조 도장을 모아요."}
};
let mini=null;
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function practiceStats(){return save.practice||{}}
function practiceStamps(){return Object.values(practiceStats()).reduce((s,n)=>s+(Number(n)||0),0)}
function openPractice(){activeModal="";document.querySelector(".modalbg")?.remove();mini=null;view="practice";render();scrollTop()}
function startPractice(mode){
 if(!PRACTICE_MODES[mode])return;
 const base={mode,at:0,solved:false,wrong:[],message:"",done:false,found:[],opened:[],tries:0,first:0};
 if(mode==="sort")base.items=shuffle([...shuffle(SORT_BANK.filter(a=>a[3]===0)).slice(0,4),...shuffle(SORT_BANK.filter(a=>a[3]===1)).slice(0,4)]);
 if(mode==="relay")base.items=shuffle([...shuffle(RELAY_BANK.filter(a=>a.cat==="낱말의 뜻")).slice(0,2),...shuffle(RELAY_BANK.filter(a=>a.cat==="가리키는 말")).slice(0,2),...shuffle(RELAY_BANK.filter(a=>!["낱말의 뜻","가리키는 말"].includes(a.cat))).slice(0,2)]);
 if(mode==="match")base.cards=shuffle(shuffle(MATCH_BANK).slice(0,4).flatMap((pair,id)=>pair.map((text,k)=>({id,k,text}))));
 mini=base;view="practice";render();scrollTop();sfx("click");
}
function finishPractice(){
 if(!mini||mini.done)return;
 mini.done=true;
 save.practice=save.practice||{};
 save.practice[mini.mode]=(save.practice[mini.mode]||0)+1;persist();sfx("good");render();spark();scrollTop()
}
function practiceAnswer(i){
 if(!mini||mini.done||mini.solved||mini.mode==="match")return;
 const a=mini.items[mini.at],correct=mini.mode==="sort"?a[3]:a.correct;
 if(i===correct){if(!mini.wrong.length)mini.first++;mini.solved=true;mini.message=mini.mode==="sort"?a[4]:a.why;sfx("good");render()}
 else if(!mini.wrong.includes(i)){mini.wrong.push(i);mini.message=mini.mode==="sort"?"두 뜻 사이에 이어지는 부분이 있는지 다시 생각해 봐요.":a.hint;sfx("bad");render()}
}
function practiceNext(){
 if(!mini||!mini.solved||mini.done)return;
 if(mini.at+1>=mini.items.length){finishPractice();return}
 mini.at++;mini.solved=false;mini.wrong=[];mini.message="";render();scrollTop()
}
function flipCard(i){
 if(!mini||mini.mode!=="match"||mini.done||mini.opened.length>=2||mini.found.includes(i)||mini.opened.includes(i)||!mini.cards[i])return;
 mini.opened.push(i);sfx("click");
 if(mini.opened.length===2){
  mini.tries++;
  const [x,y]=mini.opened.map(j=>mini.cards[j]);
  if(x.id===y.id&&x.k!==y.k){mini.found.push(...mini.opened);mini.opened=[];mini.message=x.k===0?x.text+" — "+y.text:y.text+" — "+x.text;sfx("good");if(mini.found.length===mini.cards.length){finishPractice();return}}
  else{mini.message="짝이 아니에요. 두 카드의 내용을 기억한 뒤 다시 뒤집어 봐요.";sfx("bad")}
 } else mini.message="이 카드와 어울리는 다른 종류의 카드를 찾아요.";
 render()
}
function closePair(){if(mini?.mode==="match"&&mini.opened.length===2){mini.opened=[];mini.message="다른 카드를 열어 짝을 찾아요.";render()}}
function practiceEntry(){return `<section class="playground-entry"><div class="practice-emblem" aria-hidden="true">✦</div><div><h2>탐정 연습 놀이터</h2><p>수사가 끝났다면? 낱말과 단서로 놀이를 즐겨요. <strong>연습 도장 ${practiceStamps()}개</strong></p></div><button class="btn green" data-action="practice">놀이터 입장</button></section>`}
function relationReference(){return `<div class="relation-grid">${WORD_RELATIONS.map((a,i)=>`<article class="relation-card ${i?"different":"related"}"><h3>${a.name}</h3><p class="relation-def">${a.def}</p><div class="relation-examples"><span>${a.a}</span><span aria-hidden="true">${i?"≠":"↔"}</span><span>${a.b}</span></div><p class="relation-why">${a.why}</p></article>`).join("")}</div>`}
function practiceView(){
 if(!mini)return `<main class="wrap practice-wrap"><div class="scene-top"><button class="btn ghost small" data-action="map">마을 지도</button><span>연습 도장 ✦ ${practiceStamps()}개</span></div><section class="practice-header"><div><div class="eyebrow">자유롭게 즐기는 연습</div><h1>탐정 연습 놀이터</h1><p>먼저 수사를 끝낸 탐정도, 더 연습하고 싶은 탐정도 환영해요! 좋아하는 놀이를 골라 시작하세요.</p></div></section><div class="practice-grid">${Object.entries(PRACTICE_MODES).map(([mode,a])=>`<article class="practice-mode"><div class="practice-art art art${a.image}"><span class="scene-label">✦ ${practiceStats()[mode]||0} 도장</span></div><div class="practice-mode-body"><h2>${a.title}</h2><p>${a.desc}</p><button class="btn green full" data-action="practice-start" data-mode="${mode}">놀이 시작</button></div></article>`).join("")}</div><p class="foot">연습 도장은 수사 별과 별도로 모아요. 틀려도 별이 줄어들거나 시간이 부족해지지 않아요.</p></main>`;
 const m=PRACTICE_MODES[mini.mode];
 const total=mini.mode==="match"?4:mini.items.length;
 const count=mini.mode==="match"?mini.found.length/2:mini.at+(mini.solved?1:0);
 return `<main class="wrap practice-wrap"><div class="scene-top"><button class="btn ghost small" data-action="practice">연습 놀이터</button><span>연습 도장 ✦ ${practiceStamps()}개</span></div><section class="practice-play paper"><div class="practice-play-title"><div><h1>${m.title}</h1><p>${m.rule}</p></div><span class="practice-counter">${count} / ${total} 완료</span></div><div class="practice-progress" role="progressbar" aria-label="놀이 진행률" aria-valuenow="${count}" aria-valuemax="${total}"><span style="width:${count/total*100}%"></span></div>${mini.done?practiceResult():mini.mode==="sort"?sortRound():mini.mode==="match"?matchRound():relayRound()}</section></main>`
}
function practiceResult(){return `<section class="practice-result" role="status"><div class="stamp-mark" aria-hidden="true">✦</div><h2>연습 도장 획득!</h2><p>${mini.mode==="match"?"모든 문장과 뜻풀이의 짝을 찾았어요.":"모든 기록을 해결했어요. 다시 도전하면 새로운 순서와 문장이 나와요."}</p><p>${mini.mode==="match"?`카드 두 장을 연 횟수: ${mini.tries}번`:`첫 선택에 맞힌 기록: ${mini.first}/${mini.items.length}개`}</p><div class="actions"><button class="btn ghost" data-action="practice">다른 놀이 고르기</button><button class="btn green" data-action="practice-start" data-mode="${mini.mode}">새 판 시작</button></div></section>`}
function practiceFeedback(){return mini.message?`<div class="feedback ${mini.solved?"good":""}" role="status">${mini.solved?"✓ ":""}${mark(mini.message)}</div>`:""}
function nextMiniButton(){return mini.solved?`<div class="actions"><button class="btn green" data-action="practice-next">${mini.at===mini.items.length-1?"도장 받기":"다음 기록"}</button></div>`:""}
function sortRound(){
 const a=mini.items[mini.at];
 return `<div class="sort-board"><div class="word-slip"><span>분류할 쪽지 · ${mini.at+1}/${mini.items.length}</span><h2>${esc(a[0])}</h2><p>${mark(a[1])}</p><p>${mark(a[2])}</p></div><div class="sort-trays">${WORD_RELATIONS.map((b,i)=>`<button class="sort-tray ${i?"different":"related"} ${mini.solved&&i===a[3]?"sorted":""} ${mini.wrong.includes(i)?"attempted":""}" data-action="practice-answer" data-i="${i}" ${mini.solved||mini.wrong.includes(i)?"disabled":""}><span class="tray-icon" aria-hidden="true">${i?"▤":"▥"}</span><strong>${b.name}</strong><span>${i?"뜻이 서로 관련 없어요.":"뜻이 서로 이어져요."}</span></button>`).join("")}</div></div>${practiceFeedback()}${nextMiniButton()}`
}
function matchRound(){
 return `<p class="match-help">문장 카드와 뜻풀이 카드의 색을 살펴 알맞은 쌍을 찾아요. 맞춘 짝은 계속 펼쳐져 있어요.</p><div class="memory-grid">${mini.cards.map((c,i)=>{const found=mini.found.includes(i),open=found||mini.opened.includes(i);return `<button class="memory-card ${open?"face-up":""} ${found?"matched":""} ${c.k?"meaning-card":"sentence-card"}" data-action="practice-flip" data-i="${i}" ${open||mini.opened.length===2?"disabled":""} aria-label="${open?esc((c.k?"뜻풀이: ":"문장: ")+c.text.replace(/\[\[|\]\]/g,"")):`뒤집힌 ${c.k?"뜻풀이":"문장"} 카드 ${i+1}`}"><span class="card-kind">${found?"✓ ":""}${c.k?"뜻풀이":"문장"}</span>${open?`<span>${mark(c.text)}</span>`:'<span class="card-mark" aria-hidden="true">?</span>'}</button>`}).join("")}</div>${mini.message?`<div class="feedback ${mini.opened.length===2?"":"good"}" role="status">${mark(mini.message)}</div>`:""}${mini.opened.length===2?'<div class="actions"><button class="btn green" data-action="practice-close-pair">두 카드 다시 뒤집기</button></div>':""}`
}
function relayRound(){
 const a=mini.items[mini.at];
 return `<div class="relay-board"><div class="badge">${a.cat}</div><h2>${esc(a.ask)}</h2><p>답을 알 수 있게 해 주는 핵심 문장 한 개를 눌러요.</p><div class="relay-lines">${a.lines.map((line,i)=>`<button class="sentence relay-line ${mini.solved&&a.correct===i?"selected":""} ${mini.wrong.includes(i)?"attempted":""}" data-action="practice-answer" data-i="${i}" ${mini.solved||mini.wrong.includes(i)?"disabled":""}>${mark(line)}</button>`).join("")}</div></div>${practiceFeedback()}${nextMiniButton()}`
}

