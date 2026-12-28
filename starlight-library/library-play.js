/* Optional reading practice and a separate, persistent decorating economy. */
const decorSlots=[
 {id:"shelf",name:"책장",icon:"📚",items:[["작은 원목 책장",10,"wood","📚"],["초록 숲 책장",20,"forest","📚"],["별빛 대형 책장",35,"royal","📚"]]},
 {id:"window",name:"창문",icon:"🪟",items:[["햇살 창문",8,"wood","🪟"],["숲속 둥근 창",18,"forest","🪟"],["달빛 스테인드글라스",30,"royal","🪟"]]},
 {id:"frame",name:"벽 장식",icon:"🖼️",items:[["이야기 액자",8,"wood","🖼️"],["꽃과 나비 액자",16,"forest","🦋"],["별자리 지도",28,"royal","🌟"]]},
 {id:"chair",name:"독서 의자",icon:"🪑",items:[["편안한 의자",12,"wood","🪑"],["숲빛 소파",22,"forest","🛋️"],["공중 구름 소파",36,"royal","☁️"]]},
 {id:"table",name:"읽기 책상",icon:"📖",items:[["나무 읽기 책상",12,"wood","📖"],["식물과 책상",22,"forest","🪴"],["마법의 읽기 책상",36,"royal","✨"]]},
 {id:"rug",name:"바닥 깔개",icon:"🧶",items:[["따뜻한 줄무늬 깔개",8,"wood","🧶"],["초록 잎사귀 깔개",16,"forest","🍃"],["별빛 양탄자",28,"royal","⭐"]]},
 {id:"lamp",name:"조명",icon:"💡",items:[["따뜻한 스탠드",8,"wood","💡"],["반딧불 조명",18,"forest","✨"],["달님 조명",30,"royal","🌙"]]},
 {id:"plant",name:"식물",icon:"🪴",items:[["작은 화분",6,"wood","🪴"],["잎이 풍성한 나무",16,"forest","🌿"],["별꽃 나무",28,"royal","🌸"]]}
];
const miniDefs={
 order:{name:"이야기 책 수리",desc:"흩어진 사건 카드를 알맞은 순서로 정리해 이야기를 고쳐요.",icon:"📖",theme:"amber",reward:12},
 pairs:{name:"단서 카드 짝 찾기",desc:"카드를 펼치고, 글 속 사건과 그 까닭을 짝지어요.",icon:"🔎",theme:"mint",reward:14},
 sort:{name:"질문 우체국",desc:"질문 카드를 읽고 알맞은 질문 우체통으로 배달해요.",icon:"💌",theme:"plum",reward:12}
};
const orderBank=[
 {title:"잃어버린 우산",text:"소라는 집을 나설 때 우산을 챙겼어요. 버스에 탔다가 우산을 두고 내렸지요. 비가 내리자 빈손인 것을 깨달았어요. 종점에서 기사님이 우산을 돌려주었어요.",cards:["집에서 우산을 챙겼어요.","버스에 우산을 두고 내렸어요.","비가 오자 우산이 없음을 알았어요.","기사님에게 우산을 돌려받았어요."]},
 {title:"작은 씨앗",text:"준호는 흙에 씨앗을 심었어요. 날마다 물을 주었지요. 며칠 후 싹이 돋아났어요. 한 달 뒤에는 노란 꽃이 피었어요.",cards:["씨앗을 심었어요.","날마다 물을 주었어요.","작은 싹이 돋아났어요.","노란 꽃이 피었어요."]},
 {title:"도서관의 약속",text:"유나는 책을 빌려 집에서 읽었어요. 읽다가 한 쪽이 찢어져 있는 것을 발견했어요. 도서관에 책을 가져가 사서 선생님께 알렸어요. 선생님은 책을 고쳐 주었어요.",cards:["도서관에서 책을 빌렸어요.","책이 찢어진 곳을 발견했어요.","사서 선생님께 알렸어요.","선생님이 책을 고쳤어요."]},
 {title:"새의 둥지",text:"큰바람이 불어 나뭇가지가 떨어졌어요. 다은이는 땅에 떨어진 작은 새를 발견했어요. 어른에게 도움을 요청했어요. 새는 어른의 도움으로 안전한 곳으로 옮겨졌어요.",cards:["큰바람에 나뭇가지가 떨어졌어요.","작은 새를 발견했어요.","어른에게 도움을 요청했어요.","새가 안전한 곳으로 옮겨졌어요."]},
 {title:"축제의 그림",text:"현우는 축제에 낼 그림을 그렸어요. 친구가 색칠을 도와주었어요. 두 사람은 함께 그림을 완성했어요. 축제에서 그림을 전시했어요.",cards:["축제 그림을 그리기 시작했어요.","친구가 색칠을 도와주었어요.","함께 그림을 완성했어요.","축제에 그림을 전시했어요."]},
 {title:"강아지의 목걸이",text:"강아지 몽이가 산책 중 목걸이를 잃어버렸어요. 민지는 걸어온 길을 되짚어 봤어요. 벤치 아래에서 목걸이를 발견했어요. 몽이에게 다시 채워 주었어요.",cards:["몽이가 목걸이를 잃어버렸어요.","걸어온 길을 되짚었어요.","벤치 아래 목걸이를 발견했어요.","몽이에게 목걸이를 채워 주었어요."]}
];
const pairBank=[
 ["민지가 서둘러 집에 돌아갔어요.","민지는 비에 젖은 빨래가 떠올랐어요."],
 ["준우는 친구에게 책을 건넸어요.","친구가 읽고 싶어 하던 책이었어요."],
 ["하늘이는 약속 장소를 바꾸었어요.","비가 와서 지붕이 있는 곳으로 가야 했어요."],
 ["수빈이는 창문을 조용히 닫았어요.","바람에 읽던 책의 종이가 자꾸 넘어갔어요."],
 ["지호는 운동장으로 뛰어갔어요.","동생이 자신을 기다리고 있다는 연락을 받았어요."],
 ["연우는 전등을 켰어요.","해가 지자 방 안이 어두워졌어요."],
 ["지민이는 길을 돌아서 갔어요.","공사 중인 길을 피해야 했어요."],
 ["다혜는 친구의 어깨를 토닥였어요.","친구가 경기에서 져서 속상해했어요."],
 ["서준이는 물병을 챙겼어요.","길게 걸어 올라갈 산에 갈 예정이었어요."],
 ["하린이는 도서관에서 목소리를 낮췄어요.","다른 사람들이 집중해서 책을 읽고 있었어요."],
 ["아린이는 창밖을 오래 바라봤어요.","첫눈이 내려 온 세상이 하얘졌어요."],
 ["민호는 의자 옆에 가방을 놓았어요.","통로를 지나는 친구들이 걸려 넘어지지 않도록 했어요."]
];
const sortBank=[
 ["글에서 답 찾기","글을 읽고 생각 나누기"],
 ["주인공은 어디에서 아기 새를 만났나요?",0],["내가 주인공이었다면 어떻게 도왔을까요?",1],["이야기에 등장하는 친구의 이름은 무엇인가요?",0],["가장 마음에 남은 부분은 어디이고, 왜 그런가요?",1],["주인공은 아침에 무엇을 했나요?",0],["인물의 행동에 대해 나는 어떻게 생각하나요?",1],["친구가 건네 준 물건은 무엇인가요?",0],["글을 읽고 떠오른 내 경험은 무엇인가요?",1],["두 사람은 어디에서 만나기로 했나요?",0],["어떤 표현이 재미있게 느껴졌나요? 그 까닭은요?",1],["이야기에서 비가 내린 때는 언제인가요?",0],["작가가 전하려는 생각에 나는 공감하나요?",1],["시 속에 어떤 꽃이 나오나요?",0],["이 시를 읽고 어떤 느낌이 드나요?",1],["주인공은 마지막에 누구를 만났나요?",0],["친구의 감상과 내 감상은 어떤 점이 다른가요?",1]
];
let slotChoice="shelf",mini=null,miniSeq=0,miniHintTimer;
function ensureDecor(){
 if(!Number.isFinite(S.decorCoins)||S.decorCoins<0)S.decorCoins=0;
 if(!Array.isArray(S.decorOwned))S.decorOwned=[];
 if(!S.decorPlaced||typeof S.decorPlaced!=="object")S.decorPlaced={};
 if(!S.miniWins||typeof S.miniWins!=="object")S.miniWins={};
 if(!Number.isFinite(S.miniEarned))S.miniEarned=0;
}
function mix(a){let b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function decorBalance(){ensureDecor();return '<span class="decor-balance" aria-label="별빛 코인 '+S.decorCoins+'개"><span>🪙</span><b>'+S.decorCoins+'</b><small>별빛 코인</small></span>'}
function decorVisual(slot,item){
 const [name,price,theme,icon]=item;
 return '<div aria-hidden="true" class="furnish furnish-'+slot+' furnish-'+theme+'"><span class="furnish-icon">'+icon+'</span><i></i><i></i><i></i><i></i><i></i></div>';
}
function decorRoom(){
 return '<div class="decor-room" aria-label="꾸민 도서관"><div class="room-wall"></div><div class="room-floor"></div>'+decorSlots.map(s=>{let id=S.decorPlaced[s.id],item=S.decorOwned.includes(id)?s.items[Number(String(id).split("-")[1])]:null;return '<button class="room-slot room-'+s.id+(slotChoice===s.id?' current':'')+(item?' furnished':'')+'" onclick="chooseSlot(\''+s.id+'\')" aria-label="'+s.name+': '+(item?item[0]:'비어 있음')+'">'+(item?decorVisual(s.id,item):'<div class="room-empty"><span>＋</span><b>'+s.icon+'</b></div>')+'<span class="room-label">'+(item?item[0]:s.name+' 놓기')+'</span></button>'}).join("")+'</div>';
}
function library(){
 ensureDecor();closeModal();const s=decorSlots.find(x=>x.id===slotChoice)||decorSlots[0];let placed=decorSlots.filter(x=>S.decorOwned.includes(S.decorPlaced[x.id])).length;
 const shop=s.items.map((item,i)=>{let id=s.id+"-"+i,owned=S.decorOwned.includes(id),equipped=owned&&S.decorPlaced[s.id]===id,affordable=S.decorCoins>=item[1];return '<article class="shop-card"><div class="shop-preview">'+decorVisual(s.id,item)+'</div><h3>'+item[0]+'</h3><div class="shop-price">'+(owned?(equipped?'✓ 배치 중':'✓ 보유 중'):'🪙 '+item[1]+' 코인')+'</div><button class="'+(equipped?'ghost':owned?'secondary':'primary')+'" onclick="buyDecor(\''+s.id+'\','+i+')" '+(equipped||!owned&&!affordable?'disabled':'')+'>'+(equipped?'배치 완료':owned?'배치하기':affordable?'구매하고 배치':'코인 부족')+'</button></article>'}).join("");
 setView("library",'<div class="library-switch"><button class="secondary" aria-current="page">내 도서관 꾸미기</button><button class="ghost" onclick="readingLibrary()">읽기 도감</button></div><div class="decor-heading"><div><h1>나만의 별빛 도서관</h1><p>미니게임을 즐기고 얻은 코인으로 내 도서관을 꾸며요!</p></div>'+decorBalance()+'</div><div class="decor-layout"><section class="decor-scene-panel"><div class="decor-scene-top"><h2>내 도서관</h2><span>가구 '+placed+' / '+decorSlots.length+'</span></div>'+decorRoom()+'<div class="decor-under"><p>꾸미고 싶은 자리를 눌러 보세요.</p><button class="primary" onclick="minigames()">미니게임으로 코인 모으기</button></div></section><section class="panel decor-shop"><h2>별빛 가구점</h2><p>가구를 사면 바로 도서관에 놓을 수 있어요.</p><div class="slot-picker" role="group" aria-label="가구 종류">'+decorSlots.map(x=>'<button class="'+(x.id===s.id?'selected':'')+'" onclick="chooseSlot(\''+x.id+'\')">'+x.icon+' '+x.name+'</button>').join("")+'</div><div class="shop-heading"><h3>'+s.icon+' '+s.name+'</h3>'+(S.decorPlaced[s.id]?'<button class="ghost remove-decor" onclick="removeDecor(\''+s.id+'\')">보관하기</button>':'')+'</div><div class="shop-grid">'+shop+'</div><p class="decor-note">한 번 산 가구는 계속 바꿔 놓을 수 있어요. 보관해도 사라지지 않아요.</p><button class="ghost room-return" onclick="showDecorRoom()">내 도서관 보기</button></section></div><div class="decor-summary"><span>🎁 모은 가구 <b>'+S.decorOwned.length+' / 24</b></span><span>🎮 미니게임 완성 <b>'+Object.values(S.miniWins).reduce((a,b)=>a+b,0)+'회</b></span><span>🪙 모은 코인 <b>'+S.miniEarned+'개</b></span></div>');
}
function chooseSlot(id){if(!decorSlots.some(s=>s.id===id))return;slotChoice=id;sfx();let y=window.scrollY;library();window.scrollTo(0,y);if(window.innerWidth<900){document.querySelector(".decor-shop")?.scrollIntoView({behavior:motion(),block:"start"})}}
function buyDecor(slot,index){ensureDecor();let s=decorSlots.find(x=>x.id===slot),item=s?.items[index];if(!item)return;let id=slot+"-"+index;if(!S.decorOwned.includes(id)){if(S.decorCoins<item[1])return;S.decorCoins-=item[1];S.decorOwned.push(id);notify(item[0]+"을(를) 구입했어요!")}else notify(item[0]+"을(를) 배치했어요!");S.decorPlaced[slot]=id;save();sfx("success");let y=window.scrollY;library();if(window.innerWidth<900)document.querySelector(".decor-scene-panel")?.scrollIntoView({behavior:motion(),block:"start"});else window.scrollTo(0,y)}
function removeDecor(slot){if(!S.decorPlaced[slot])return;delete S.decorPlaced[slot];save();let y=window.scrollY;library();window.scrollTo(0,y);notify("보관함에 가구를 넣었어요. 다시 배치할 수 있어요.")}
function showDecorRoom(){document.querySelector(".decor-scene-panel")?.scrollIntoView({behavior:motion(),block:"start"})}
function motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}
function minigames(){
 ensureDecor();closeModal();clearTimeout(miniHintTimer);mini=null;
 setView("mini",'<div class="mini-banner"><div><div class="eyebrow">별빛 도서관 놀이터</div><h1>미니게임으로 코인 모으기</h1><p>게임을 완성하면 별빛 코인을 받아요. 시간 제한 없이 다시 도전할 수 있어요.</p></div>'+decorBalance()+'</div><div class="mini-cards">'+Object.entries(miniDefs).map(([id,m])=>'<article class="mini-card mini-'+m.theme+'"><div class="mini-art"><span>'+m.icon+'</span><i></i><i></i><i></i></div><div class="mini-card-body"><h2>'+m.name+'</h2><p>'+m.desc+'</p><div class="mini-card-meta"><b>🪙 +'+m.reward+'</b><span>완성 '+(S.miniWins[id]||0)+'회</span></div><button class="primary" onclick="startMini(\''+id+'\')">게임 시작</button></div></article>').join("")+'</div><section class="play-invite"><div><h2>모은 코인으로 무엇을 살까?</h2><p>가구점에서 원하는 가구를 골라 도서관을 꾸며요.</p></div><button class="secondary" onclick="library()">내 도서관으로</button></section>');
}
function startMini(id){
 ensureDecor();if(!miniDefs[id])return;closeModal();clearTimeout(miniHintTimer);playMusic();
 mini={id,token:++miniSeq,round:0,mistakes:0,feedback:"",claimed:false};
 if(id==="order"){mini.rounds=mix(orderBank).slice(0,3);setupOrder()}
 if(id==="pairs"){const ps=mix(pairBank).slice(0,4);mini.cards=mix(ps.flatMap((p,i)=>p.map((t,k)=>({pair:i,kind:k,text:t}))));mini.open=[];mini.found=[];mini.matched=0;mini.lock=false}
 if(id==="sort"){mini.cards=mix(sortBank.slice(1)).slice(0,8);mini.sorted=[0,0]}
 renderMini();
}
function setupOrder(){mini.order=[];mini.shuffled=mix([0,1,2,3]);if(mini.shuffled.every((x,i)=>x===i))mini.shuffled.push(mini.shuffled.shift());mini.done=false;mini.feedback=""}
function miniHeader(progress,total){const m=miniDefs[mini.id];return '<div class="mini-game-top"><button class="ghost" onclick="leaveMini()">놀이터로</button><div><h1>'+m.icon+' '+m.name+'</h1><div class="mini-track"><div class="bar"><i style="width:'+progress/total*100+'%"></i></div><b>'+progress+' / '+total+'</b></div></div>'+decorBalance()+'</div>'}
function renderMini(){
 if(!mini||mini.claimed)return;clearTimeout(miniHintTimer);let html="",m=mini;
 if(m.id==="order"){
 const r=m.rounds[m.round],slots=r.cards.map((_,i)=>'<button class="mini-order-slot '+(m.order[i]!==undefined?'filled':'')+'" onclick="miniUnplace('+i+')" '+(m.order[i]===undefined||m.done?'disabled':'')+'><b>'+(i+1)+'</b><span>'+(m.order[i]!==undefined?escapeHtml(r.cards[m.order[i]]):'사건 카드를 놓으세요')+'</span>'+(m.order[i]!==undefined&&!m.done?'<small>×</small>':'')+'</button>').join("");
 html=miniHeader(m.round+(m.done?1:0),3)+'<div class="mini-instruction"><b>책 수리 '+(m.round+1)+'단계</b><p>글을 읽고 일을 먼저 일어난 순서부터 눌러 배열해요.</p></div><div class="mini-reading"><h2>'+r.title+'</h2><p>'+escapeHtml(r.text)+'</p></div><div class="mini-order-grid"><section><h2>흩어진 사건 카드 <small class="mini-order-count">'+m.order.length+' / 4 배치</small></h2><div class="mini-order-cards">'+m.shuffled.map(i=>'<button class="mini-event-card" onclick="miniPlace('+i+')" '+(m.order.includes(i)||m.done?'disabled':'')+'>'+escapeHtml(r.cards[i])+'</button>').join("")+'</div></section><section><h2>완성할 이야기</h2><div class="mini-order-cards">'+slots+'</div></section></div><div class="mini-feedback" role="status">'+escapeHtml(m.feedback||"카드를 누르면 오른쪽(또는 아래)의 빈칸에 놓여요.")+'</div><div class="mini-controls">'+(m.done?'<button class="primary next-mini" onclick="miniNextOrder()">'+(m.round===2?'보상 받기':'다음 이야기')+'</button>':'<button class="ghost" onclick="miniClearOrder()">다시 배열</button><button class="primary" onclick="miniCheckOrder()" '+(m.order.length!==4?'disabled':'')+'>책 수리 완료</button>')+'</div>';
 }else if(m.id==="pairs"){
 html=miniHeader(m.matched,4)+'<div class="mini-instruction"><b>서로 관련 있는 사건과 까닭을 찾아요.</b><p>카드를 두 장씩 열고 내용을 읽은 뒤 ‘짝 확인하기’를 눌러요. 사건과 까닭을 연결해요.</p></div><div class="pair-grid">'+m.cards.map((c,i)=>{let found=m.found.includes(i),open=m.open.includes(i);return '<button class="pair-card '+(open?'flipped':'')+(found?' matched':'')+'" onclick="miniFlip('+i+')" '+(found||open||m.lock?'disabled':'')+' aria-label="'+(found?'맞춘 카드':open?c.text:'뒤집을 카드 '+(i+1))+'">'+(found?'<span class="pair-symbol">✓</span><b>짝 발견!</b>':open?'<span class="pair-kind">'+(c.kind?'까닭':'사건')+'</span><span>'+escapeHtml(c.text)+'</span>':'<span class="pair-symbol">✦</span><span>카드 열기</span>')+'</button>'}).join("")+'</div><div class="mini-feedback" role="status">'+escapeHtml(m.feedback||(m.open.length===2?"두 카드의 내용을 비교한 뒤 짝을 확인해요.":m.open.length===1?"다른 카드 한 장을 더 열어 보세요.":"아무 카드나 한 장 열어 보세요."))+'</div><div class="mini-controls"><button class="primary '+(m.open.length===2?"next-mini":"")+'" onclick="miniConfirmPair()" '+(m.open.length===2?"":"disabled")+'>짝 확인하기</button></div>';
 }else{
 const q=m.cards[m.round];
 html=miniHeader(m.round,8)+'<div class="mini-instruction"><b>질문 우체부가 되어 편지를 배달해요.</b><p>편지에 적힌 질문이 어떤 종류인지 생각하고 우체통을 눌러요.</p></div><div class="letter-zone"><div class="mini-letter"><div>✉️ 질문 편지 '+(m.round+1)+'</div><h2>'+escapeHtml(q[0])+'</h2></div></div><div class="mailboxes">'+sortBank[0].map((label,i)=>'<button class="mailbox mailbox-'+i+'" onclick="miniDeliver('+i+')"><span class="mailbox-icon">'+(i?'💭':'📖')+'</span><b>'+label+'</b><small>'+(i?'내 생각, 느낌, 이유를 말해요.':'글에서 답을 직접 찾을 수 있어요.')+'</small><span class="mail-count">배달 '+m.sorted[i]+'개</span></button>').join("")+'</div><div class="mini-feedback" role="status">'+escapeHtml(m.feedback||"편지를 읽고 알맞은 우체통을 눌러요.")+'</div>';
 }
 setView("mini",'<div class="mini-play">'+html+'</div>');
 miniHintTimer=setTimeout(()=>{if(view==="mini"&&mini&&!mini.claimed){let f=document.querySelector(".mini-feedback");if(f&&!mini.feedback)f.textContent=mini.id==="order"?(mini.order.length===4?"배열을 확인한 다음 ‘책 수리 완료’를 눌러 보세요.":"위쪽 사건 카드를 순서대로 눌러 보세요."):mini.id==="pairs"?(mini.open.length===2?"두 카드의 내용을 다 읽었으면 ‘짝 확인하기’를 눌러 보세요.":"한 장을 누른 뒤 다른 카드 한 장을 눌러 보세요."):"두 우체통 중 하나를 누르면 편지를 배달할 수 있어요."}},11000)
}
function redrawMini(){let y=window.scrollY;renderMini();window.scrollTo(0,y)}
function miniPlace(i){if(view!=="mini"||mini?.id!=="order"||mini.done||mini.order.includes(i))return;mini.order.push(i);mini.feedback="";sfx();redrawMini()}
function miniUnplace(i){if(view!=="mini"||mini?.id!=="order"||mini.done)return;mini.order.splice(i,1);mini.feedback="";sfx();redrawMini()}
function miniClearOrder(){if(mini?.id!=="order"||mini.done)return;mini.order=[];mini.feedback="";redrawMini()}
function miniCheckOrder(){if(mini?.id!=="order"||mini.done||mini.order.length!==4)return;if(!mini.order.every((x,i)=>x===i)){mini.mistakes++;mini.feedback="아직 순서가 달라요. 글을 다시 읽고 먼저 일어난 사건을 생각해 보세요.";sfx("wrong");redrawMini();return}mini.done=true;mini.feedback="책 수리 성공! 사건이 알맞은 순서로 정리됐어요.";sfx("success");redrawMini()}
function miniNextOrder(){if(!mini||mini.id!=="order"||!mini.done)return;if(mini.round===2){finishMini();return}mini.round++;setupOrder();renderMini()}
function miniFlip(i){
 if(view!=="mini"||mini?.id!=="pairs"||mini.lock||mini.found.includes(i)||mini.open.includes(i))return;
 mini.open.push(i);mini.feedback="";sfx("click");mini.lock=mini.open.length===2;redrawMini();
}
function miniConfirmPair(){
 if(view!=="mini"||mini?.id!=="pairs"||mini.open.length!==2||mini.claimed)return;
 let [a,b]=mini.open,ok=mini.cards[a].pair===mini.cards[b].pair;
 if(ok){mini.found.push(a,b);mini.matched++;mini.feedback="짝을 찾았어요! 사건과 까닭이 잘 연결되었어요.";sfx("success")}
 else{mini.mistakes++;mini.feedback="다른 카드였어요. 카드의 내용을 기억해 두고 다시 찾아 봐요.";sfx("wrong")}
 mini.open=[];mini.lock=false;if(mini.matched===4)finishMini();else redrawMini()
}
function miniDeliver(i){if(view!=="mini"||mini?.id!=="sort"||mini.claimed)return;let q=mini.cards[mini.round];if(q[1]!==i){mini.mistakes++;mini.feedback="다른 우체통에 넣어 보세요. 글에서 답을 바로 찾는 질문인지, 내 생각을 말하는 질문인지 살펴봐요.";sfx("wrong");redrawMini();return}mini.sorted[i]++;mini.round++;sfx("success");if(mini.round===8){finishMini();return}mini.feedback="배달 성공! 다음 질문 편지가 도착했어요.";redrawMini()}
function finishMini(){
 if(!mini||mini.claimed)return;mini.claimed=true;clearTimeout(miniHintTimer);const m=miniDefs[mini.id];ensureDecor();S.decorCoins+=m.reward;S.miniEarned+=m.reward;S.miniWins[mini.id]=(S.miniWins[mini.id]||0)+1;save();sfx("success");
 setView("mini",'<div class="panel mini-victory"><div class="victory-medal">🏆</div><h1>'+m.name+' 완성!</h1><p>끝까지 도전해서 읽기 연습을 마쳤어요.</p><div class="victory-reward"><span>🪙</span><b>+'+m.reward+'</b><span>별빛 코인 획득</span></div>'+decorBalance()+'<div class="mini-controls"><button class="ghost" onclick="minigames()">다른 게임</button><button class="ghost" onclick="startMini(\''+mini.id+'\')">한 번 더</button><button class="primary next-mini" onclick="library()">코인으로 도서관 꾸미기</button></div></div>');
}
function leaveMini(){if(!mini||mini.claimed){minigames();return}modal('<h2>놀이터로 돌아갈까요?</h2><p style="margin:14px 0">진행 중인 미니게임은 저장되지 않아요. 이미 모은 코인과 가구는 그대로예요.</p><div class="actions"><button class="ghost" onclick="closeModal();miniResume()">계속 하기</button><button class="primary" onclick="minigames()">돌아가기</button></div>')}
function miniResume(){if(mini&&!mini.claimed)redrawMini()}
