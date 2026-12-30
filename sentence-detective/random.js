"use strict";
// Side investigations don't count toward the required 14 lessons or their stars.
const sideFresh=()=>({solved:{},offers:[],filter:-1,active:null,last:null});
function sideState(){
 if(!save.side||typeof save.side!=="object")save.side=sideFresh();
 const s=save.side;
 if(!s.solved||typeof s.solved!=="object"||Array.isArray(s.solved))s.solved={};
 if(!Array.isArray(s.offers))s.offers=[];
 s.offers=[...new Set(s.offers)].filter(id=>Number.isInteger(id)&&SIDE_CASES[id]);
 if(!Number.isInteger(s.filter)||s.filter< -1||s.filter>=SIDE_TOPICS.length)s.filter=-1;
 if(s.active&&!SIDE_CASES[s.active.id])s.active=null;
 if(s.last&&!SIDE_CASES[s.last.id])s.last=null;
 return s;
}
const sideCurrent=()=>stage?.sideId!=null?SIDE_CASES[stage.sideId]:null;
const sideUnique=()=>SIDE_CASES.filter(c=>sideState().solved[c.id]?.count>0).length;
const sideTotal=()=>SIDE_CASES.reduce((sum,c)=>sum+(Number(sideState().solved[c.id]?.count)||0),0);
const sideTopicCount=topic=>SIDE_CASES.filter(c=>c.topic===topic&&sideState().solved[c.id]?.count>0).length;
const sideTopicTotal=topic=>SIDE_CASES.filter(c=>c.topic===topic).length;
const sideRank=()=>sideUnique()>=30?"특별 수사대장":sideUnique()>=20?"수석 수사관":sideUnique()>=10?"전문 수사관":"마을 지원 탐정";
function sideShuffle(arr){
 const copy=[...arr];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy;
}
function sideDraw(filter=sideState().filter,avoid=[]){
 const s=sideState(),pool=SIDE_CASES.filter(c=>filter===-1||c.topic===filter);
 const fresh=sideShuffle(pool.filter(c=>!s.solved[c.id]?.count)),played=sideShuffle(pool.filter(c=>s.solved[c.id]?.count));
 const prioritize=arr=>[...arr.filter(c=>!avoid.includes(c.id)),...arr.filter(c=>avoid.includes(c.id))];
 let picks=[];
 for(const group of [prioritize(fresh),prioritize(played)]){
   if(filter===-1)for(const c of group)if(picks.length<3&&!picks.some(p=>p.topic===c.topic))picks.push(c);
   for(const c of group)if(picks.length<3&&!picks.includes(c))picks.push(c);
 }
 s.filter=filter;s.offers=picks.map(c=>c.id);persist();
}
function sideEntry(){
 const s=sideState();
 return '<section class="side-entry">'+sprite("envelope","side-entry-icon")+'<div><h2>무작위 사건 수사소</h2><p>주민들의 새로운 의뢰를 받아 마을을 도와요. <b>'+sideUnique()+'/'+SIDE_CASES.length+'종 해결</b></p></div><button class="btn green" data-action="side-open">'+(s.active?"수사 이어가기":"의뢰 살펴보기")+' ›</button></section>';
}
function openSide(){
 checkpoint();activeModal="";document.querySelector(".modalbg")?.remove();stage=null;
 const s=sideState();if(!s.offers.length)sideDraw(s.filter);
 view="side";render();scrollTop();
}
function sideFilter(i){
 if(!Number.isInteger(i)||i< -1||i>=SIDE_TOPICS.length)return;
 const s=sideState();if(s.active)return;sideDraw(i,s.offers);render();
}
function sideRefresh(){const s=sideState();if(s.active)return;sideDraw(s.filter,s.offers);render();sfx("click")}
function sideBoard(){
 const s=sideState(),a=s.active?SIDE_CASES[s.active.id]:null,unique=sideUnique(),total=sideTotal(),all=SIDE_CASES.length;
 return '<main class="wrap side-wrap"><section class="side-hero art art1"><div><button class="btn ghost small" data-action="map">‹ 마을 지도</button><span class="eyebrow">별도 자유 수사 · 본 수업 진행에 영향 없음</span><h1>무작위 사건 수사소</h1><p>마을 주민들이 새로운 도움을 기다려요.<br>의뢰를 맡아 현장의 기록을 조사해 보세요.</p><span class="badge">'+sideRank()+'</span></div></section>'+
 '<div class="side-stat"><div>'+sprite("book")+'<div><strong>'+unique+' / '+all+'</strong><span>서로 다른 사건 해결</span>'+restorationMeter(unique,all)+'</div></div><div>'+sprite("pin")+'<div><strong>'+total+'건</strong><span>누적 수사 완료</span></div></div></div>'+
 '<div class="side-board-title"><div><h2>주민의 의뢰 게시판</h2><p>현재 맡을 의뢰를 선택해요. 시간 제한은 없어요.</p></div>'+(a?'':'<button class="btn ghost small" data-action="side-refresh">다른 의뢰 보기 ↻</button>')+'</div>'+
 (a?'<section class="side-active"><div>'+sprite(SIDE_TOPICS[a.topic].icon)+'<div><span class="badge">수사 중 · '+esc(SIDE_TOPICS[a.topic].name)+'</span><h3>'+esc(a.title)+'</h3><p>수사 기록은 저장되어 있어요.</p></div></div><div class="actions"><button class="btn ghost small" data-action="side-confirm-cancel">의뢰 내려놓기</button><button class="btn green field-primary" data-action="side-resume">이어서 수사하기 ›</button></div></section>':
 '<nav class="side-filters" aria-label="수사 영역">'+[-1,0,1,2,3,4].map(i=>'<button class="side-filter '+(s.filter===i?'selected':'')+'" data-action="side-filter" data-i="'+i+'" aria-pressed="'+(s.filter===i)+'">'+(i===-1?'모든 의뢰':SIDE_TOPICS[i].name)+'</button>').join("")+'</nav>'+
 '<section class="side-offers">'+s.offers.map(id=>{const c=SIDE_CASES[id],tp=SIDE_TOPICS[c.topic],done=!!s.solved[id]?.count;return '<article class="side-ticket"><div class="side-ticket-art art art'+DISTRICTS[tp.d].art+'"><span class="side-ticket-state">'+(done?'다시 도전':'새 의뢰')+'</span></div><div class="side-ticket-body"><div class="side-ticket-topic">'+sprite(tp.icon)+'<span>'+esc(tp.name)+' · '+esc(DISTRICTS[tp.d].title)+'</span></div><h3>'+esc(c.title)+'</h3><p>'+esc(c.teaser)+'</p><button type="button" class="btn green full" data-action="side-accept" data-i="'+id+'">의뢰 받기 ›</button></div></article>'}).join("")+'</section>')+
 '<section class="side-records"><div class="side-board-title"><div><h2>전문 수사 도장</h2><p>각 읽기 영역의 서로 다른 사건을 모두 해결하면 도장을 받아요.</p></div><span class="badge">'+SIDE_TOPICS.filter((_,i)=>sideTopicCount(i)===sideTopicTotal(i)).length+'/5개</span></div><div class="side-mastery">'+SIDE_TOPICS.map((t,i)=>{let n=sideTopicCount(i),max=sideTopicTotal(i);return '<div class="side-mastery-card '+(n===max?'earned':'')+'">'+sprite(t.icon)+'<strong>'+esc(t.name)+'</strong>'+restorationMeter(n,max)+'<span>'+n+'/'+max+'건'+(n===max?" · 획득":"")+'</span></div>'}).join("")+'</div><div class="actions"><button class="btn ghost" data-action="side-log">수사 기록 보기</button><button class="btn ghost" data-action="practice">연습 놀이터</button></div></section><p class="foot">이곳의 의뢰와 도장은 14차시 수업 기록, 별, 주민 기념품과 별도로 저장돼요.</p></main>';
}
function acceptSide(id){
 const s=sideState();if(s.active||!s.offers.includes(id)||!SIDE_CASES[id])return;
 s.active={id,cp:null};persist();resumeSide();
}
function resumeSide(){
 const s=sideState(),c=SIDE_CASES[s.active?.id];if(!c)return;
 activeModal="";document.querySelector(".modalbg")?.remove();
 stage={n:0,sideId:c.id,d:SIDE_TOPICS[c.topic].d,title:c.title,goal:SIDE_TOPICS[c.topic].name,tasks:[c.t]};
 idx=0;const cp=s.active.cp;mistakes=cp?.mistakes||0;hinted=!!cp?.hinted;view="briefing";arrivedFromMap=true;revisiting=false;resetTask();
 if(cp&&[1,2].includes(cp.fieldVersion))restoreCaseCheckpoint(cp);
 checkpoint();render();scrollTop();ensureMusic();
}
function sideCheckpoint(data){
 const s=sideState();if(s.active&&s.active.id===stage?.sideId){s.active.cp=data;persist()}
}
function sideStoryFlow(){
 const c=sideCurrent();
 return {speaker:c.speaker,intro:"탐정님, 주민의 새 의뢰를 맡아 줘서 고마워요. 현장에서 기록을 찾아 무엇을 복원해야 할지 알아봐 주세요.",cases:[[c.teaser,c.t.question,"주민의 기록을 정확히 복원했어요. "+c.t.explain]]};
}
function completeSide(){
 const c=sideCurrent(),s=sideState();if(!c||!good||s.active?.id!==c.id)return;
 const prev=s.solved[c.id],before=sideTopicCount(c.topic),rating=mistakes===0&&!hinted?3:mistakes<=2?2:1;
 s.solved[c.id]={count:(prev?.count||0)+1,stars:Math.max(rating,prev?.stars||0)};
 s.last={id:c.id,rating,newCase:!prev?.count,newStamp:before<sideTopicTotal(c.topic)&&sideTopicCount(c.topic)===sideTopicTotal(c.topic)};
 s.active=null;sideDraw(s.filter,[c.id]);persist();
 stage=null;view="side-result";activeModal="";render();scrollTop();spark();
}
function sideResult(){
 const s=sideState(),last=s.last,c=SIDE_CASES[last?.id];if(!c)return sideBoard();
 const tp=SIDE_TOPICS[c.topic];
 return '<main class="wrap side-wrap"><section class="side-result paper"><button class="btn ghost small" data-action="side-open">‹ 의뢰 게시판</button><div class="side-result-mark">'+sprite(tp.icon)+'</div><div class="medal">'+"★".repeat(last.rating)+"☆".repeat(3-last.rating)+'</div><span class="badge">'+(last.newCase?'새로운 사건 해결':'다시 수사 성공')+'</span><h1>'+esc(c.title)+' 해결!</h1><p>주민에게 복원한 기록을 전달했어요.</p><div class="side-explanation"><h2>탐정의 수사 보고서</h2><p>'+esc(c.t.explain)+'</p></div>'+(last.newStamp?'<div class="side-unlock">✓ '+esc(tp.name)+' 전문 수사 도장 획득!</div>':'')+'<p>서로 다른 의뢰 '+sideUnique()+'/'+SIDE_CASES.length+'종 해결 · 누적 '+sideTotal()+'건</p><div class="actions"><button class="btn ghost" data-action="map">마을 지도</button><button class="btn green field-primary" data-action="side-open">새 의뢰 살펴보기 ›</button></div></section></main>';
}
function sideCancelConfirm(){activeModal="side-cancel";showModal(activeModal)}
function sideCancel(){
 const s=sideState();if(s.active){const id=s.active.id;s.active=null;sideDraw(s.filter,[id]);persist()}stage=null;activeModal="";document.querySelector(".modalbg")?.remove();view="side";render();
}
function sideCancelBody(){return '<div class="modalhead"><h2>이 의뢰를 내려놓을까요?</h2><button class="close" data-action="close">취소</button></div><p>현재 의뢰에서 모은 기록과 카드 배치만 사라져요. 이미 해결한 의뢰와 수업 진행 상황은 그대로 남아요.</p><div class="actions"><button class="btn ghost" data-action="close">계속하기</button><button class="btn" data-action="side-cancel">의뢰 내려놓기</button></div>'}
function sideLog(){activeModal="side-log";showModal(activeModal)}
function sideLogBody(){
 const s=sideState(),cases=SIDE_CASES.filter(c=>s.solved[c.id]?.count);
 return '<div class="modalhead"><h2>특별 수사 기록</h2><button class="close" data-action="close">닫기</button></div><p>서로 다른 의뢰 '+sideUnique()+'종 · 누적 '+sideTotal()+'건</p>'+(cases.length?cases.map(c=>'<div class="report"><h3>'+esc(c.title)+' · '+esc(SIDE_TOPICS[c.topic].name)+'</h3><p>★ '+s.solved[c.id].stars+' · '+s.solved[c.id].count+'회 해결</p><p>'+esc(c.t.explain)+'</p></div>').join(""):'<p>수사를 완료하면 이곳에 기록을 남겨요.</p>');
}
