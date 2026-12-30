"use strict";
// Guidance describes the next manipulation, never which answer is correct.
const dictEntries=word=>Object.prototype.hasOwnProperty.call(DICT,word)&&Array.isArray(DICT[word])?DICT[word]:[];
function resumeLesson(){
  const last=Number(save.lastLesson);
  if(STAGES[last-1]&&!save.completed[last]&&save.checkpoints[last])return last;
  const other=STAGES.find(s=>!save.completed[s.n]&&save.checkpoints[s.n]);return other?.n||nextStage();
}
function lessonStartLabel(n,all){
  if(all)return "최종 수사 보고서";
  if(save.checkpoints[n]&&!save.completed[n])return "수사 이어가기 · "+n+"차시";
  return progress()?"추천 수사 시작 · "+n+"차시":"첫 수사 시작하기";
}
function nextManipulation(){
  if(view==="field"){
    if(allDiscovered())return {text:"모든 기록을 수집했어요. 추리 보드를 펼쳐요.",target:'[data-action="board"]',label:"추리 보드 위치"};
    if(inspecting>=0&&!discovered.includes(inspecting))return {text:"기록을 읽은 다음 수첩에 담아요.",target:'[data-action="collect"]',label:"수첩에 담기 위치"};
    return {text:"아직 조사하지 않은 장소를 눌러 기록을 찾아요.",target:".hotspot-layer",label:"조사 장소 보기"};
  }
  if(view!=="play")return null;
  const c=cfg(),t=task(),need=clueCount(t);
  if(good)return {text:"기록을 복원했어요. 수사 결과를 확인하세요.",target:'[data-action="next"]',label:"다음 버튼 보기"};
  if(work.pick)return {text:"선택한 카드를 놓을 알맞은 칸을 눌러요.",target:".work-slot.target-ready",label:"배치할 칸 보기"};
  if(c.roles&&!c.roles.every((_,i)=>Number.isInteger(work.roles[i])))return {text:"수집한 기록에서 필요한 문장을 골라 각 역할의 칸에 놓아요.",target:".board-archive",label:"수집한 기록 보기"};
  if(need&&picked.length!==need)return {text:"추리에 필요한 증거 문장 "+need+"개를 골라요. ("+picked.length+"/"+need+")",target:".board-archive",label:"증거 고르기"};
  if(c.kind==="dict"&&found!==t.word)return {text:"표시된 낱말의 기본형을 사전에서 검색해요.",target:".dictionary-work",label:"사전으로 이동"};
  if(c.kind==="journal"&&!workReady())return {text:"세 칸에 내가 읽은 글과 실천할 방법을 적어요.",target:".journal-pages",label:"일지 작성 위치"};
  if(workReady())return {text:"카드를 모두 놓았어요. 복원 결과를 확인해요.",target:"#work-submit",label:"확인 버튼 보기"};
  if(c.kind==="relation")return {text:"두 낱말의 뜻을 비교하고 알맞은 분류함에 넣어요.",target:".relation-folders",label:"분류함 보기"};
  return {text:"알맞은 카드를 골라 복원할 칸에 놓아요.",target:".work-pool",label:"카드 모음 보기"};
}
function navigationAid(){
 const a=nextManipulation();if(!a)return "";
 return '<section class="navigation-aid" role="status"><span class="navigation-mark" aria-hidden="true">'+sprite("magnifier")+'</span><div><strong>지금 할 일</strong><p>'+esc(a.text)+'</p></div><button class="btn ghost small" type="button" data-action="guide-jump">'+esc(a.label)+' ›</button></section>';
}
function updateNavigationAid(){
 const old=document.querySelector(".navigation-aid");if(old)old.outerHTML=navigationAid();
}
// Use the actual sticky-header height instead of a fixed scroll margin.
function focusGameTarget(selector,onlyIfNeeded=false){
 requestAnimationFrame(()=>{
  const el=document.querySelector(selector);if(!el)return;
  const rect=el.getBoundingClientRect(),head=document.querySelector("#app>header"),headerBottom=Math.max(0,head?.getBoundingClientRect().bottom||0),top=headerBottom+12;
  if(onlyIfNeeded&&rect.top>=top&&rect.top+Math.min(rect.height,100)<=innerHeight-12)return;
  const behavior=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";
  window.scrollTo({top:Math.max(0,window.scrollY+rect.top-top),behavior});
 });
}
function jumpToNext(){const a=nextManipulation();if(a)focusGameTarget(a.target)}
function mobileNext(onlyIfNeeded=true){if(innerWidth<=900){const a=nextManipulation();if(a)focusGameTarget(a.target,onlyIfNeeded)}}
