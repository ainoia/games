"use strict";
// Field investigation and evidence-board layer; original case data remains authoritative.
const FIELD_SOURCES = [
 [["수리점 증언","과일 가게 증언"],["탐정 수첩","마을 관찰 기록"]],
 [["주문 접수 기록","가게의 목격 기록"],["나루터 기록","강가의 목격 기록"],["루미의 이야기","창밖 관찰 기록"],["민수의 기록","공방 관찰 기록"],["친구의 기록","마구간 기록"]],
 [["공방 방문 기록","작업 기록"],["운동장 소식","냇가 소식"],["할머니의 기록","저녁 관찰 기록"],["발견 기록 앞부분","발견 기록 뒷부분"],["생활 기록 앞부분","생활 기록 뒷부분"]],
 [["도서관 방문 기록","주변 관찰 기록"],["마구간 기록 앞부분","마구간 기록 뒷부분"]],
 [["편지를 쓰기 전","편지 작성 기록"],["출발 준비 기록","장비 사용 기록"],["지호의 상태 기록","병원 기록"]],
 [["회의 시작 기록","회의 결정 기록"],["감자 관찰 기록","며칠 뒤 기록"],["수리 시작 기록","수리 종료 기록"]],
 [["소포 배달 기록","소포 확인 기록"],["약속 기록 앞부분","약속 기록 뒷부분"],["안내문 앞부분","안내문 뒷부분"]],
 [["정원의 첫 기록","변화 기록","마지막 기록"],["정원의 상황 기록","정원의 변화 기록"]],
 [["정원 이야기 앞부분","정원 이야기 뒷부분"],["누리의 첫 기록","누리의 연습 기록"]],
 [["축제 의견서 앞부분","축제 의견서 뒷부분"],["독서 의견서 앞부분","독서 의견서 뒷부분"]],
 [["회의록 앞부분","회의록 뒷부분"],["안전 의견서 앞부분","안전 의견서 뒷부분"]],
 [["수리 설명서 앞부분","수리 설명서 뒷부분"],["탑 내부 기록","장치 기록"],["이동 준비 기록","장치 이동 기록"]],
 [["지도 이야기 앞부분","지도 이야기 뒷부분"],["선언문 앞부분","선언문 뒷부분"]],
 [["도서관 안내문 앞부분","도서관 안내문 뒷부분"],["생활 속 읽기 의뢰"]]
];
let districtOpen=-1, discovered=[], inspecting=-1, lastInteraction=Date.now();
const sourceIcons=["▤","✉","▧"];
function fieldSources(t=task()){
  const labels=sideCurrent()?.sources||FIELD_SOURCES[stage.n-1]?.[idx]||["현장 기록"];
  const count=Math.min(labels.length,t.passage.length);
  return labels.slice(0,count).map((label,i)=>({
    label,icon:sourceIcons[i],indices:Array.from({length:Math.floor((i+1)*t.passage.length/count)-Math.floor(i*t.passage.length/count)},(_,j)=>Math.floor(i*t.passage.length/count)+j)
  }));
}
function allDiscovered(){return discovered.length===fieldSources().length}
function fieldQuestion(t){if(sideCurrent())return t.question;return t.type==="order"?"정원이 되살아난 사건은 어떤 순서였을까요?":t.type==="write"?"생활 속 글을 어떻게 읽었는지 탐정 일지에 남겨요.":t.question}
function phaseSteps(current){return '<nav class="phase-track" aria-label="수사 진행 단계">'+["의뢰 확인","현장 조사","추리 보드","기록 복원"].map((x,i)=>'<span class="'+(i===current?"phase-now":i<current?"phase-past":"")+'"><b>'+(i<current?"✓":i+1)+'</b>'+x+'</span>').join("")+'</nav>'}
function fieldMap(){
  const n=resumeLesson(), all=progress()===14;
  return '<main class="wrap map-wrap"><section class="map-banner art art0"><div class="map-banner-copy"><div class="eyebrow">초등 4학년 국어 · 뜻을 파악하며 읽어요</div><h1>사라진 문장의 비밀</h1><p>뒤섞인 마을의 기록을 찾아 주민들의 사건을 해결해요.</p><button class="btn" data-action="'+(all?"ending":"start")+'" data-n="'+n+'">'+lessonStartLabel(n,all)+'</button></div></section>'+
    growthSummary()+sideEntry()+ '<div class="map-title"><div><h2>문장 마을 지도</h2><p>방문할 장소를 골라 오늘의 사건을 맡아 보세요.</p></div><span class="badge">'+progress()+'/14차시 기록 복원</span></div>'+
    '<section class="village-map" aria-label="문장 마을 탐험 지도">'+DISTRICTS.map((d,j)=>districtCard(d,j,n,all)).join("")+'</section>'+
    (districtOpen>=0?districtCases(districtOpen):'<p class="map-tip" data-idle-tip>장소를 누르면 그곳에서 해결할 사건이 열려요.</p>')+
    '<div class="statsline"><span class="badge">'+rank()+'</span><b>완료한 차시 '+progress()+'/14</b><div class="track" role="progressbar" aria-valuenow="'+progress()+'" aria-valuemin="0" aria-valuemax="14"><span style="width:'+progress()/14*100+'%"></span></div><span class="progresslabel">★ '+stars()+' / 42</span></div>'+practiceEntry()+'<p class="foot">모든 차시는 자유롭게 선택하고 다시 플레이할 수 있어요. 진행은 이 브라우저에 저장돼요.</p></main>'
}
function districtCases(i){
  const d=DISTRICTS[i];
  return '<section class="district-cases" id="district-cases"><div class="district-cases-head"><div><h2>'+esc(d.title)+'</h2><p>'+esc(d.desc)+'</p></div><button class="btn ghost small" data-action="close-district">닫기</button></div><div class="case-list">'+d.ids.map(n=>{const s=STAGES[n-1],completed=save.completed[n],cp=save.checkpoints[n];return '<button class="case-ticket '+(n===nextStage()&&!completed?"recommended":"")+'" data-action="start" data-n="'+n+'"><span class="ticket-number">'+n+'차시</span><span><strong>'+esc(s.title)+'</strong><small>'+esc(s.goal)+'</small></span><span class="ticket-action">'+(completed?"★ "+completed.stars:cp?"이어가기":"의뢰 받기")+' ›</span></button>'}).join("")+'</div></section>'
}
function visitDistrict(i){
 if(!DISTRICTS[i])return;
 districtOpen=i;render();sfx("click");
 focusGameTarget("#district-cases",true);
}
function fieldScene(){
 const d=DISTRICTS[stage.d],t=task(),f=story(),[lead,mission]=f.cases[idx],sources=fieldSources(t);
 const complete=allDiscovered(), source=inspecting>=0?sources[inspecting]:null;
 return '<main class="wrap field-wrap">'+sceneTop()+phaseSteps(1)+
 '<section class="investigation-heading"><div><span class="location-kicker">'+esc(d.title)+'</span><h1>'+esc(t.title)+'</h1><p>'+esc(mission)+'</p></div><button class="btn ghost small" data-action="briefing">의뢰 다시 보기</button></section>'+navigationAid()+
 '<div class="field-grid"><section class="field-scene" aria-label="현장 조사 장소"><div class="field-picture art art'+d.art+'"><div class="field-picture-shade"></div><span class="field-location-label">'+esc(d.title)+'</span><div class="hotspot-layer spots-'+sources.length+'">'+sources.map((s,i)=>'<button class="field-hotspot '+(discovered.includes(i)?"found ":"")+(inspecting===i?"inspecting":"")+'" data-action="inspect" data-i="'+i+'" aria-pressed="'+(inspecting===i)+'"><span class="hotspot-icon" aria-hidden="true">'+(discovered.includes(i)?"✓":sprite(spriteFor(s.icon)))+'</span><span>'+esc(s.label)+'</span><small>'+(discovered.includes(i)?"열어 본 기록":"조사하기")+'</small></button>').join("")+'</div></div><div class="field-dialog"><span class="speaker">'+esc(f.speaker)+'</span><p>'+esc(lead)+'</p></div></section>'+
 '<section class="field-notebook" aria-label="현장 기록 수첩"><div class="notebook-header"><div><h2>현장 기록 수첩</h2><p>발견한 기록 '+discovered.length+' / '+sources.length+'</p></div><span class="notebook-ring" aria-hidden="true">'+sprite("document")+'</span></div><div class="record-progress">'+sources.map((_,i)=>'<span class="'+(discovered.includes(i)?"filled":"")+'"></span>').join("")+'</div>'+
 (source?'<article class="source-document"><div class="source-label">'+esc(source.label)+'</div><div class="source-lines">'+source.indices.map(i=>'<p>'+mark(t.passage[i])+'</p>').join("")+'</div><div class="source-note">'+(discovered.includes(inspecting)?"✓ 수첩에 기록했어요. 다른 조사 장소로 이동하거나 다시 읽을 수 있어요.":"기록을 읽고 수첩에 담으세요.")+'</div>'+
 (!discovered.includes(inspecting)?'<button class="btn green full field-primary" data-action="collect">수첩에 담기</button>':"")+'</article>':'<div class="source-empty"><span aria-hidden="true">'+sprite("magnifier")+'</span><h3>조사할 장소를 눌러요</h3><p>현장에서 발견한 문장들을 모아 사건의 실마리를 찾아보세요.</p></div>')+
 '<div class="notebook-tabs">'+sources.map((s,i)=>'<button class="record-tab '+(discovered.includes(i)?"record-done":"")+'" data-action="inspect" data-i="'+i+'">'+(discovered.includes(i)?"✓":"○")+' '+esc(s.label)+'</button>').join("")+'</div>'+
 '<p class="field-help" data-idle-tip>'+ (complete?"모든 기록을 모았어요! 추리 보드에서 필요한 증거를 골라요.":"아직 조사하지 않은 기록이 남아 있어요.")+'</p><button class="btn green full '+(complete?"field-primary":"")+'" data-action="board" '+(complete?"":"disabled")+'>추리 보드 펼치기 ›</button></section></div></main>'
}
function fieldInspect(i){
 if(!fieldSources()[i])return;inspecting=i;render();sfx("click");
 if(innerWidth<=900)focusGameTarget(".source-document",true);
}
function fieldCollect(){
 if(inspecting<0||discovered.includes(inspecting))return;
 discovered=[...discovered,inspecting].sort((a,b)=>a-b);checkpoint();sfx("good");render();if(allDiscovered())mobileNext();
}
function boardSlots(t){
 const need=clueCount(t);
 if(!need)return "";
 return '<section class="evidence-board" aria-label="선택한 증거"><div class="board-title"><span class="icon-label">'+sprite("pin")+' 증거 보드</span><span>'+picked.length+' / '+need+'</span></div><div class="pin-slots">'+Array.from({length:need},(_,i)=>picked[i]!=null?'<button class="pin-note" data-action="clue" data-i="'+picked[i]+'" '+(good?"disabled":"")+' aria-label="증거 빼기: '+esc(t.passage[picked[i]].replace(/\[\[|\]\]/g,""))+'"><span class="pin-head"><span>증거 '+(i+1)+'</span>'+(good?"":"<span>×</span>")+'</span><span>'+mark(t.passage[picked[i]])+'</span></button>':'<div class="pin-empty"><span aria-hidden="true">+</span>증거 '+(i+1)+'<small>기록에서 선택해요</small></div>').join("")+'</div><div class="board-connector" aria-hidden="true">↓</div></section>'
}
function boardArchive(t){
 return '<section class="board-archive"><div class="archive-header"><div><h2>수집한 기록</h2><p>'+ (clueCount(t)?esc(t.clueInstruction||("추리에 필요한 증거 "+clueCount(t)+"개를 골라요.")):"기록을 처음부터 끝까지 읽어 보세요.")+'</p></div><span class="archive-tag">✓ '+discovered.length+'개 수집</span></div>'+
 (clueCount(t)?'<div class="archive-records" id="clue-field">'+t.passage.map((line,i)=>'<button class="archive-line '+(picked.includes(i)?"pinned":"")+'" data-action="clue" data-i="'+i+'" aria-pressed="'+picked.includes(i)+'" '+(good?"disabled":"")+'><span class="archive-number">'+(picked.includes(i)?"✓":i+1)+'</span><span>'+mark(line)+'</span><span class="archive-pin" aria-hidden="true">'+(picked.includes(i)?"−":"+")+'</span></button>').join("")+'</div>':'<div class="archive-records">'+t.passage.map((line,i)=>'<p class="archive-line fixed"><span class="archive-number">'+(i+1)+'</span><span>'+mark(line)+'</span></p>').join("")+'</div>')+
 (clueGuide&&!good?'<p class="archive-alert" role="status">'+esc(feedback||t.clueInstruction)+'</p>':"")+
 (([2,3].includes(stage.n)||sideCurrent()?.topic===0)?'<details class="relation-tip"><summary>다의어와 동형이의어 뜻 다시 보기</summary>'+relationReference()+'</details>':'')+'<p class="archive-footer">기록은 원래 순서대로 정리했어요.'+(clueCount(t)?" 필요한 증거를 누르면 보드에 붙어요.":"")+'</p></section>'
}
function fieldBoard(){
 const t=task(),d=DISTRICTS[stage.d],f=story(),[lead,mission,outcome]=f.cases[idx],need=clueCount(t),c=cfg(),ready=workReady();
 const locked=need&&picked.length!==need&&!c.roles&&c.kind!=="dict"&&!good;
 return '<main class="wrap field-wrap">'+sceneTop()+phaseSteps(good?3:2)+
 '<section class="board-heading"><div><span class="location-kicker">'+esc(d.title)+' · '+esc(c.title)+'</span><h1>'+esc(t.title)+'</h1><p>'+esc(fieldQuestion(t)||mission)+'</p></div><button class="btn ghost small" data-action="field">현장 다시 조사하기</button></section>'+navigationAid()+
 '<div class="board-grid">'+workArchive(t)+'<section class="board-workspace '+(good?"board-solved":"")+'" aria-label="사건 복원 작업대">'+(!c.roles?boardSlots(t):"")+
 '<div class="conclusion-box">'+(locked?'<div class="locked-conclusion"><span aria-hidden="true">'+sprite("magnifier")+'</span><h3>아직 증거가 부족해요</h3><p>먼저 필요한 증거를 '+need+'개 보드에 붙이면 복원 도구를 사용할 수 있어요.</p></div>':workbenchPanel(t))+'</div>'+
 (feedback?'<div class="feedback '+(good?"good":"")+'" role="status">'+(good?"✓ ":"")+esc(feedback)+'</div>':"")+
 (good?'<div class="restored-record" role="status"><div class="restore-seal">✓</div><div><strong>기록 복원 완료!</strong><p>'+esc(outcome)+'</p></div></div>':"")+
 '<div class="actions">'+(good?'<button type="button" class="btn green field-primary" data-action="next">'+(idx===stage.tasks.length-1?"복원 결과 확인하기":"다음 의뢰 확인하기")+'</button>':'<button type="button" class="btn ghost" data-action="hint">힌트 보기</button><button type="button" id="work-submit" class="btn green '+(ready?"field-primary":"")+'" data-action="work-submit" '+(!ready?"disabled":"")+'>'+esc(actionLabel())+'</button>')+'</div></section></div></main>'
}
function fieldIdle(){
 if(Date.now()-lastInteraction<12000||activeModal)return;
 if(view==="field"||view==="play"){
   const a=nextManipulation();
   if(a)document.querySelector(".navigation-aid")?.classList.add("idle-glow");
   if(a){
    if(work.pick&&view==="play")document.querySelectorAll(".work-slot.target-ready").forEach(x=>x.classList.add("idle-glow"));
    else document.querySelector(a.target)?.classList.add("idle-glow");
   }
 }else if(view==="briefing"){document.querySelector(".investigate")?.classList.add("idle-glow")}
}
document.addEventListener("pointerdown",()=>{lastInteraction=Date.now();document.querySelectorAll(".idle-glow").forEach(e=>e.classList.remove("idle-glow"))},{passive:true});
setInterval(fieldIdle,2000);
