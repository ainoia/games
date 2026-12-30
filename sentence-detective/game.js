"use strict";
const root=document.querySelector("#app"), music=document.querySelector("#bgm");
const KEY="sentence-detective-v1";
const fresh=()=>({completed:{},checkpoints:{},journal:[],sound:true,practice:{},office:{layout:[]},side:sideFresh()});
let save;try{save={...fresh(),...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{save=fresh()}
save.completed=save.completed&&typeof save.completed==="object"&&!Array.isArray(save.completed)?save.completed:{};save.checkpoints=save.checkpoints&&typeof save.checkpoints==="object"&&!Array.isArray(save.checkpoints)?save.checkpoints:{};save.journal=Array.isArray(save.journal)?save.journal:[];
let view="map", stage=null, idx=0, picked=[], choice=null, order=[], query="", found="", feedback="", good=false, clueGuide=false, hinted=false, mistakes=0, draft="", activeModal="", audioStarted=false, audioCtx, arrivedFromMap=false, revisiting=false;
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const mark=s=>esc(s).replace(/\[\[(.*?)\]\]/g,'<strong class="target">$1</strong>');
const $=s=>document.querySelector(s);
const progress=()=>Object.keys(save.completed).length;
const stars=()=>Object.values(save.completed).reduce((a,b)=>a+(b.stars||0),0);
const rank=()=>progress()===14?"최고 문장 탐정":progress()>=10?"중심 생각 수사관":progress()>=7?"문맥 분석가":progress()>=4?"낱말 수사관":"견습 탐정";
const nextStage=()=>STAGES.find(s=>!save.completed[s.n])?.n||14;
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
function ensureMusic(){if(window.__baeumBgmEnabled&&!window.__baeumBgmEnabled())return;if(save.sound){music.volume=.25;music.play().catch(()=>{});audioStarted=true}}
function sfx(kind){if(!save.sound)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();let t=audioCtx.currentTime;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=kind==="bad"?"triangle":"sine";o.frequency.setValueAtTime(kind==="bad"?210:kind==="good"?610:420,t);o.frequency.exponentialRampToValueAtTime(kind==="bad"?140:kind==="good"?900:540,t+.12);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+.22)}catch{}}
function header(){return `<header><button class="logo" data-action="map" aria-label="마을 지도로"><span class="logo-icon">${sprite("magnifier")}</span><span><strong>사라진 문장의 비밀</strong><small>문장 마을 탐정단</small></span></button><div class="headtools"><span class="pill" aria-label="획득한 별">★ ${stars()} / 42</span><button class="tool labeled" data-action="journal">수사 기록</button><button class="tool" data-action="sound" aria-label="소리 ${save.sound?"끄기":"켜기"}" title="소리 ${save.sound?"끄기":"켜기"}">${save.sound?"♪":"♪̸"}</button></div></header>`}
function map(){let n=nextStage();return `<main class="wrap"><section class="hero art art0"><div class="hero-copy"><div class="eyebrow">초등 4학년 국어 · 뜻을 파악하며 읽어요</div><h1>사라진 문장의<br>비밀</h1><p>문장 마을에 이상한 소문이 퍼졌어요! 낱말의 뜻을 찾아내고, 단서를 모아 뒤섞인 기록을 복원하세요.</p><button class="btn" data-action="${progress()===14?"ending":"start"}" data-n="${n}">${progress()===14?"최종 수사 보고서":progress()||save.checkpoints[n]?"수사 이어가기 · "+n+"차시":"첫 수사 시작하기"}</button></div></section><div class="statsline"><span class="badge">${rank()}</span><b>복원한 사건 ${progress()}/14</b><div class="track" role="progressbar" aria-valuenow="${progress()}" aria-valuemax="14"><span style="width:${progress()/14*100}%"></span></div><span class="progresslabel">${progress()===14?"마을 복원 완료!":"다음 추천 사건 "+n+"차시"}</span></div>${practiceEntry()}<div class="section-head"><h2>마을 수사 지도</h2><p>수업에 맞는 차시를 자유롭게 선택하세요.</p></div><div class="districts">${DISTRICTS.map(d=>`<article class="district"><div class="district-art art art${d.art}"><span class="loc-tag">${d.range}</span></div><div class="district-body"><h3>${d.title}</h3><p>${d.desc}</p><div class="lessons">${d.ids.map(i=>`<button class="lesson ${save.completed[i]?"done":i===n?"current":""}" data-action="start" data-n="${i}" title="${STAGES[i-1].title}">${i}차시${save.completed[i]?"<br>★".concat(save.completed[i].stars):save.checkpoints[i]?"<br>수사 중":""}</button>`).join("")}</div></div></article>`).join("")}</div><p class="foot">진행 상황은 이 브라우저에 저장됩니다. 모든 차시는 다시 플레이할 수 있어요.</p></main>`}
function task(){return stage.tasks[idx]}
function clueCount(t){return t.clueGroups?.length||0}
function instructions(t){
  if(t.type==="order")return "아래 장면 카드를 이야기의 사건 순서대로 선택해 복원하세요.";
  if(t.type==="write")return "읽기 실천 일지를 직접 작성해 수사 기록에 남기세요.";
  const guide=t.clueInstruction||`핵심 단서 문장 ${clueCount(t)}개를 골라요.`;
  if(t.type==="dict")return guide+" 국어사전에서 기본형을 검색하고 뜻풀이를 선택하세요.";
  return guide+" 알맞은 추리 결과도 선택하세요.";
}
// Required evidence roles are distinct. Any sentence in a role is an acceptable alternative.
function evidenceComplete(t,selected){
  return selected.length===clueCount(t)&&new Set(selected).size===selected.length&&t.clueGroups.every(group=>group.some(i=>selected.includes(i)));
}
function clueField(t){
  const selectable=!!t.clueGroups,need=clueCount(t);
  const guide=selectable&&clueGuide&&!good;
  const label=selectable?`현장 기록 · 핵심 단서 ${need}개 고르기`:"읽기 자료";
  const count=selectable?`<span class="clue-count ${picked.length===need?"filled":""}">${picked.length} / ${need}개 선택</span>`:"";
  const help=selectable&&!good?`<p class="clue-help">${need===1?"다른 문장을 누르면 선택이 바뀌어요.":"선택한 문장을 다시 누르면 선택을 취소할 수 있어요."}</p>`:"";
  const prompt=guide?`<div class="clue-prompt" role="status"><strong>${picked.length<need?"여기에서 단서 문장을 눌러 주세요!":"선택한 문장을 다시 살펴보세요!"}</strong><span>${esc(feedback||t.clueInstruction)}</span></div>`:"";
  return `<section class="clue-field ${guide?"clue-attention":""}" id="clue-field" aria-labelledby="clue-label"><div class="step clue-heading" id="clue-label"><span>${label}</span>${count}</div>${help}${prompt}${passage(t)}</section>`;
}
function selectClue(i){
  const t=task(),need=clueCount(t);
  if(good||!need||i<0||i>=t.passage.length)return;
  if(picked.includes(i))picked=picked.filter(x=>x!==i);
  else if(need===1)picked=[i];
  else if(picked.length>=need){
    setFeedback(`단서는 총 ${need}개만 골라요. 선택한 문장을 다시 눌러 취소한 다음 다른 문장으로 바꿔 보세요.`,false,true);return;
  }else picked=[...picked,i];
  feedback="";if(picked.length===need)clueGuide=false;
  checkpoint();sfx("click");render();if(picked.length===need)mobileNext();
}
function passage(t){let selectable=!!t.clueGroups;return `<div class="passage">${t.passage.map((s,i)=>selectable?`<button class="sentence ${picked.includes(i)?"selected":""}" data-action="clue" data-i="${i}" aria-pressed="${picked.includes(i)}" ${good?"disabled":""}>${picked.includes(i)?"<span class='clue-icon'>◆ </span>":""}${mark(s)}</button>`:`<p class="sentence fixed">${mark(s)}</p>`).join("")}</div>`}
function choices(t){return `<div class="choices">${t.choices.map((a,i)=>`<button class="choice ${choice===i?"selected":""}" data-action="choice" data-i="${i}" aria-pressed="${choice===i}" ${good?"disabled":""}>${esc(a)}</button>`).join("")}</div>`}
function dictionary(t){return `<section class="dictionary"><h3 class="icon-label">${sprite("book","inline-sprite")} 수사 국어사전</h3><div class="searchrow"><input id="dict-input" value="${esc(query)}" placeholder="낱말의 기본형 검색" autocomplete="off" aria-label="사전 검색어" ${good?"disabled":""}><button type="button" class="btn small green" data-action="dict-search" ${good?"disabled":""}>검색</button></div><div class="note">게임 속 수사 낱말 사전 · 학습용으로 쉽게 풀이</div>${found?(dictEntries(found).length?`<div class="step">검색 결과: ${esc(found)}</div>${dictEntries(found).map((a,i)=>`<div class="entry"><button class="choice ${choice===i&&found===t.word?"selected":""}" data-action="definition" data-i="${i}" ${good?"disabled":""}>${i+1}. ${esc(a[0])}</button><small>예: ${esc(a[1])}</small></div>`).join("")}`:"<p class='note'>검색 결과가 없어요. 낱말의 기본형을 입력해 보세요.</p>"):"<p class='note'>먼저 검색창에 낱말을 입력하고 검색 버튼을 누르세요.</p>"}</section>`}
function ordering(t){return `<div class="step">복원한 장면 ${order.length}/${t.items.length}</div><div class="orderpool">${order.map((v,i)=>`<div class="orderrow"><span class="number">${i+1}</span><span>${esc(t.items[v])}</span><button data-action="unorder" data-i="${i}" ${good?"disabled":""} aria-label="카드 되돌리기">×</button></div>`).join("")||"<p class='note'>아직 놓은 카드가 없어요.</p>"}</div><div class="step">장면 카드</div><div class="orderpool">${t.items.map((x,i)=>order.includes(i)?"":`<button class="pool" data-action="order" data-i="${i}">${esc(x)}</button>`).join("")}</div>`}
function writing(t){return `<div class="step">나의 탐정 일지</div><label for="draft" style="white-space:pre-line;display:block;margin-bottom:8px">${esc(t.prompt)}</label><textarea id="draft" class="writing" placeholder="나의 글 읽기 경험을 기록하세요." ${good?"disabled":""}>${esc(draft)}</textarea><p class="note">직접 작성하는 활동입니다. 선생님 또는 친구와 서로 읽고 이야기해 보세요.</p>`}
function story(){return sideCurrent()?sideStoryFlow():STORY_FLOW[stage.n-1]}
function sceneTop(){return `<div class="scene-top"><button class="btn ghost small" data-action="${sideCurrent()?"side-open":"map"}">${sideCurrent()?"의뢰 게시판":"마을 지도"}</button><span>${sideCurrent()?"특별 수사 · "+esc(SIDE_TOPICS[sideCurrent().topic].name):stage.n+"차시 · 수사 "+(idx+1)+"/"+stage.tasks.length}</span><div class="track" role="progressbar" aria-label="진행률" aria-valuenow="${idx+(good?1:0)}" aria-valuemax="${stage.tasks.length}"><span style="width:${(idx+(good?1:0))/stage.tasks.length*100}%"></span></div></div>`}
function briefing(){
  const d=DISTRICTS[stage.d],t=task(),f=story(),[lead,mission]=f.cases[idx];
  const opening=idx===0||arrivedFromMap;
  return `<main class="wrap briefing-wrap">${sceneTop()}${phaseSteps(0)}
    <section class="brief-card" aria-labelledby="brief-title">
      <div class="brief-art art art${d.art}" role="img" aria-label="${esc(d.title)}"><span class="scene-label">${esc(d.title)}</span></div>
      <div class="brief-body">
        <div class="brief-kicker"><span class="brief-step">의뢰 확인</span><span>${esc(stage.goal)}</span></div>
        <h1 id="brief-title">${esc(stage.title)}</h1>
        <div class="dialogue"><div class="speaker">${esc(f.speaker)}</div>${opening?`<p>${esc(f.intro)}</p>`:""}<p>${esc(lead)}</p></div>
        ${opening&&[2,3].includes(stage.n)?`<section class="relation-lesson"><h2>수사 도구 · 낱말의 관계</h2>${relationReference()}</section>`:""}
        <div class="mission-card">
          <div class="mission-label">이번에 해결할 일</div>
          <h2>${esc(t.title)}</h2>
          <p>${esc(mission)}</p>
        </div>
        <div class="brief-action"><button class="btn green investigate" data-action="investigate">${revisiting?"수사로 돌아가기":good?"수사 결과 확인하기":allDiscovered()?"추리 보드 이어가기":"현장 조사 시작하기"}</button></div>
      </div>
    </section>
  </main>`;
}
function beginInvestigation(){
  if(view!=="briefing")return;
  view=good||allDiscovered()?"play":"field";revisiting=false;checkpoint();render();scrollTop();sfx("click");
}
function revisitBriefing(){
  if(view!=="play"&&view!=="field")return;
  revisiting=true;view="briefing";render();scrollTop();
}
function play(){
  const t=task(),d=DISTRICTS[stage.d],f=story(),[lead,mission,outcome]=f.cases[idx];
  return `<main class="wrap">${sceneTop()}
    <section class="mission-ribbon ${good?"mission-done":""}" aria-label="현재 수사 목표">
      <div><div class="mission-ribbon-label">${good?"수사 성공!":"현장 조사 중"} · ${esc(d.title)}</div><h2>${esc(mission)}</h2></div>
      <button class="btn ghost small" data-action="briefing">의뢰 다시 보기</button>
    </section>
    <div class="playgrid">
      <aside class="location investigation-location">
        <div class="scene-art art art${d.art}"><span class="scene-label">${esc(d.title)}</span></div>
        <div class="mission"><div class="speaker">${esc(f.speaker)}</div><p>${esc(lead)}</p></div>
      </aside>
      <section class="paper">
        <div class="subtitle">현장 기록 · ${idx+1}/${stage.tasks.length}</div><h2>${esc(t.title)}</h2><div class="instruction">${instructions(t)}</div>
        ${[2,3].includes(stage.n)?`<details class="relation-tip"><summary>다의어와 동형이의어 뜻 다시 보기</summary>${relationReference()}</details>`:""}
        ${clueField(t)}
        ${t.type==="dict"?dictionary(t):t.type==="order"?ordering(t):t.type==="write"?writing(t):`<div class="step">${esc(t.question)}</div>${choices(t)}`}
        ${good?`<div class="story-success" role="status"><strong>${t.type==="write"?"✦ 실천 일지 완성":"✦ 수사 성공! 기록 복원"}</strong><p>${esc(outcome)}</p></div>`:""}
        ${feedback?`<div class="feedback ${good?"good":""}" role="status">${good?"✓ ":""}${esc(feedback)}</div>`:""}
        <div class="actions">${good?`<button class="btn green" data-action="next">${idx===stage.tasks.length-1?"복원 결과 확인하기":"다음 의뢰 확인하기"}</button>`:`<button class="btn ghost" data-action="hint">힌트 보기</button><button class="btn green" data-action="submit">${t.type==="write"?"일지 저장":"추리 제출"}</button>`}</div>
      </section>
    </div>
  </main>`;
}
function ending(){return `<main class="wrap"><section class="hero art art0"><div class="hero-copy"><div class="eyebrow">문장 마을 복원 완료</div><h1>최고 문장 탐정!</h1><p>모든 기록을 살리고 마을의 평화를 되찾았어요. 앞으로도 읽을 때 문맥을 살피고 국어사전을 찾아보며 중심 생각을 알아내세요.</p><button class="btn" data-action="journal">최종 사건 기록 보기</button></div></section><div class="paper finish" style="margin-top:20px"><div class="medal">${sprite("key","inline-sprite")}</div><h2>문장 마을 명예 탐정증</h2><p>14개의 차시 사건을 모두 해결했습니다. 획득한 수사 별: ${stars()} / 42</p><button class="btn green" data-action="map">마을 다시 탐험하기</button></div></main>`}
function render(){root.innerHTML=header()+(view==="map"?fieldMap():view==="side"?sideBoard():view==="side-result"?sideResult():view==="office"?officeView():view==="ending"?ending():view==="briefing"?briefing():view==="practice"?practiceView():view==="field"?fieldScene():fieldBoard());if(activeModal)showModal(activeModal)}
function scrollTop(){window.scrollTo({top:0,behavior:"instant"})}
function start(n){if(!STAGES[n-1])return;stage=STAGES[n-1];const cp=save.completed[n]?null:save.checkpoints[n];idx=Math.max(0,Math.min(cp?.idx||0,stage.tasks.length-1));mistakes=cp?.mistakes||0;hinted=!!cp?.hinted;view="briefing";arrivedFromMap=true;revisiting=false;resetTask();
 if(cp&&[1,2].includes(cp.fieldVersion))restoreCaseCheckpoint(cp);
 checkpoint();render();scrollTop();ensureMusic()}
