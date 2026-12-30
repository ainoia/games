"use strict";
// Phase 2: each learning goal has a different restoration tool.
// The original cases, evidence groups and scoring are preserved.
const CASE_WORK={
 "1-0":{kind:"pair",title:"두 신고서 복원",instruction:"두 주민의 기록에 알맞은 뜻표를 붙여 서로 다른 신고서를 복원해요.",slots:["수리점 신고 ‘배’","과일 가게 신고 ‘배’"],line:[1,3],tokens:[["🍐","달콤한 과일"],["⛵","물 위의 탈것"],["🧍","몸의 일부"]],answers:[1,0],result:"서로 다른 두 배의 신고서가 제자리를 찾았어요."},
 "1-1":{kind:"method",title:"탐정 도구 선택",instruction:"문장 속 ‘눈’의 뜻을 알아낼 때 사용할 수사 도구를 기록에 놓아요.",target:"낱말의 뜻 알아내기",tokens:[["💭","처음 떠오른 뜻으로 정하기"],["📄","다른 문장 무시하기"],["🔎","앞뒤 문장과 필요할 때 사전 살피기"]],action:"수사 도구 사용하기"},
 "2-0":{kind:"delivery",title:"과일 가게 주문 배달",instruction:"주문표와 현장 기록을 읽고 알맞은 물건을 주문 상자에 넣어 손님에게 전달해요.",target:"손님의 주문 상자",tokens:[["🧍","몸의 일부"],["⛵","물 위를 다니는 탈것"],["🍐","달콤한 과일"]],action:"손님에게 전달하기"},
 "2-1":{kind:"delivery",title:"나루터 신고 접수",instruction:"신고한 물건을 찾아 나루터 신고서에 붙여요.",target:"나루터 신고서",tokens:[["⛵","물 위를 다니는 탈것"],["🍐","달콤한 과일"],["🧍","몸의 일부"]],action:"신고서 접수하기"},
 "2-2":{kind:"pair",title:"두 ‘눈’ 관찰 카드",instruction:"각각의 ‘눈’이 가리키는 뜻 그림을 두 관찰 기록에 붙여요.",slots:["루미의 눈","창밖의 눈"],line:[1,3],tokens:[["👁️","사람의 몸의 기관"],["❄️","하늘에서 내리는 눈"]],answers:[0,1],result:"두 가지 뜻을 관찰 카드에 정확하게 연결했어요."},
 "3-0":{kind:"delivery",title:"공방 재료 전달",instruction:"기록을 보고 초대장을 만드는 데 필요한 ‘풀’을 작업대에 보내요.",target:"초대장 작업대",tokens:[["🌱","들에 자라는 식물"],["🧴","종이를 붙이는 물질"],["🌿","풀이 자라는 곳"]],action:"공방에 재료 전달하기"},
 "3-1":{kind:"pair",title:"두 행동 기록 복원",instruction:"운동장과 냇가에서 사용된 ‘차다’의 뜻표를 각각 붙여요.",slots:["운동장 기록","냇가 기록"],line:[0,3],tokens:[["⚽","발로 밀다"],["🧊","온도가 낮다"],["🥛","가득하다"],["⌚","몸에 두르다"]],answers:[0,1],result:"운동장과 냇가 기록의 뜻이 정확해졌어요."},
 "3-2":{kind:"pair",title:"밤의 두 모습 복원",instruction:"두 쪽지의 앞뒤 표현을 살펴 ‘밤’의 뜻표를 알맞게 붙여요.",slots:["할머니의 쪽지","가로등 쪽지"],line:[1,3],tokens:[["🌰","먹는 열매"],["🌙","어두운 시간"]],answers:[0,1],result:"앞뒤 표현을 이용해 같은 모양의 낱말을 구별했어요."},
 "7-0":{kind:"reference",word:"그것",tokens:[["👧","하린이"],["📦","파란 상자"],["🔑","작은 열쇠"]],sentences:["하린이에게는 작은 열쇠가 들어 있었어요.","파란 상자에는 작은 열쇠가 들어 있었어요.","작은 열쇠에는 작은 열쇠가 들어 있었어요."],action:"소포 기록 복원하기"},
 "7-1":{kind:"reference",word:"그곳",tokens:[["🌳","마을 공원"],["🌸","벚나무"],["👫","우리"]],sentences:["마을 공원에는 커다란 벚나무가 있어요.","벚나무에는 커다란 벚나무가 있어요.","우리에게는 커다란 벚나무가 있어요."],action:"약속 장소 전달하기"},
 "7-2":{kind:"reference",word:"이러한 행동",tokens:[["🤝","친구와 함께 놀기"],["🚶","천천히 걷기"],["🏃","복도에서 뛰기"]],sentences:["친구와 함께 노는 것은 위험하니 천천히 걸어요.","천천히 걷는 것은 위험하니 천천히 걸어요.","복도에서 뛰는 것은 위험하니 천천히 걸어요."],action:"안내문 복원하기"},
 "12-1":{kind:"reference",word:"그것",tokens:[["⚙️","기록 장치"],["📍","제자리"],["⚙️","은색 톱니바퀴"]],sentences:["기록 장치를 제자리에 끼우면 장치를 멈출 수 있어요.","제자리를 제자리에 끼우면 장치를 멈출 수 있어요.","은색 톱니바퀴를 제자리에 끼우면 장치를 멈출 수 있어요."],action:"부품 끼우기"},
 "8-1":{kind:"story",roles:["중요한 행동 또는 변화"],title:"잃어버린 중요 장면",headline:"이야기의 문제를 해결한 행동",action:"이야기 장면 복원하기"},
 "9-0":{kind:"story",roles:["인물들이 한 중요한 행동","그 행동으로 달라진 결과"],title:"정원 이야기 편집실",headline:"글쓴이가 전하려는 마음",action:"이야기책 완성하기"},
 "9-1":{kind:"story",roles:["노력하는 과정 또는 달라진 결과"],title:"첫 비행 이야기 편집실",headline:"글쓴이가 전하려는 마음",action:"이야기책 완성하기"},
 "10-0":{kind:"claim",roles:["글쓴이의 주장"],title:"축제 의견 게시판",direct:true,action:"주장 게시하기"},
 "10-1":{kind:"claim",roles:["주장을 뒷받침하는 근거"],title:"독서 시간 의견서",fixed:"학교에 책을 읽을 수 있는 쉬는 시간을 늘립시다.",direct:true,action:"근거가 담긴 의견서 게시하기"},
 "11-0":{kind:"claim",roles:["주장을 뒷받침하는 근거","글쓴이의 주장"],title:"물 절약 회의 기록",headline:"주장과 근거를 아우르는 중심 생각",action:"회의록 전달하기"},
 "11-1":{kind:"claim",roles:["주장을 뒷받침하는 근거","글쓴이의 주장"],title:"골목길 안전 회의 기록",headline:"주장과 근거를 아우르는 중심 생각",action:"회의록 전달하기"},
 "13-0":{kind:"story",roles:["갈등을 해결한 행동","갈등을 해결한 결과"],title:"첫 번째 기록탑 문서",headline:"이야기의 중심 생각",action:"첫 번째 문서 봉인 해제"},
 "13-1":{kind:"claim",roles:["주장을 뒷받침하는 근거","글쓴이의 주장"],title:"두 번째 기록탑 문서",headline:"글 전체의 중심 생각",action:"두 번째 문서 봉인 해제"},
 "14-0":{kind:"claim",roles:["글쓴이의 부탁","그 까닭이 되는 근거"],title:"도서관 안내판 복원",headline:"안내문의 중심 생각",action:"안내판 게시하기"}
};
let work={slots:[],roles:[],notes:[],pick:null};
const emptyWork=()=>({slots:[],roles:[],notes:[],pick:null});
const cfg=()=>{const t=task();return sideCurrent()?.work||CASE_WORK[stage.n+"-"+idx]||(t.type==="dict"?{kind:"dict",title:"사전 뜻풀이 복원",action:"뜻풀이 기록에 붙이기"}:t.type==="order"?{kind:"order",title:"시간 순서 장면 복원",action:"이야기 필름 이어 붙이기"}:t.type==="write"?{kind:"journal",title:"나의 탐정 일지",action:"수사 일지 봉인하기"}:{kind:"relation",title:"낱말 관계 분류함",action:"분류 기록 등록하기"})};
const roleMode=()=>!!cfg().roles;
function slotsFor(c=cfg(),t=task()){if(c.direct||c.kind==="journal")return 0;if(c.kind==="order")return t.items.length;if(c.kind==="pair")return c.slots.length;return 1}
function getTokens(c=cfg(),t=task()){
 if(c.kind==="dict")return found&&dictEntries(found).length?dictEntries(found).map(([m,e])=>["📖",m,e]):[];
 if(c.kind==="order")return t.items.map((s,i)=>["▧",s]);
 if(c.kind==="story"||c.kind==="claim")return c.direct?[]:t.choices.map(s=>["▤",s]);
 return c.tokens||[];
}
function workSetFromCheckpoint(cp){
 const c=cfg(),t=task();work=emptyWork();
 if(cp.fieldVersion===2&&cp.work){
   const w=cp.work,limit=c.kind==="relation"?t.choices.length:getTokens(c,t).length;
   work.slots=Array.from({length:slotsFor(c,t)},(_,i)=>Number.isInteger(w.slots?.[i])&&w.slots[i]>=0&&w.slots[i]<limit?w.slots[i]:null);
   work.roles=Array.from({length:c.roles?.length||0},(_,i)=>Number.isInteger(w.roles?.[i])&&w.roles[i]>=0&&w.roles[i]<t.passage.length?w.roles[i]:null);
   work.notes=Array.from({length:3},(_,i)=>typeof w.notes?.[i]==="string"?w.notes[i]:"");
 }else{
   // An older completed current case is kept solved; unfinished choices can be revisited.
   if(c.roles)work.roles=c.roles.map((_,i)=>good?(t.clueGroups[i].find(x=>picked.includes(x))??t.clueGroups[i][0]):(picked[i]??null));
   if(c.kind==="pair"&&good)work.slots=[...c.answers];
   else if(c.kind==="order")work.slots=[...order];
   else if(!c.direct&&c.kind!=="journal"&&c.kind!=="pair"&&Number.isInteger(choice)&&choice>=0)work.slots=[choice];
   if(c.kind==="journal"&&draft)work.notes=[draft,"",""];
 }
 if(c.roles)picked=work.roles.filter(Number.isInteger);
}
function workSnapshot(){return {slots:[...work.slots],roles:[...work.roles],notes:[...work.notes]}}
function selectedToken(kind,i){return work.pick?.kind===kind&&work.pick.i===i}
function workToken(kind,i,label,icon="",extra="",used=false){
  return '<button type="button" class="work-token '+(selectedToken(kind,i)?'held ':'')+(used?'used':'')+'" data-action="work-pick" data-kind="'+kind+'" data-i="'+i+'" data-work-token="1" aria-pressed="'+selectedToken(kind,i)+'" '+(good?'disabled':'')+'>'+(icon?'<span class="work-token-icon" aria-hidden="true">'+sprite(spriteFor(icon,label))+'</span>':'')+'<span class="work-token-text">'+esc(label)+(extra?'<small>예: '+esc(extra)+'</small>':'')+'</span>'+(used?'<span class="token-check" aria-label="배치됨">✓</span>':'')+'</button>'
}
function workSlot(kind,i,label,content,filled=false,extra=""){
 const active=work.pick?.kind===kind;
 return '<button type="button" class="work-slot '+(filled?"filled ":"")+(active?"target-ready ":"")+extra+'" data-action="work-place" data-kind="'+kind+'" data-i="'+i+'" data-work-drop="1" '+(good?"disabled":"")+'><span class="work-slot-label">'+esc(label)+(filled&&!good?'<span aria-hidden="true">×</span>':"")+'</span>'+content+'</button>'
}
function solutionSlot(i,label,extra=""){
 const tok=getTokens()[work.slots[i]];
 return workSlot("solution",i,label,tok?'<span class="placed-icon" aria-hidden="true">'+sprite(spriteFor(tok[0],tok[1]))+'</span><strong>'+esc(tok[1])+'</strong>':'<span class="slot-plus" aria-hidden="true">＋</span><span class="slot-placeholder">선택한 카드 놓기</span>',!!tok,extra);
}
function pool(c=cfg(),t=task(),className=""){
 const arr=getTokens(c,t);
 return '<div class="work-pool '+className+'">'+arr.map((a,i)=>workToken("solution",i,a[1],a[0],a[2]||"",work.slots.includes(i))).join("")+'</div>'
}
function workPickStatus(){return work.pick?'<div class="work-pick-status" role="status">카드를 들었어요. 넣을 자리를 눌러 보세요. <button type="button" class="btn ghost small" data-action="work-cancel">선택 취소</button></div>':'<div class="work-pick-status quiet" data-work-hint>카드를 누른 다음 빈자리를 누르거나 끌어 놓아요.</div>'}
function shell(c,inner){return '<section class="case-workbench work-'+c.kind+'"><div class="work-head"><h2>'+esc(c.title)+'</h2><p>'+esc(c.instruction||({"dict":"기본형을 검색한 다음 문맥에 맞는 뜻풀이를 골라 기록에 붙여요.","reference":"가리키는 말과 그 대상의 카드를 연결해 원래 문장을 복원해요.","relation":"두 기록의 뜻 사이에 관련이 있는지 살펴 알맞은 분류함에 넣어요.","order":"장면 카드를 시간 순서에 맞춰 놓고 흩어진 이야기를 이어 붙여요.","story":"이야기의 중요한 장면을 제자리에 붙이고 글의 중심 생각을 복원해요.","claim":"기록에서 알맞은 주장과 근거를 찾아 의견서를 완성해요.","journal":"실제로 읽은 글을 떠올리며 세 칸을 채워요."}[c.kind]||""))+'</p></div>'+inner+'</section>'}
function workbenchPanel(t=task()){
 const c=cfg(),n=slotsFor(c,t);
 if(c.kind==="delivery"||c.kind==="method"){
  const tok=getTokens(c,t)[work.slots[0]];
  return shell(c,'<div class="delivery-scene art art'+DISTRICTS[stage.d].art+'"><div class="scene-destination">'+sprite(c.kind==="delivery"?"envelope":"magnifier","inline-sprite")+' '+esc(c.target)+'</div>'+solutionSlot(0,c.target,"delivery-target")+(good&&tok?'<span class="scene-accepted">✓ 전달 완료</span>':'')+'</div>'+(!good?workPickStatus()+pool(c,t,"object-pool"):""));
 }
 if(c.kind==="pair"){
  return shell(c,'<div class="pair-destinations">'+c.slots.map((label,i)=>'<article class="pair-record"><p>'+mark(t.passage[c.line[i]])+'</p>'+solutionSlot(i,label)+'</article>').join("")+'</div>'+(!good?workPickStatus()+pool(c,t,"object-pool"):'<p class="work-result">'+esc(c.result)+'</p>'));
 }
 if(c.kind==="relation"){
  const labels=[["↔","다의어","서로 관련 있는 여러 뜻"],["≠","동형이의어","모양이 같고 관련 없는 뜻"],["＝","같은 뜻","두 기록의 뜻이 같다"]];
  return shell(c,'<div class="relation-dossier"><span aria-hidden="true">'+sprite("document")+'</span><div><b>두 낱말의 조사 기록</b>'+picked.map(i=>'<p>'+mark(t.passage[i])+'</p>').join("")+'</div></div><div class="relation-folders">'+labels.map((a,i)=>'<button type="button" class="folder-bin '+(work.slots[0]===i?'filed':'')+'" data-action="work-sort" data-i="'+i+'" aria-pressed="'+(work.slots[0]===i)+'" '+(good?'disabled':'')+'><span class="folder-icon" aria-hidden="true">'+a[0]+'</span><strong>'+a[1]+'</strong><small>'+a[2]+'</small>'+(work.slots[0]===i?'<span class="folder-file">'+sprite("document","inline-sprite")+' 기록을 넣었어요</span>':'<span class="folder-file empty-file">여기에 분류</span>')+'</button>').join("")+'</div>');
 }
 if(c.kind==="dict"){
  const line=t.passage.find(s=>s.includes("[["))||t.passage[0];
  return shell(c,'<div class="dictionary-restore"><div class="dict-record"><span class="archive-tag">복원할 문장</span><p>'+mark(line)+'</p>'+solutionSlot(0,"문맥에 맞는 뜻풀이","definition-slot")+'</div></div>'+(!good?'<section class="dictionary dictionary-work"><h3 class="icon-label">'+sprite("book","inline-sprite")+' 수사 국어사전</h3><div class="searchrow"><input id="dict-input" value="'+esc(query)+'" placeholder="낱말의 기본형 검색" autocomplete="off" enterkeyhint="search" aria-label="사전 검색어"><button type="button" class="btn small green" data-action="dict-search">검색</button></div><p class="note">학습용 낱말 사전 · 활용형은 기본형으로 바꿔 검색하세요.</p>'+
 (found?(dictEntries(found).length?'<div class="search-found" role="status">‘'+esc(found)+'’ 뜻풀이 '+dictEntries(found).length+'개를 찾았어요.</div>'+(found===t.word?workPickStatus()+pool(c,t,"definition-pool"):'<p class="search-found" role="status">찾은 뜻풀이를 읽어 볼 수 있어요. 복원할 문장에 표시된 낱말도 검색해 보세요.</p>'+dictEntries(found).map(([m,e])=>'<div class="lookup-reference"><b>'+esc(m)+'</b><small>예: '+esc(e)+'</small></div>').join("")):'<p class="search-found" role="status">‘'+esc(found)+'’ 검색 결과가 없어요. 기본형을 다시 확인해요.</p>'):'<p class="note" role="status">검색창에 기본형을 입력하고 검색을 눌러요.</p>')+'</section>':""));
 }
 if(c.kind==="reference"){
  const tok=getTokens(c,t)[work.slots[0]],line=t.passage.find(s=>s.includes("[["))||t.passage.at(-1);
  return shell(c,'<div class="reference-wire"><div class="reference-word"><small>가리키는 말</small><strong>'+esc(c.word)+'</strong></div><div class="wire-arrow" aria-hidden="true">→</div>'+solutionSlot(0,"가리키는 대상","reference-target")+'</div><div class="restored-sentence"><small>연결한 뒤의 문장</small><p>'+(tok?esc(c.sentences[work.slots[0]]):mark(line))+'</p></div>'+(!good?workPickStatus()+pool(c,t,"object-pool"):""));
 }
 if(c.kind==="order"){
  return shell(c,'<div class="film-strip">'+Array.from({length:n},(_,i)=>'<div class="film-frame">'+solutionSlot(i,(i+1)+'번째 장면')+'</div>').join("")+'</div>'+(!good?workPickStatus()+pool(c,t,"timeline-pool"):""));
 }
 if(c.kind==="story"||c.kind==="claim"){
  const rolesReady=c.roles.every((_,i)=>Number.isInteger(work.roles[i]));
  const roles='<div class="report-roles">'+c.roles.map((role,i)=>{const v=work.roles[i],filled=Number.isInteger(v);return workSlot("role",i,role,filled?'<span class="report-line">'+mark(t.passage[v])+'</span>':'<span class="slot-plus" aria-hidden="true">＋</span><span class="slot-placeholder">수집한 기록을 가져오기</span>',filled,"report-role")}).join("")+'</div>';
  return shell(c,'<div class="report-paper '+(c.kind==="story"?'story-paper':'claim-paper')+'"><div class="report-ribbon">'+(c.kind==="story"?sprite("book","inline-sprite")+" 이야기책 편집":sprite("pin","inline-sprite")+" 주민 의견 게시")+'</div>'+(c.fixed?'<div class="fixed-claim"><strong>글쓴이의 주장</strong><p>'+esc(c.fixed)+'</p></div>':'')+roles+(c.direct?"":'<div class="report-divider"></div>'+solutionSlot(0,c.headline||"중심 생각","report-headline"))+'</div>'+(!good?(work.pick?.kind==="role"?workPickStatus():!rolesReady?'<div class="work-pick-status quiet" data-work-hint>수집한 기록에서 필요한 문장을 고르고 알맞은 칸을 눌러요. <button type="button" class="btn ghost small archive-return" data-action="work-focus-archive">기록 다시 보기 ↑</button></div>':c.direct?'<div class="work-pick-status quiet">기록이 알맞은 자리에 있는지 확인해요.</div>':workPickStatus()+pool(c,t,"headline-pool")):""));
 }
 if(c.kind==="journal"){
  const labels=["내가 읽은 글의 제목이나 종류","낱말의 뜻을 알아낸 방법 또는 글의 중심 생각","앞으로 실천할 읽기 방법"],hints=["예: 학교 알림장, 동화, 안내문","읽은 내용과 알아낸 생각을 적어요.","앞으로 글을 읽을 때 할 일을 적어요."];
  return shell(c,'<div class="journal-pages">'+labels.map((x,i)=>'<label class="journal-page"><span>'+esc(x)+'</span><textarea class="writing" data-work-note="'+i+'" placeholder="'+esc(hints[i])+'" '+(good?'disabled':'')+'>'+esc(work.notes[i]||"")+'</textarea></label>').join("")+'</div><p class="note">직접 작성한 일지는 선생님과 함께 읽고 이야기할 수 있어요.</p>');
 }
 return "";
}
function workArchive(t){
 const c=cfg(); if(!c.roles)return boardArchive(t);
 return '<section class="board-archive"><div class="archive-header"><div><h2>수집한 기록</h2><p>'+esc(t.clueInstruction||"의견서에 필요한 문장을 가져와요.")+'</p></div><span class="archive-tag">✓ '+discovered.length+'개 수집</span></div><div class="archive-records" id="clue-field">'+t.passage.map((line,i)=>'<button type="button" class="archive-line role-token '+(work.roles.includes(i)?"pinned ":"")+(selectedToken("role",i)?"held":"")+'" data-action="work-pick" data-kind="role" data-i="'+i+'" data-work-token="1" aria-pressed="'+selectedToken("role",i)+'" '+(good?"disabled":"")+'><span class="archive-number">'+(work.roles.includes(i)?"✓":i+1)+'</span><span>'+mark(line)+'</span><span class="archive-pin" aria-hidden="true">↗</span></button>').join("")+'</div>'+(clueGuide&&!good?'<p class="archive-alert" role="status">'+esc(feedback||t.clueInstruction)+'</p>':'')+'<p class="archive-footer">필요한 기록을 누르거나 끌어 주장·근거 또는 장면 칸에 가져가요.</p></section>'
}
function workPick(kind,i){
 if(good||view!=="play")return;
 const c=cfg(),t=task();
 if(kind==="solution"&&(!getTokens(c,t)[i]||c.kind==="dict"&&found!==t.word)){if(c.kind==="dict")setFeedback("복원할 낱말의 기본형을 먼저 검색해 보세요.");return}
 if(kind==="role"&&(!c.roles||!t.passage[i]))return;
 // With one evidence role the reader can file it immediately. Multi-role cases must connect to the correct labelled slot.
 if(kind==="role"&&c.roles.length===1){work.pick={kind,i};workPlace("role",0);return}
 work.pick=selectedToken(kind,i)?null:{kind,i};feedback="";sfx("click");render();
 if(work.pick)mobileNext();
}
function workPlace(kind,i){
 if(good||view!=="play")return;
 const c=cfg(),t=task(),arr=kind==="role"?work.roles:work.slots,limit=kind==="role"?c.roles?.length:slotsFor(c,t);
 if(!Number.isInteger(i)||i<0||i>=limit)return;
 if(work.pick&&work.pick.kind!==kind)return;
 if(!work.pick){
   if(Number.isInteger(arr[i])){arr[i]=null;if(kind==="role")picked=arr.filter(Number.isInteger);choice=null;feedback="";checkpoint();render();sfx("click")}
   return
 }
 const v=work.pick.i;
 if(kind==="role"||c.kind==="order")for(let j=0;j<arr.length;j++)if(arr[j]===v&&j!==i)arr[j]=null;
 arr[i]=v;work.pick=null;feedback="";
 if(kind==="role")picked=arr.filter(Number.isInteger);
 if(kind==="solution"&&c.kind==="order")order=arr.filter(Number.isInteger);
 if(kind==="solution"&&c.kind!=="order"&&c.kind!=="pair")choice=v;
 checkpoint();sfx("click");render();mobileNext();
}
function workSort(i){if(good||cfg().kind!=="relation"||i<0||i>=task().choices.length)return;work.slots[0]=i;choice=i;feedback="";checkpoint();sfx("click");render();mobileNext()}
function searchDictionary(){
 if(view!=="play"||good||task().type!=="dict")return;
 const newQuery=($("#dict-input")?.value??query).trim().normalize("NFC").replace(/\s+/g,"");
 query=newQuery;found=newQuery;choice=null;work.slots=[];work.pick=null;feedback=newQuery?"":"검색할 낱말을 입력해 주세요.";checkpoint();render();sfx("click");
}
function workReady(){
 if(good)return true;const c=cfg(),t=task();
 if(c.kind==="journal")return [0,1,2].every(i=>work.notes[i]?.trim());
 if(c.roles&&!c.roles.every((_,i)=>Number.isInteger(work.roles[i])))return false;
 if(clueCount(t)&&picked.length!==clueCount(t))return false;
 if(c.kind==="dict"&&found!==t.word)return false;
 return !slotsFor(c,t)||Array.from({length:slotsFor(c,t)},(_,i)=>Number.isInteger(work.slots[i])).every(Boolean);
}
function actionLabel(){const c=cfg();return c.action||({pair:"두 기록 함께 복원하기",relation:"분류함에 기록 등록하기"}[c.kind]||"기록 복원하기")}
function workCommit(){
 if(good||!workReady())return;
 const c=cfg(),t=task();
 if(c.roles){
   if(!t.clueGroups.every((group,i)=>group.includes(work.roles[i]))){fail("문장과 칸의 역할이 아직 맞지 않아요. 어떤 문장이 각 칸의 내용을 설명하는지 다시 살펴보세요.",true);return}
 }
 if(c.kind==="pair"){
   if(!c.answers.every((v,i)=>work.slots[i]===v)){fail("두 기록 중 뜻이 맞지 않는 곳이 있어요. 각 기록의 앞뒤 문장과 뜻표를 다시 비교해 보세요.");return}
   choice=t.answer;
 }else if(c.kind==="order"){order=work.slots.slice(0,t.items.length)}
 else if(c.kind==="journal"){
   draft=work.notes.map((v,i)=>["읽은 글","뜻 또는 중심 생각","실천할 읽기 방법"][i]+": "+v.trim()).join("\n");
 }else if(c.direct){choice=t.answer}
 else{choice=work.slots[0]}
 // Errors do not reveal a correct card. The feedback describes the mismatch.
 if(c.kind==="delivery"&&choice!==t.answer){fail("아직 기록과 전달한 물건이 연결되지 않아요. 현장의 주문이나 신고 문장을 다시 읽고 바꿔 보세요.");return}
 if(c.kind==="reference"&&choice!==t.answer){fail("바꾼 뒤의 문장이 어색하거나 앞의 기록과 이어지지 않아요. 가리키는 대상을 다시 연결해 보세요.");return}
 if(c.kind==="dict"&&choice!==t.answer){fail("문장의 상황과 뜻풀이가 어울리지 않아요. 증거와 사전 예문을 함께 비교해 보세요.");return}
 submit();
}
// Tap-to-place works for mouse, touch and keyboard. Pointer drag is an optional equivalent.
let dragCard=null,dragGhost=null,suppressWorkClick=false;
document.addEventListener("pointerdown",e=>{
 const b=e.target.closest?.("[data-work-token]");if(!b||b.disabled||e.button!==0&&e.pointerType==="mouse")return;
 dragCard={x:e.clientX,y:e.clientY,id:e.pointerId,kind:b.dataset.kind,i:Number(b.dataset.i),el:b,moved:false};
},{passive:true});
document.addEventListener("pointermove",e=>{
 if(!dragCard||dragCard.id!==e.pointerId)return;
 if(!dragCard.moved&&Math.hypot(e.clientX-dragCard.x,e.clientY-dragCard.y)<10)return;
 if(!dragCard.moved){
  dragCard.moved=true;try{dragCard.el.setPointerCapture(e.pointerId)}catch{}
  dragGhost=document.createElement("div");dragGhost.className="work-drag-ghost";dragGhost.textContent=dragCard.el.innerText?.trim().slice(0,120)||"카드";document.body.append(dragGhost);
 }
 if(e.cancelable)e.preventDefault();
 dragGhost.style.left=e.clientX+"px";dragGhost.style.top=e.clientY+"px";
},{passive:false});
function finishWorkDrag(e,cancel=false){
 if(!dragCard||dragCard.id!==e.pointerId)return;
 const d=dragCard;dragCard=null;if(dragGhost){dragGhost.remove();dragGhost=null}
 if(!d.moved)return;
 suppressWorkClick=true;setTimeout(()=>{suppressWorkClick=false},250);
 if(cancel)return;
 const target=document.elementFromPoint?.(e.clientX,e.clientY)?.closest?.("[data-work-drop]");
 if(!target||target.dataset.kind!==d.kind||target.disabled)return;
 work.pick={kind:d.kind,i:d.i};workPlace(d.kind,Number(target.dataset.i));
}
document.addEventListener("pointerup",e=>finishWorkDrag(e));
document.addEventListener("pointercancel",e=>finishWorkDrag(e,true));
document.addEventListener("click",e=>{if(suppressWorkClick&&e.target.closest?.("[data-work-token],[data-work-drop]")){e.preventDefault();e.stopImmediatePropagation();suppressWorkClick=false}},true);
