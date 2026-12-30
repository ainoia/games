"use strict";
// Restoration follows unique solved case IDs; completed lessons from older saves also count.
const GIFTS=[
 ["magnifier","단장의 돋보기","앞뒤 문장을 살펴 낱말의 뜻을 알아내요."],
 ["pear","시장 배","같은 낱말도 쓰인 문맥에 따라 뜻이 달라요."],
 ["chestnut","밤의 표본","뜻 사이의 관련성으로 다의어와 동형이의어를 구별해요."],
 ["book","꼬마 국어사전","낱말의 기본형을 찾아 검색해요."],
 ["watch","사서의 시계","여러 뜻풀이 중 문맥에 맞는 뜻을 선택해요."],
 ["document","뜻풀이 기록철","찾은 뜻풀이를 실제 문장과 비교해요."],
 ["parcel","우체국 소포","가리키는 말이 무엇을 뜻하는지 앞뒤 문장에서 찾아요."],
 ["park","정원 모형","이야기 속 중요 사건을 순서대로 정리해요."],
 ["cherry","정원의 벚나무","인물의 행동과 결과를 종합해 중심 생각을 찾아요."],
 ["pin","의견 게시판","주장과 그 까닭을 구분해요."],
 ["full","물 절약 기념컵","주장과 근거를 연결해 글의 중심 생각을 알아내요."],
 ["gear","기록 장치 톱니","문맥과 가리키는 말을 함께 살펴요."],
 ["machine","기록탑 장치","이야기와 주장하는 글의 중심 생각을 찾아요."],
 ["envelope","주민 감사 편지","배운 읽기 방법을 생활 속 글에 적용해요."]
];
const DISTRICT_RESTORATION=[
 ["magnifier","단장이 새 수사 기록을 기다려요.","수사 수첩이 다시 제자리를 찾았어요."],
 ["pear","주민들의 주문과 신고가 뒤섞였어요.","거래와 주문이 다시 정확해졌어요."],
 ["book","사전의 뜻풀이 기록이 흐려졌어요.","사전의 뜻풀이가 다시 살아났어요."],
 ["envelope","주인을 모르던 소포가 쌓여 있어요.","편지와 소포가 알맞은 곳에 도착했어요."],
 ["cherry","정원 이야기와 주민 의견이 뒤섞였어요.","이야기와 주민 의견이 다시 전해져요."],
 ["machine","기록 장치가 멈춰 있어요.","마을의 기록 장치가 다시 움직여요."]
];
const totalCases=()=>STAGES.reduce((n,s)=>n+s.tasks.length,0);
function solvedCases(ids=STAGES.map(s=>s.n)){
 let solved=0,total=0;
 for(const n of ids){const s=STAGES[n-1];if(!s)continue;total+=s.tasks.length;
  if(save.completed[n]){solved+=s.tasks.length;continue}
  solved+=s.tasks.filter(t=>save.journal.some(j=>Number(j.n)===n&&j.title===t.title)).length;
 }
 return {solved,total};
}
function restorationMeter(solved,total,cls=""){
 return '<div class="restore-meter '+cls+'" role="progressbar" aria-label="복원한 기록" aria-valuenow="'+solved+'" aria-valuemin="0" aria-valuemax="'+total+'"><span style="width:'+(total?solved/total*100:0)+'%"></span></div>';
}
function districtCard(d,j,n,all){
 const a=solvedCases(d.ids), ratio=a.solved/a.total,complete=a.solved===a.total, active=d.ids.includes(n)&&!all, [icon,before,after]=DISTRICT_RESTORATION[j];
 return '<button class="map-location '+(districtOpen===j?"is-open ":"")+(complete?"restored ":"")+(active?"recommended":"")+'" data-action="visit-district" data-i="'+j+'" aria-expanded="'+(districtOpen===j)+'"><div class="map-location-art art art'+d.art+'"><span class="restoration-wash" style="opacity:'+(1-ratio)*.68+'"></span><span class="map-location-count">'+(complete?"✓ 복원 완료":a.solved?"복원 중":"복원 전")+'</span>'+(complete?'<span class="restored-seal">'+sprite(icon)+'</span>':"")+'</div><div class="map-location-name"><strong>'+esc(d.title)+'</strong><span>'+esc(d.range)+'</span><span class="map-visit">'+(districtOpen===j?"사건 목록 열림":"방문하기 ›")+'</span><div class="district-restore"><div><b>기록 '+a.solved+'/'+a.total+'</b><span>'+Math.round(ratio*100)+'%</span></div>'+restorationMeter(a.solved,a.total)+'<small>'+esc(complete?after:a.solved?"새로운 기록이 돌아오고 있어요.":before)+'</small></div></div></button>';
}
function growthSummary(){
 const a=solvedCases(),districts=DISTRICTS.filter(d=>{const p=solvedCases(d.ids);return p.solved===p.total}).length;
 return '<section class="restoration-summary"><div>'+sprite("book","summary-icon")+'<div><h2>마을 복원 현황</h2><p><b>'+a.solved+' / '+a.total+'</b> 기록 · '+districts+' / 6 장소</p>'+restorationMeter(a.solved,a.total)+'</div></div><button type="button" class="office-entry" data-action="office">'+sprite("magnifier","summary-icon")+'<span><strong>내 탐정 사무실</strong><small>기념품 '+progress()+'/14 · 전시하기 ›</small></span></button></section>';
}
let officePickId=null,lastGiftNew=false;
function shelfCapacity(){return progress()>=14?12:progress()>=8?9:progress()>=4?6:3}
function officeLayout(){
 const old=Array.isArray(save.office?.layout)?save.office.layout:[],seen=new Set();
 const layout=Array.from({length:12},(_,i)=>{let id=old[i];if(i>=shelfCapacity()||!Number.isInteger(id)||id<1||id>14||!save.completed[id]||seen.has(id))return null;seen.add(id);return id});
 save.office={layout};return layout;
}
function openOffice(n=0){
 checkpoint();activeModal="";document.querySelector(".modalbg")?.remove();officePickId=save.completed[n]?n:null;officeLayout();persist();view="office";render();scrollTop();
}
function officePick(n){if(!save.completed[n]||!GIFTS[n-1])return;officePickId=officePickId===n?null:n;sfx("click");render();if(officePickId&&innerWidth<=700)focusGameTarget(".office-instruction",true)}
function officePlace(i){
 const layout=officeLayout();if(!Number.isInteger(i)||i<0||i>=shelfCapacity())return;
 if(!officePickId){if(layout[i])officePick(layout[i]);return}
 if(!save.completed[officePickId]){officePickId=null;render();return}
 const from=layout.indexOf(officePickId);if(from===i){officePickId=null;render();return}
 const previous=layout[i];if(from>=0)layout[from]=previous;
 layout[i]=officePickId;officePickId=null;save.office={layout};persist();sfx("good");render();
}
function officeRemove(i){
 const layout=officeLayout();if(!Number.isInteger(i)||i<0||i>=shelfCapacity()||!layout[i])return;
 if(officePickId===layout[i])officePickId=null;layout[i]=null;save.office={layout};persist();sfx("click");render();
}
function officeView(){
 const layout=officeLayout(),cap=shelfCapacity(),selected=GIFTS[officePickId-1],next=progress()<4?4:progress()<8?8:progress()<14?14:null;
 const selectedOnShelf=officePickId&&layout.includes(officePickId);
 return '<main class="wrap office-wrap"><section class="office-hero art art1"><div><button class="btn ghost small" data-action="map">‹ 마을 지도</button><span class="eyebrow">문장 마을 탐정단</span><h1>내 탐정 사무실</h1><p>주민들이 준 기념품으로 나만의 사무실을 꾸며요.</p><span class="badge">'+rank()+' · 기념품 '+progress()+'/14</span></div></section>'+
 '<div class="office-grid"><section class="office-shelf-panel"><div class="office-heading"><div><h2>기념품 전시 선반</h2><p>'+layout.filter(Boolean).length+' / '+cap+'칸 전시'+(next?' · '+next+'차시 완료 시 선반 확장':' · 모든 선반 개방')+'</p></div>'+sprite("key","summary-icon")+'</div>'+
 '<div class="office-instruction" role="status">'+(selected?'‘'+esc(selected[1])+'’ 선택 중 · 놓을 선반을 누르세요.':'아래 기념품을 고르고 선반의 자리를 누르세요.')+(selected?'<button class="btn ghost small" data-action="office-cancel">선택 취소</button>':'')+'</div>'+
 '<div class="display-cabinet">'+Array.from({length:4},(_,row)=>'<div class="cabinet-row">'+Array.from({length:3},(_,col)=>{
  const i=row*3+col,n=layout[i],g=GIFTS[n-1],locked=i>=cap;
  return '<div class="cabinet-cell '+(locked?'locked ':'')+(officePickId&&!locked?'place-ready':'')+'"><button type="button" class="shelf-position '+(n&&officePickId===n?'selected':'')+'" data-action="office-place" data-i="'+i+'" '+(locked?'disabled':'')+' aria-label="'+(locked?'잠긴 선반':n?esc(g[1])+' 전시 중':(i+1)+'번 빈 선반')+'">'+(locked?sprite("key")+'<span>잠김</span>':n?sprite(g[0])+'<strong>'+esc(g[1])+'</strong>':'<span class="shelf-plus">＋</span><span>빈 자리</span>')+'</button>'+(n?'<button type="button" class="shelf-remove" data-action="office-remove" data-i="'+i+'" aria-label="'+esc(g[1])+' 선반에서 빼기">×</button>':'')+'</div>';
 }).join("")+'</div>').join("")+'</div><p class="office-shelf-note">기념품을 다른 칸으로 옮길 수 있어요. <strong>×</strong>를 누르면 보관함으로 돌아가요.</p></section>'+
 '<section class="gift-panel"><div class="office-heading"><div><h2>주민의 기념품</h2><p>차시의 수사를 끝내면 선물 하나가 도착해요.</p></div><span class="badge">'+progress()+' / 14</span></div>'+
 (selected?'<div class="gift-description">'+sprite(selected[0])+'<div><b>'+esc(selected[1])+'</b><p>'+esc(selected[2])+'</p>'+(selectedOnShelf?'<small>선반에 전시 중</small>':'')+'</div></div>':'')+
 '<div class="gift-grid">'+GIFTS.map((g,i)=>{const n=i+1,owned=!!save.completed[n];return '<button class="gift-card '+(!owned?'unowned ':'')+(officePickId===n?'selected':'')+'" type="button" '+(owned?'data-action="office-pick" data-n="'+n+'" aria-pressed="'+(officePickId===n)+'"':'disabled')+'>'+sprite(g[0])+'<strong>'+esc(g[1])+'</strong><small>'+n+'차시 · '+(owned?(layout.includes(n)?'전시 중':'보관함'):'미획득')+'</small></button>'}).join("")+'</div></section></div></main>';
}
function giftReward(n){const g=GIFTS[n-1];return '<div class="gift-reward">'+sprite(g[0])+'<div><small>'+(lastGiftNew?'주민이 보내 준 새 기념품':'이미 받은 기념품')+'</small><h3>'+esc(g[1])+'</h3><p>'+esc(g[2])+'</p></div></div><button class="btn green full" data-action="office" data-n="'+n+'">사무실에 전시하기 ›</button>'}