function restoreCaseCheckpoint(cp){
  const t=task(),sources=fieldSources(t);discovered=[...new Set(cp.discovered||[])].filter(i=>Number.isInteger(i)&&i>=0&&i<sources.length);
  picked=[...new Set(cp.picked||[])].filter(i=>Number.isInteger(i)&&i>=0&&i<t.passage.length).slice(0,clueCount(t));
  choice=Number.isInteger(cp.choice)?cp.choice:null;order=[...new Set(cp.order||[])].filter(i=>Number.isInteger(i)&&i>=0&&i<(t.items?.length||0));query=typeof cp.query==="string"?cp.query:"";found=typeof cp.found==="string"?cp.found:"";draft=typeof cp.draft==="string"?cp.draft:"";good=!!cp.good&&allDiscovered();feedback=good?(cp.feedback||t.explain||"일지를 저장했어요."):"";workSetFromCheckpoint(cp);
 }
function resetTask(){picked=[];choice=null;order=[];query="";found="";feedback="";good=false;clueGuide=false;draft="";discovered=[];inspecting=-1;work=emptyWork();lastInteraction=Date.now()}
function checkpoint(){if(!stage)return;const data={idx,mistakes,hinted,fieldVersion:2,work:workSnapshot(),discovered:[...discovered],picked:[...picked],choice,order:[...order],query,found,draft,good,feedback};if(sideCurrent()){sideCheckpoint(data);return}if(!save.completed[stage.n]){save.checkpoints[stage.n]=data;save.lastLesson=stage.n;persist()}}
function setFeedback(msg,ok=false,guide=false){
  feedback=msg;good=ok;clueGuide=guide&&!ok;checkpoint();sfx(ok?"good":"bad");render();
  requestAnimationFrame(()=>{
    const behavior=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";
    if(clueGuide){
      const field=$("#clue-field");if(!field)return;
      const rect=field.getBoundingClientRect(), header=$("header"), top=(header?.getBoundingClientRect().bottom||0)+12;
      if(rect.top<top||rect.bottom>window.innerHeight-12)field.scrollIntoView({block:"start",behavior});
    }else (good?$(".restored-record")||$(".feedback"):$(".feedback"))?.scrollIntoView({block:good?"start":"nearest",behavior});
  });
}
function fail(msg,guide=false){mistakes++;checkpoint();setFeedback(msg,false,guide)}
function submit(){if(good)return;let t=task();if(t.type==="write"){draft=$("#draft")?.value||draft;if(draft.trim().length<20){setFeedback("읽은 글과 중심 생각 또는 읽기 방법을 20자 이상 기록해 주세요.");return}save.journal=save.journal.filter(j=>j.n!==stage.n||j.title!==t.title);save.journal.push({n:stage.n,title:t.title,text:draft.trim()});persist();setFeedback("일지를 저장했어요. 직접 쓴 기록은 수사 수첩에서 다시 볼 수 있어요. 선생님과 내용을 함께 확인해 보세요.",true);return}
if(t.type==="order"){if(order.length!==t.items.length){setFeedback("모든 장면 카드를 순서대로 놓아 주세요.");return}if(!t.answer.every((v,i)=>order[i]===v)){fail("사건 순서가 아직 맞지 않아요. 시작과 변화, 마지막 결과를 다시 살펴보세요.");return}}
else{
  const need=clueCount(t);
  if(t.type==="dict"&&found!==t.word){setFeedback("문장에 표시된 낱말의 기본형을 검색해 보세요.");return}
  if(choice===null){setFeedback("추리 결과를 선택해 주세요.");return}
  
  if(picked.length<need){
    const remaining=need-picked.length;
    setFeedback(picked.length===0?`근거가 되는 문장 ${need}개를 골라 주세요. ${t.hint||""}`:`단서는 총 ${need}개가 필요해요. 지금 ${picked.length}개 골랐으니 ${remaining}개를 더 골라 주세요. ${t.clueInstruction}`,false,true);
    return;
  }
  if(picked.length>need){setFeedback(`단서는 ${need}개만 필요해요. 선택한 문장 중 꼭 필요한 ${need}개만 남겨 주세요.`,false,true);return}
  if(!evidenceComplete(t,picked)){
    fail(need===1?"이 증거만으로는 추리를 충분히 설명할 수 없어요. 다른 문장을 비교해 보세요.":"서로 다른 핵심 내용을 뒷받침하는 증거가 필요해요. 고른 문장들을 다시 비교해 보세요.",true);return;
  }
  if(choice!==t.answer){fail(t.question==="표시된 두 낱말은 어떤 관계인가요?"?"두 뜻 사이에 관련이 있는지 생각하며 추리 결과를 다시 연결해 보세요.":"증거가 가리키는 뜻과 추리 결과가 맞는지 다시 비교해 보세요.");return}
}

if(!sideCurrent()){save.journal=save.journal.filter(j=>j.n!==stage.n||j.title!==t.title);save.journal.push({n:stage.n,title:t.title,text:t.explain});persist()}setFeedback(t.explain,true);spark()}
function spark(){for(let i=0;i<9;i++){const s=document.createElement("span");s.className="confetti";s.textContent=i%2?"✦":"★";s.style.color=i%2?"#ecb854":"#76a86d";s.style.left=(45+Math.random()*45)+"%";s.style.top=(16+Math.random()*30)+"%";document.body.append(s);setTimeout(()=>s.remove(),1100)}}
function next(){if(!good)return;if(sideCurrent()){completeSide();return}if(idx+1<stage.tasks.length){idx++;resetTask();checkpoint();view="briefing";arrivedFromMap=false;revisiting=false;render();scrollTop();return}const rating=mistakes===0&&!hinted?3:mistakes<=2?2:1;lastGiftNew=!save.completed[stage.n];save.completed[stage.n]={stars:Math.max(rating,save.completed[stage.n]?.stars||0)};delete save.checkpoints[stage.n];if(save.lastLesson===stage.n)delete save.lastLesson;persist();activeModal="complete";render();spark()}
function showModal(which){document.querySelector(".modalbg")?.remove();let body="";if(which==="journal"){body=`<div class="modalhead"><h2>수사 기록과 탐정 배지</h2><button class="close" data-action="close">닫기</button></div><div class="statsline" style="margin:0 0 13px"><b>${rank()}</b><span>★ ${stars()} / 42</span><span>${progress()}/14차시 완료</span></div>${[["견습 탐정",0],["낱말 수사관",4],["문맥 분석가",7],["중심 생각 수사관",10],["최고 문장 탐정",14]].map(([r,n])=>`<span class="badge" style="margin:3px;opacity:${progress()>=n?1:.45}">${progress()>=n?"✓ ":""}${r}</span>`).join("")}<h3 style="margin-top:16px">사건 보고서</h3>${save.journal.length?save.journal.slice().sort((a,b)=>a.n-b.n).map(j=>`<div class="report"><h3>${j.n}차시 · ${esc(j.title)}</h3><p style="white-space:pre-wrap">${esc(j.text)}</p></div>`).join(""):"<p>수사를 완료하면 근거와 배운 내용을 기록합니다.</p>"}<div class="actions"><button class="btn ghost small" data-action="download">기록 내보내기</button><button class="btn ghost small" data-action="reset">진행 초기화</button></div>`}else if(which==="complete"){let s=save.completed[stage.n].stars;body=`<div class="win"><div class="medal">${"★".repeat(s)}${"☆".repeat(3-s)}</div><span class="badge">${stage.n}차시 기록 복원 완료</span><h2 style="margin-top:10px">사건 해결!</h2><p class="stage-reward">${esc(story().reward)}</p><p>별 ${s}개 획득 · 전체 ${progress()}/14차시 완료</p>${giftReward(stage.n)}<div class="actions" style="justify-content:center"><button class="btn ghost" data-action="map">마을 돌아가기</button><button class="btn ghost" data-action="practice">연습 놀이터</button><button class="btn ghost" data-action="side-open">무작위 의뢰</button><button class="btn green" data-action="${progress()===14?"ending":"start"}" data-n="${stage.n<14?stage.n+1:nextStage()}">${progress()===14?"최종 엔딩 보기":"다음 의뢰 확인하기"}</button></div></div>`}else if(which==="side-cancel"){body=sideCancelBody()}else if(which==="side-log"){body=sideLogBody()}else if(which==="reset"){body='<div class="modalhead"><h2>진행 상황 초기화</h2><button class="close" data-action="close">취소</button></div><p>모든 별, 완료 기록, 실천 일지, 연습 도장, 특별 수사 기록과 사무실 장식이 삭제됩니다. 다시 되돌릴 수 없어요.</p><div class="actions"><button class="btn ghost" data-action="journal">취소</button><button class="btn" data-action="confirm-reset">모두 초기화</button></div>'}let div=document.createElement("div");div.className="modalbg";div.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${body}</div>`;document.body.append(div)}
document.addEventListener("input",e=>{
 if(e.target.id==="dict-input"){query=e.target.value;checkpoint()}
 if(e.target.id==="draft"){draft=e.target.value;checkpoint()}
 if(e.target.dataset?.workNote!=null&&view==="play"&&!good){work.notes[Number(e.target.dataset.workNote)]=e.target.value;checkpoint();const b=$("#work-submit");if(b){b.disabled=!workReady();b.classList.toggle("field-primary",workReady())}updateNavigationAid()}
});
document.addEventListener("submit",e=>{if(e.target.id==="dict-form"){e.preventDefault();searchDictionary()}});
document.addEventListener("keydown",e=>{if(e.target.id==="dict-input"&&e.key==="Enter"&&!e.isComposing&&e.keyCode!==229){e.preventDefault();searchDictionary()}});

document.addEventListener("click",e=>{let b=e.target.closest("[data-action]");if(!b)return;let a=b.dataset.action,i=Number(b.dataset.i),n=Number(b.dataset.n);if(a!=="sound")ensureMusic();
switch(a){case"guide-jump":jumpToNext();break;case"work-cancel":work.pick=null;render();break;case"side-open":openSide();break;case"side-filter":sideFilter(i);break;case"side-refresh":sideRefresh();break;case"side-accept":acceptSide(i);break;case"side-resume":resumeSide();break;case"side-confirm-cancel":sideCancelConfirm();break;case"side-cancel":sideCancel();break;case"side-log":sideLog();break;case"office":openOffice(n);break;case"office-pick":officePick(n);break;case"office-place":officePlace(i);break;case"office-remove":officeRemove(i);break;case"office-cancel":officePickId=null;render();break;case"work-focus-archive":focusGameTarget(".board-archive");break;case"work-pick":workPick(b.dataset.kind,i);break;case"work-place":workPlace(b.dataset.kind,i);break;case"work-sort":workSort(i);break;case"work-submit":workCommit();break;case"dict-search":searchDictionary();break;case"visit-district":visitDistrict(i);break;case"close-district":districtOpen=-1;render();break;case"inspect":fieldInspect(i);break;case"collect":fieldCollect();break;case"board":if(allDiscovered()){view="play";checkpoint();render();scrollTop();sfx("click")}break;case"field":view="field";render();scrollTop();break;case"practice":openPractice();break;case"practice-start":startPractice(b.dataset.mode);break;case"practice-answer":practiceAnswer(i);break;case"practice-next":practiceNext();break;case"practice-flip":flipCard(i);break;case"practice-close-pair":closePair();break;case"map":checkpoint();activeModal="";document.querySelector(".modalbg")?.remove();view="map";render();scrollTop();break;case"start":activeModal="";document.querySelector(".modalbg")?.remove();start(n);break;case"ending":activeModal="";document.querySelector(".modalbg")?.remove();view="ending";render();scrollTop();break;case"investigate":beginInvestigation();break;case"briefing":revisitBriefing();break;case"clue":selectClue(i);break;case"choice":if(!good){choice=i;feedback="";checkpoint();sfx("click");render()}break;case"definition":if(found!==task().word){setFeedback("수사 중인 낱말의 기본형을 먼저 검색하세요.");break}choice=i;feedback="";checkpoint();sfx("click");render();break;case"order":if(!order.includes(i)){order.push(i);feedback="";checkpoint();sfx("click");render()}break;case"unorder":order.splice(i,1);feedback="";checkpoint();render();break;case"hint":hinted=true;checkpoint();feedback=task().hint||task().example;render();focusGameTarget(".feedback",true);break;case"submit":submit();break;case"next":next();break;case"journal":activeModal="journal";showModal(activeModal);break;case"reset":activeModal="reset";showModal(activeModal);break;case"confirm-reset":save=fresh();persist();activeModal="";document.querySelector(".modalbg")?.remove();view="map";stage=null;districtOpen=-1;officePickId=null;render();scrollTop();break;case"close":activeModal="";document.querySelector(".modalbg")?.remove();break;case"sound":save.sound=!save.sound;persist();if(save.sound)ensureMusic();else music.pause();render();break;case"fullscreen":if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{});break;case"download":{const blob=new Blob(["문장 마을 탐정단 수사 보고서\n"+rank()+" | "+progress()+"/14차시 | 별 "+stars()+"개\n\n"+save.journal.map(j=>j.n+"차시 · "+j.title+"\n"+j.text).join("\n\n")],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="문장_탐정_수사_기록.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),500);break}}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&activeModal){activeModal="";document.querySelector(".modalbg")?.remove()}});
render();

window.__baeumPlayOwnMusic=ensureMusic;

