"use strict";
const KEY="starlight-library-adventure-v3",OLD="starlight-library-v2";
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ASSET=window.STARLIGHT_ASSETS||{},asset=(n)=>ASSET[n]||"assets/"+n,scene=n=>asset("scene-"+n+".webp"),lumi=()=>asset("lumi.webp");
const fresh=()=>({version:3,active:0,records:{},shards:0,decor:[],owned:[1],sound:true,practice:{},decorScene:0});
let S,loadedV3=false;try{S=JSON.parse(localStorage.getItem(KEY)||"null");loadedV3=S?.version===3;S=loadedV3?S:fresh()}catch(e){S=fresh()}
if(!loadedV3){try{const old=JSON.parse(localStorage.getItem(OLD)||"null");if(old?.records){for(const [i,r] of Object.entries(old.records))if(r.completed&&missions[i])S.records[i]={visited:[0,1,2],marks:Array.isArray(r.marks)?r.marks:[],slots:[],phase:"done",completed:true,question:r.question??null,questionUsed:r.qDone||false,reflection:r.reflection,reason:r.reason||"",errors:r.errors||0,migrated:true};S.active=Number(old.active)||0;S.shards=Object.keys(S.records).length;S.sound=old.sound!==false}}catch(e){}}
S={...fresh(),...S};let lvl=Math.max(0,Math.min(14,+S.active||0)),view="home",modalType="",sourceIdx=-1,selectedClue=null,selectedMatch=null,toastTimer,moveTimer=0,player={x:50,y:84},actionMessage="",actionGood=false,practiceIdx=-1,practiceState=null,decorSelection=-1,decorMoving=null,ac=null,paused=false,started=false,mirrorPointer=null,lastActivity=Date.now();
const M=()=>missions[lvl],R=()=>caseRules[lvl],region=()=>regions[M().r],rec=(i=lvl)=>S.records[i]||(S.records[i]={visited:[],marks:[],slots:[],phase:"explore",completed:false,question:null,questionUsed:false,customQuestion:"",reflection:null,reason:"",errors:0,action:{}}),D=()=>rec();
// The same progress state determines both instructions and the single primary action.
function questionDone(d=D()){return !!(d.questionUsed||String(d.customQuestion||"").trim())}
function questionDue(d=D()){return [0,6,7,8,9,14].includes(lvl)&&!questionDone(d)}
function questionPrimary(d=D()){return questionDue(d)&&d.visited.length>0&&d.marks.length>0}
function doneCount(){return missions.filter((_,i)=>S.records[i]?.completed).length}
function unlocked(i){return i===0||!!S.records[i-1]?.completed||!!S.records[i]?.completed}
function nextIndex(){const n=missions.findIndex((_,i)=>!S.records[i]?.completed);return n<0?14:n}
function save(){S.active=lvl;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if($("top-count")){$("top-count").textContent=doneCount()+" / "+missions.length;$("top-fill").style.width=(doneCount()/missions.length*100)+"%"}}
function sfx(type="tap"){if(!S.sound||paused)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const notes=type==="ok"?[523,660,784]:type==="clue"?[620,830]:type==="wrong"?[240,195]:[470];notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.085;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.15);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.16)})}catch(e){}}
function music(){const a=$("bgm");if(!a)return;if(!a.getAttribute("src")||a.getAttribute("src")!==asset("music.mp3"))a.src=asset("music.mp3");a.volume=.23;if(S.sound&&started&&!paused&&!document.hidden)a.play().catch(()=>{});else a.pause()}
function notify(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2700)}
function setModalFooter(html=""){const footer=$("modal-footer");if(!footer)return;footer.innerHTML=html;footer.hidden=!html}
function modal(html,type="info",heading="",footer=""){modalType=type;const pageNav=$("surface-nav");if(pageNav){pageNav.hidden=true;pageNav.innerHTML="";}setModalFooter(footer);const title=html.match(/^<h2 id="modal-title">[\s\S]*?<\/h2>/);if(!heading&&title){heading=title[0];html=html.slice(heading.length)}$("modal-heading").innerHTML=heading;$("modal-content").innerHTML=html;$("modal").hidden=false;$("game-scroll").inert=true;$("modal-content").scrollTop=0;$("modal").querySelector(".close").focus({preventScroll:true})}
function closeModal(){if(modalType==="hint"&&hintContext){closeHint();return}const previous=modalType;sourceSurfaceState=null;setModalFooter();const pageNav=$("surface-nav");if(pageNav){pageNav.hidden=true;pageNav.innerHTML="";}if(paused){paused=false;music()}modalType="";sourceIdx=-1;$("modal").hidden=true;$("game-scroll").inert=false;if(view==="explore")refreshSide();else if(view==="board"&&["ask","source"].includes(previous))board()}
function measureBottomShelf(){const shell=$("bottom-shell");if(shell?.offsetHeight)document.documentElement.style.setProperty("--bottom-height",shell.offsetHeight+"px")}
function syncGameActions(){
 const bar=$("game-actions");if(!bar)return;
 const selectors={explore:["#investigation-side [data-do='ask']","#investigation-side [data-do='board']"],board:[".board-tools [data-do='ask']",".board-tools [data-do='check-board']"],action:["#action-widget [data-do='verify-action']","#action-widget [data-do='place-investigate']"],practice:["#action-widget [data-do='verify-action']","#action-widget [data-do='place-investigate']"],reflect:[".reflection [data-do='finish']"],result:[".result-inner [data-do='start']",".result-inner [data-do='library']"]};
 const controls=(selectors[view]||[]).map(sel=>document.querySelector("#app "+sel)).filter(Boolean);
 bar.replaceChildren?.();
 for(const control of controls)bar.appendChild(control);
 const withHint=["explore","board","action","practice","reflect"].includes(view);
 if(withHint){const btn=document.createElement("button");btn.className="btn hint-btn";btn.type="button";btn.dataset.do="hint";btn.textContent="💡 힌트";bar.appendChild(btn)}
 bar.hidden=controls.length===0&&!withHint;
 document.body.classList.toggle("has-game-actions",!bar.hidden);
 measureBottomShelf();
}
function setView(v,html){clearTimeout(moveTimer);const changed=view!==v;view=v;$("app").innerHTML=html;document.querySelectorAll(".dock button").forEach(b=>b.classList.toggle("active",b.dataset.do===(["explore","board","action","reflect","result"].includes(v)?"resume":v==="region"?"home":v==="practice"?"minigames":v)));if(changed){const scroll=$("game-scroll");if(scroll)scroll.scrollTop=0;else window.scrollTo({top:0,behavior:"instant"})};save();syncGameActions()}
const b=(label,act,d="",cls="")=>'<button class="btn '+cls+'" data-do="'+esc(act)+'"'+(d!==""?' data-v="'+esc(d)+'"':'')+'>'+esc(label)+'</button>';
const sideLumi=msg=>'<div class="lumi-note"><img src="'+lumi()+'" alt="루미"><div><strong>루미</strong><p>'+esc(msg)+'</p></div></div>';
// Hints are optional, free, and never select or highlight a correct answer.
// The aid is opened in its own popup; returning restores the original document.
let hintContext=null;
const hintButton=()=>b("💡 힌트","hint","","hint-btn small");
function hintEvidenceSlot(source=-1){
 const d=D(),slots=R().slots;
 let options=slots.map((_,i)=>i);
 if(source>=0)options=options.filter(i=>slots[i][1].some(k=>+k.split("-")[0]===source));
 if(!options.length)return -1;
 if(view==="board"&&source<0&&d.boardFailures>0){
  return options.find(i=>!slots[i][1].includes(d.slots[i]))??options[0];
 }
 return options.find(i=>source<0?!d.slots[i]:!slots[i][1].some(k=>d.marks.includes(k)))??options[0];
}
function openHint(){
 const origin=modalType,source=sourceIdx,stage=origin==="source"?"source":origin==="ask"?"question":view;
 if(!["source","question","explore","board","action","practice","reflect"].includes(stage))return;
 hintContext={origin,source,page:sourceSurfaceState?.page??0,choosing:askChoosing,stage,slot:hintEvidenceSlot(stage==="source"?source:-1),tier:0};
 renderHint();
}
function hintRecord(slot,preferred=-1){
 const keys=R().slots[slot]?.[1]||[];
 if(keys.some(k=>+k.split("-")[0]===preferred))return preferred;
 const k=keys.find(k=>D().marks.includes(k))||keys[0];
 return k===undefined?-1:+k.split("-")[0];
}
function evidenceHintInfo(slot,tier,preferred=-1){
 const d=D(),spec=R().slots[slot],h=evidenceHints[lvl][slot],review=hintRecord(slot,preferred);
 const collected=spec[1].some(k=>d.marks.includes(k));
 const sourceName=review>=0?M().sources[review][1]:"기록";
 return {title:spec[0],text:tier===0?h[0]:tier===1?"「"+sourceName+"」에서 찾아봐. "+h[1]:h[1]+" "+(collected?"이 칸에 활용할 수 있는 문장이 이미 수첩에 있어. 칸의 뜻과 카드 내용을 다시 비교해 봐.":"아직 이 칸에 활용할 단서가 수첩에 없어. 자료로 돌아가 관련 문장을 직접 담아 봐."),review:tier>=1?review:-1};
}
function hintInfo(ctx){
 const {stage,tier,source,slot}=ctx,d=D(),m=M();
 if(stage==="board"){
  if(R().slots.every((s,i)=>s[1].includes(d.slots[i]))&&questionDue(d))return {title:"질문으로 사건 알아보기",text:["사건을 설명할 단서뿐 아니라 궁금한 점을 질문하는 활동도 해 봐.","루미에게 질문하여 사건의 까닭이나 해결 방법을 알아봐.","질문 수첩에서 사건을 해결하는 데 필요한 질문을 고르거나 직접 적어 봐."][tier],question:tier>=1};
  if(slot>=0)return evidenceHintInfo(slot,tier);
 }
 if(stage==="source"){
  if(slot>=0)return evidenceHintInfo(slot,tier,source);
  const other=hintEvidenceSlot();
  return {title:"이 자료의 역할",text:tier===0?sourceGuide[lvl][source]:tier===1?"이 기록에는 사건의 배경이나 생각해 볼 내용이 있어. 다른 자료에도 사건을 설명하는 직접적인 근거가 있는지 살펴봐.":"사건판에서 필요한 근거 중 하나는 ‘"+R().slots[other][0]+"’이야. 다른 기록에서 찾아봐.",review:tier===2?hintRecord(other):-1};
 }
 if(stage==="explore"){
  const missing=[0,1,2].filter(i=>!d.visited.includes(i));
  if(missing.length)return {title:"현장 조사",text:tier===0?"아직 살펴보지 않은 장소가 있어. 빛나는 돋보기 표시를 찾아봐.":tier===1?"「"+m.sources[missing[0]][1]+"」의 기록을 읽으며 이번 사건의 질문과 관련된 내용을 찾아봐.":"자료의 문장을 눌러 수첩에 담고 현장으로 돌아오면 돼.",review:tier>=1?missing[0]:-1};
  if(questionPrimary(d))return {title:"질문할 차례",text:["사건에서 궁금한 점을 루미에게 물어봐.","사건의 질문과 직접 관련된 까닭이나 방법을 알아내는 질문을 생각해 봐.","질문 수첩의 선택지를 비교하거나 나만의 질문을 기록해 봐."][tier],question:tier>=1};
  const needed=R().slots.findIndex(s=>!s[1].some(k=>d.marks.includes(k)));
  if(needed!==-1)return evidenceHintInfo(needed,tier);
  return {title:"사건판으로 이동",text:["관련 단서를 모두 모았어. 사건판에서 각각 알맞은 근거 칸과 연결해 봐.","하단의 사건판 버튼을 눌러 카드가 어떤 칸의 뜻과 어울리는지 비교해 봐.","왼쪽 카드 하나를 누른 다음 오른쪽 근거 칸을 눌러 연결할 수 있어."][tier]};
 }
 if(stage==="question"){
  return {title:"사건에 도움이 되는 질문",text:["이번 사건의 질문을 먼저 떠올려 봐. 무엇을 알면 사건을 해결할 수 있을까?",questionFocus[lvl]+" 이 내용을 알 수 있는 질문을 찾아봐.",questionFocus[lvl]+" 고르기 어렵다면 그 내용을 묻는 나만의 질문을 수첩에 적어도 돼."][tier]};
 }
 if(stage==="action"||stage==="practice"){
  const i=practiceIdx>=0?practiceIdx:lvl;
  return {title:activeRule().action,text:puzzleHints[i][tier],review:tier===2&&practiceIdx<0?hintRecord(0):-1};
 }
 return {title:"나의 생각을 표현하기",text:["글에서 인상 깊었던 일이나 표현을 떠올려 봐.","어떤 생각이 들었는지 고른 뒤 왜 그렇게 생각했는지 설명해 봐.","‘나는 …라고 생각해. 왜냐하면 …이기 때문이야.’처럼 글의 내용이나 내 경험을 이용해 자신의 생각을 적어 봐."][tier]};
}
function renderHint(){
 const ctx=hintContext;if(!ctx)return;
 const info=hintInfo(ctx),review=Number.isInteger(info.review)&&info.review>=0;
 const other=ctx.stage==="board"&&ctx.slot>=0&&!info.question&&R().slots.length>1;
 const text='<div class="hint-stage"><span class="tag">도움 '+(ctx.tier+1)+' / 3</span><span class="muted">필요할 때만 더 살펴봐.</span></div><section class="hint-paper"><div class="hint-label">'+esc(info.title)+'</div>'+sideLumi(info.text)+'</section>'+
 (review?b("「"+M().sources[info.review][1]+"」 다시 보기","hint-source",info.review,"ghost block"):"")+
 (info.question?b("루미에게 질문하러 가기","hint-question","","ghost block"):"")+
 (other?b("다른 근거 칸의 힌트","hint-other","","ghost small"):"");
 const footer='<div class="source-actions">'+(ctx.tier<2?b("조금 더 알려 줘","hint-more","","ghost"):"")+b("다시 해 보기 →","close","","gold")+'</div>';
 modal('<h2 id="modal-title">루미의 도움</h2>'+text,"hint","",footer);
}
function closeHint(restore=true){
 const ctx=hintContext;hintContext=null;modalType="hint-dismiss";closeModal();
 if(!restore||!ctx)return;
 if(ctx.origin==="source"&&ctx.source>=0){openSource(ctx.source);if(sourceSurfaceState)showSourcePage(ctx.page,true)}
 else if(ctx.origin==="ask"){sourceIdx=ctx.source;ask(ctx.choosing)}
}
function showHintSource(i){
 const ctx=hintContext;if(!ctx||practiceIdx>=0||!M().sources[i])return;
 if(ctx.origin==="source"&&ctx.source===i){closeHint(true);return}
 closeHint(false);openSource(i);
}

function regionCases(r){return missions.map((m,i)=>m.r===r?i:-1).filter(i=>i>=0)}
function countRegion(r){return regionCases(r).filter(i=>S.records[i]?.completed).length}
function home(){const next=nextIndex(),cnt=doneCount();let cards=regions.map((r,i)=>{let ids=regionCases(i),open=ids.some(unlocked),n=countRegion(i),current=ids.includes(next)&&cnt<15;return '<button class="portal '+(!open?"locked ":"")+(current?"current":"")+'" data-do="region" data-v="'+i+'" '+(!open?"disabled":"")+'><img src="'+scene(r.scene)+'" alt=""><span class="tag port-top">'+esc(r.sub)+'</span><h3>'+esc(r.title)+'</h3><div class="port-status '+(n===ids.length?"done":"")+'">'+(!open?"🔒 잠김":n===ids.length?"✓ 복원 완료":current?"✦ 조사할 곳 · "+n+"/"+ids.length:n+"/"+ids.length+" 복원")+'</div></button>'}).join("");
setView("home",'<section class="hero" style="--hero:url(&quot;'+scene(0)+'&quot;)"><div class="hero-art"></div><div class="hero-copy"><span class="tag">별빛 도서관 복원단</span><h1>사라진 이야기의<br>비밀을 찾아서</h1><p>'+(cnt===15?'모든 이야기가 돌아왔어! 나만의 도서관을 꾸미고 다시 탐험해 봐.':'책의 글자가 사라졌어. 장소를 탐험하고 단서를 찾아 이야기의 빛을 되살려 줘.')+'</p><div class="row">'+b(cnt===15?"나의 도서관":"이야기 따라가기 →",cnt===15?"library":"start",cnt===15?"":next,"gold pulse")+b("탐정 수첩","notebook","","ghost")+'</div></div><img class="hero-lumi" src="'+lumi()+'" alt="탐정 루미"></section><div class="title-row"><h2>이야기 속 세상</h2><span class="tag">✦ '+cnt+' / 15 사건</span></div><div class="portal-grid">'+cards+'</div>')}
function regionPage(r){const rg=regions[r],ids=regionCases(r);setView("region",'<div class="title-row">'+b("← 세상 지도","home","","ghost small")+'<h2>'+esc(rg.title)+'</h2><span class="tag">'+rg.sub+'</span></div><div class="adventure-layout"><div class="world" style="aspect-ratio:1.1"><img class="world-bg" src="'+scene(rg.scene)+'" alt="'+esc(rg.title)+'"><div class="scene-caption">✦ '+esc(rg.reward)+'</div><img class="player" src="'+lumi()+'" alt="루미"></div><section class="panel stack"><h2>어떤 사건을 조사할까?</h2><div class="case-list">'+ids.map(i=>'<button class="case-entry '+(S.records[i]?.completed?"done":"")+'" data-do="start" data-v="'+i+'" '+(!unlocked(i)?"disabled":"")+'><span class="num">'+(S.records[i]?.completed?"✓":i+1)+'</span><span style="flex:1"><strong>'+esc(missions[i].title)+'</strong><br><small class="muted">'+esc(missions[i].goal)+'</small></span><span>'+(!unlocked(i)?"🔒":"→")+'</span></button>').join("")+'</div></section></div>')}
function begin(i){if(!unlocked(i)){notify("앞 사건을 먼저 해결해 줘.");return}lvl=+i;player={x:50,y:85};selectedClue=null;selectedMatch=null;actionMessage="";actionGood=false;practiceIdx=-1;const d=D();if(d.completed){result();return}if(d.phase==="board")board();else if(d.phase==="action")action();else if(d.phase==="reflect")reflection();else explore()}
function brief(){return '<div class="adventure-head"><div><span class="tag">'+esc(region().title)+' · '+(lvl+1)+'번째 사건</span><h1>'+esc(M().title)+'</h1><p class="case-question">'+esc(M().task)+'</p></div>'+b("← 지도","region",M().r,"ghost small")+'</div>'}
function explore(){const d=D(),r=region(),points=regionPoints[M().r];d.phase="explore";setView("explore",brief()+'<div class="adventure-layout"><div id="world" class="world" aria-label="조사 장소: 이동하고 조사 대상을 눌러요"><img class="world-bg" src="'+scene(r.scene)+'" alt="'+esc(r.title)+'의 조사 장소"><div class="scene-caption">⌕ 현장 조사</div>'+M().sources.map((s,i)=>'<button class="hotspot '+(d.visited.includes(i)?"visited":"")+'" style="left:'+points[i][0]+'%;top:'+points[i][1]+'%" aria-label="'+esc(s[1])+' 조사" data-do="visit" data-v="'+i+'"><span class="halo">'+(d.visited.includes(i)?"✓":"⌕")+'</span><span class="markername">'+esc(s[1])+'</span></button>').join("")+'<div class="player" id="player" style="left:'+player.x+'%;top:'+player.y+'%"><span class="shadow"></span><img src="'+lumi()+'" alt="이동하는 루미"></div><div class="inspect-tip">빛나는 조사 대상을 눌러 봐!</div></div><aside class="side" id="investigation-side"></aside></div>');refreshSide()}
// The map and the investigation list must reflect the same saved visit state.
function refreshHotspots(d=D()){
 const world=$("world");if(!world)return;
 const visited=d.visited,n=M().sources.length;
 world.querySelectorAll(".hotspot[data-do='visit']").forEach(button=>{
  const i=Number(button.dataset.v),source=M().sources[i];if(!source)return;
  const done=visited.includes(i),halo=button.querySelector(".halo");
  button.classList.toggle("visited",done);
  if(halo)halo.textContent=done?"✓":"⌕";
  button.setAttribute("aria-label",source[1]+(done?" 조사 완료 · 다시 보기":" 조사하기"));
 });
 const tip=world.querySelector(".inspect-tip");
 if(tip){const remaining=M().sources.filter((_,i)=>!visited.includes(i)).length;tip.textContent=remaining===n?"빛나는 조사 대상을 눌러 봐!":remaining===0?"모든 장소를 조사했어!": "아직 조사하지 않은 곳 "+remaining+"곳";}
}
function refreshSide(){if(view!=="explore"||!$("investigation-side"))return;const d=D();refreshHotspots(d);const all=d.visited.length===3,has=d.marks.length>=R().slots.length,askNow=questionPrimary(d),boardNow=all&&has&&!questionDue(d);const msg=d.visited.length===0?M().intro:askNow?"사건을 해결하는 데 도움이 될 질문을 루미에게 해 봐.":!all?"다른 장소의 기록도 살펴봐.":!has?"사건의 질문을 떠올리며 관련된 기록을 더 찾아봐.":"좋아! 단서들을 사건판에 연결해 보자."; $("investigation-side").innerHTML='<section class="panel">'+sideLumi(msg)+'</section><section class="panel"><div class="row between"><h2>조사 기록</h2><span class="tag">'+d.visited.length+'/3</span></div><div class="clue-meter">'+M().sources.map((s,i)=>'<button data-do="visit" data-v="'+i+'" class="'+(d.visited.includes(i)?"done":"")+'"><b>'+(d.visited.includes(i)?"✓":"⌕")+'</b>'+esc(s[1])+'</button>').join("")+'</div><p class="mini-info">수집한 단서 문장 <b class="gold-text">'+d.marks.length+'</b>개</p></section><section class="panel stack investigation-controls">'+b(questionDone(d)?"질문 수첩 ✓":"루미에게 질문하기"+(askNow?" →":""),"ask","",askNow?"gold pulse block":"ghost block")+'<button class="btn '+(boardNow?"gold pulse":"ghost")+' block" data-do="board" '+(!all||!has?"disabled":"")+'>사건판에 단서 연결 '+(all&&has?"→":"🔒")+'</button><p class="mini-info">기록을 열면 어떤 단서를 찾을지 알려 줄게.</p></section>';syncGameActions()}
function moveTo(x,y){player={x:Math.max(8,Math.min(92,x)),y:Math.max(64,Math.min(92,y))};const p=$("player");if(p){p.style.left=player.x+"%";p.style.top=player.y+"%"}}
function visit(i){if(view!=="explore")return;const p=regionPoints[M().r][i];moveTo(p[0],Math.max(70,p[1]+12));clearTimeout(moveTimer);moveTimer=setTimeout(()=>openSource(i),220)}
let sourceSurfaceState=null;
function sourceHasMorePages(){return !!(sourceSurfaceState&&sourceSurfaceState.source===sourceIdx&&sourceSurfaceState.lvl===lvl&&sourceSurfaceState.page<sourceSurfaceState.pages.length-1)}
function sourceFooter(){const d=D(),required=questionDue(d),count=d.marks.filter(k=>k.startsWith(sourceIdx+"-")).length,more=sourceHasMorePages(),askNow=questionPrimary(d)&&count>0&&!more,returnNow=count>0&&!required&&!more;return '<div class="source-nextline"><span class="tag" id="marks-count">이 기록의 단서 '+count+'개</span><p class="source-next" role="status">'+(more?"다음 쪽도 읽어 봐.":askNow?"다음: 루미에게 질문하기":count?"수첩에 담았어!": "관련된 문장만 담아 봐.")+'</p>'+hintButton()+'</div><div class="source-actions">'+b(questionDone(d)?"질문 수첩 ✓":askNow?"질문하기 →":"질문하기","ask","",askNow?"gold pulse":"ghost")+b(returnNow?"현장으로 돌아가기 →":"현장으로 돌아가기","close","",returnNow?"gold":"ghost")+'</div>'}
function updateSourceFooter(){if(modalType==="source"){setModalFooter('<div id="source-footer">'+sourceFooter()+'</div>');renderSurfaceNavigation()}}
function openSource(i){sourceSurfaceState=null;const d=D();if(!d.visited.includes(i)){d.visited.push(i);sfx("clue")}save();refreshSide();const src=M().sources[i];sourceIdx=i;const heading='<div class="source-heading"><div class="paper-label">'+esc(src[1])+'</div><h2 id="modal-title">'+esc(src[2])+'</h2></div>';const html='<div class="source-goal artifact-goal"><span>이번 사건</span><p>'+esc(M().task)+'</p></div><p class="source-reading-guide artifact-guide">'+esc(sourceGuide[lvl][i])+'</p>'+renderArtifact(i);modal(html,"source",heading,'<div id="source-footer">'+sourceFooter()+'</div>');sourceIdx=i;layoutSourceSurface()}
function readingIds(i){const groups=readingGroups[lvl][i];return groups?groups.flat():M().sources[i][3].split("\n").map((_,j)=>j)}
function renderReading(i,kind="book",ids=null){
 const lines=M().sources[i][3].split("\n"),groups=readingGroups[lvl][i],one=j=>lineBtn(i,j,lines[j],true),allowed=ids?new Set(ids):null,has=j=>!allowed||allowed.has(j);
 let html;
 if(groups) html=groups.map(p=>p.filter(has)).filter(p=>p.length).map(p=>'<p>'+p.map(one).join(" ")+'</p>').join("");
 else if(kind==="poem")html=lines.map((_,j)=>j).filter(has).map(j=>'<div class="verse-line">'+one(j)+'</div>').join("");
 else if(["chest","tablet","sign","map","status"].includes(kind))html=lines.map((_,j)=>j).filter(has).map(j=>'<div class="inscription-line">'+one(j)+'</div>').join("");
 else if(kind==="memo"||kind==="letter"||kind==="diary")html=lines.map((_,j)=>j).filter(has).map(j=>'<p>'+one(j)+'</p>').join("");
 else html='<p>'+lines.map((_,j)=>j).filter(has).map(one).join(" ")+'</p>';
 return '<div id="source-lines" class="'+(groups?"reading-prose ":"")+'reading-text">'+html+'</div>';
}
// Readable areas are precisely aligned with the blank areas of the generated art.
function readingSurface(i){const [kind,pic]=sourceKinds[lvl][i];
 if(kind==="memo")return "memo";
 if(kind==="chest")return "chest";
 if(kind==="letter")return "letter";
 if(kind==="poem")return pic==="book"?"book":"letter";
 if(kind==="book"||kind==="diary"||(kind==="manual"&&pic==="book"))return kind==="diary"&&pic==="memo"?"memo":"book";
 return null;
}
function surfaceContent(i,ids){const [kind]=sourceKinds[lvl][i],all=readingIds(i);return renderReading(i,kind,ids)+(lvl===0&&i===1&&ids.includes(all[all.length-1])?'<p class="memo-signature">— 루미</p>':"")}
function renderSurface(i,surface){
 const [kind]=sourceKinds[lvl][i],src=M().sources[i],all=readingIds(i),img=asset("surface-"+surface+".webp");
 return '<article class="source-artifact artifact-'+kind+' artifact-surface surface-'+surface+'"><div class="surface-caption">문장을 눌러 수첩에 담기</div><div id="surface-frame" class="surface-frame"><img class="surface-image" src="'+img+'" alt="'+esc(src[1])+'" draggable="false"><div class="surface-copy" id="surface-copy">'+surfaceContent(i,all)+'</div></div></article>';
}
function paginateReading(ids,fits){let pages=[],current=[];for(const id of ids){const candidate=[...current,id];if(current.length&&!fits(candidate)){pages.push(current);current=[id]}else{current=candidate}}if(current.length)pages.push(current);return pages.length?pages:[[]]}
function layoutSourceSurface(){
 if(modalType!=="source"||sourceIdx<0||!readingSurface(sourceIdx))return;
 const copy=$("surface-copy");if(!copy||!copy.clientHeight||!copy.clientWidth)return;
 const i=sourceIdx,all=readingIds(i),previous=sourceSurfaceState?.source===i&&sourceSurfaceState?.lvl===lvl?sourceSurfaceState.pages[sourceSurfaceState.page]?.[0]:null;
 const fits=ids=>{copy.innerHTML=surfaceContent(i,ids);return copy.scrollHeight<=copy.clientHeight+2};
 const pages=paginateReading(all,fits);
 let page=previous===null?0:pages.findIndex(ids=>ids.includes(previous));if(page<0)page=0;
 sourceSurfaceState={source:i,lvl,pages,page};showSourcePage(page);
}
function renderSurfaceNavigation(){
 const nav=$("surface-nav"),st=sourceSurfaceState;if(!nav)return;
 if(!st||modalType!=="source"||st.source!==sourceIdx||st.lvl!==lvl||st.pages.length<=1){nav.hidden=true;nav.innerHTML="";return}
 const last=st.page>=st.pages.length-1;
 const previous='<button class="btn ghost small" data-do="source-page" data-v="'+(st.page-1)+'" '+(st.page===0?"disabled":"")+'>← 이전 쪽</button>';
 const next=last?'<button class="btn ghost small" disabled>마지막 쪽</button>':'<button class="btn gold small" data-do="source-page" data-v="'+(st.page+1)+'">다음 쪽 →</button>';
 nav.innerHTML=previous+'<span aria-live="polite" aria-atomic="true" class="page-count">'+(st.page+1)+' / '+st.pages.length+'쪽</span>'+next;
 nav.hidden=false;
}
function showSourcePage(page,jump=false){
 const st=sourceSurfaceState;if(!st||modalType!=="source"||st.source!==sourceIdx||st.lvl!==lvl)return;
 const copy=$("surface-copy");if(!copy)return;
 st.page=Math.min(st.pages.length-1,Math.max(0,page));copy.innerHTML=surfaceContent(st.source,st.pages[st.page]);copy.scrollTop=0;
 updateSourceFooter();
 if(jump){const body=$("modal-content"),frame=$("surface-frame");if(body&&frame){const target=body.scrollTop+frame.getBoundingClientRect().top-body.getBoundingClientRect().top-8;body.scrollTop=Math.max(0,target)}}
}
function sourcePicture(name,cls="",alt=""){return '<img class="source-picture '+cls+'" src="'+asset("prop-"+name+".webp")+'" alt="'+esc(alt)+'" draggable="false">'}
function renderArtifact(i){
 const surface=readingSurface(i);if(surface)return renderSurface(i,surface);
 const [kind,pic]=sourceKinds[lvl][i],src=M().sources[i],reading=renderReading(i,kind),img=sourcePicture(pic,"",src[1]),hint='<div class="artifact-tap-hint">문장을 눌러 수첩에 담기</div>';
 if(kind==="book")return '<article class="source-artifact artifact-book"><div class="book-art">'+img+'</div><div class="book-page">'+hint+reading+'</div></article>';
 if(kind==="poem")return '<article class="source-artifact artifact-poem"><div class="poem-art">'+img+'</div><div class="poem-page">'+hint+reading+'</div></article>';
 if(kind==="memo")return '<article class="source-artifact artifact-memo"><div class="memo-desk">'+img+(lvl===0&&i===1?'<img class="memo-lumi" src="'+lumi()+'" alt="루미">':"")+'</div><div class="memo-paper">'+hint+reading+(lvl===0&&i===1?'<p class="memo-signature">— 루미</p>':"")+'</div></article>';
 if(kind==="chest")return '<article class="source-artifact artifact-chest"><div class="chest-art">'+img+'<span class="locked-chip">🔒 봉인된 상자</span></div><div class="chest-plate">'+hint+reading+'</div></article>';
 if(kind==="witness")return '<article class="source-artifact artifact-witness"><div class="witness-person">'+img+'<strong>'+esc(src[1])+'</strong></div><div class="speech-card">'+hint+reading+'</div></article>';
 if(kind==="letter")return '<article class="source-artifact artifact-letter"><div class="letter-art">'+img+'</div><div class="letter-page">'+hint+reading+'</div></article>';
 if(kind==="map")return '<article class="source-artifact artifact-map"><div class="map-art">'+img+'</div><div class="map-key">'+hint+reading+'</div></article>';
 if(kind==="sign")return '<article class="source-artifact artifact-sign"><div class="sign-art">'+img+'</div><div class="sign-face">'+hint+reading+'</div></article>';
 if(kind==="tablet")return '<article class="source-artifact artifact-tablet"><div class="tablet-art">'+img+'</div><div class="tablet-face">'+hint+reading+'</div></article>';
 if(kind==="manual"||kind==="status")return '<article class="source-artifact artifact-'+kind+'"><div class="machine-art">'+img+'</div><div class="machine-panel">'+hint+reading+'</div></article>';
 return '<article class="source-artifact artifact-diary"><div class="diary-art">'+img+'</div><div class="diary-page">'+hint+reading+'</div></article>';
}
function lineBtn(i,j,t,inline=false){const key=i+"-"+j,on=D().marks.includes(key);if(inline)return '<span role="button" tabindex="0" class="inline-line '+(on?"marked":"")+'" aria-pressed="'+on+'" data-do="mark" data-v="'+key+'">'+esc(t)+'</span>';return '<button class="paper-line '+(on?"marked":"")+'" aria-pressed="'+on+'" data-do="mark" data-v="'+key+'"><span class="bookmark">'+(on?"✓":"＋")+'</span><span>'+esc(t)+'</span></button>'}
function mark(key){const d=D(),n=d.marks.indexOf(key);if(n===-1){d.marks.push(key);sfx("clue");notify("단서 수첩에 문장을 담았어.")}else{d.marks.splice(n,1);d.slots=d.slots.map(k=>k===key?null:k);sfx("tap")}save();const btn=document.querySelector('[data-do="mark"][data-v="'+key+'"]');if(btn){btn.classList.toggle("marked",n<0);btn.setAttribute("aria-pressed",n<0);const bookmark=btn.querySelector(".bookmark");if(bookmark)bookmark.textContent=n<0?"✓":"＋"}updateSourceFooter();refreshSide()}
// The question prompt belongs to the student, not Lumi.
let askChoosing=true;
function askFooter(source=sourceIdx){const done=questionDone(),go=source>=0?"source-return":"close",arg=source>=0?source:"";return '<div class="source-nextline">'+(done?'<p class="ask-next" role="status">질문 기록 완료!</p>':!askChoosing?'<p class="ask-next" role="status">사건에 도움이 되는 질문도 해 보자.</p>':"")+hintButton()+'</div><div class="source-actions ask-actions">'+(done?b("조사로 돌아가기 →",go,arg,"gold pulse")+(!askChoosing?b("다른 질문하기","ask-again","","ghost"):""):(!askChoosing?b("다른 질문하기 →","ask-again","","gold pulse"):"")+b("돌아가기",go,arg,"ghost"))+'</div>'}
function updateAskFooter(){if(modalType==="ask")setModalFooter('<div id="ask-footer">'+askFooter()+'</div>')}
function ask(forceChoices=false){const d=D(),m=M(),source=sourceIdx,c=conversations[lvl],last=d.lastQuestion??d.question;askChoosing=forceChoices||!Number.isInteger(last)||!m.q[last];const order=m.q.map((_,i)=>i);if(lvl%3===0)order.push(order.shift());else if(lvl%3===1)order.unshift(order.pop());const conversation=askChoosing?sideLumi(c.intro)+'<p class="ask-choose-label">루미에게 할 질문을 골라 봐.</p><div class="modal-list question-options" aria-label="루미에게 할 질문">'+order.map(i=>'<button class="q-option" data-do="pick-question" data-v="'+i+'">'+esc(m.q[i])+'</button>').join("")+'</div>':'<div class="dialogue-thread"><div class="student-bubble"><strong>나</strong><p>'+esc(m.q[last])+'</p></div><div class="lumi-answer">'+sideLumi(c.replies[last])+'</div></div>';modal('<h2 id="modal-title">루미에게 물어보기</h2>'+conversation+'<details class="custom-question-details"'+(d.customQuestion?' open':'')+'><summary>나만의 질문 기록하기 (선택)</summary><label class="field-label" for="custom-question">내 질문을 수첩에 기록해요.</label><textarea class="custom-question" id="custom-question" placeholder="더 알고 싶은 것을 적어 봐.">'+esc(d.customQuestion||"")+'</textarea></details>',"ask","",'<div id="ask-footer">'+askFooter(source)+'</div>');sourceIdx=source;const inner=$("modal").querySelector(".modal-inner");if(inner)inner.scrollTop=0}
function pickQuestion(i){const d=D();if(!M().q[i])return;d.lastQuestion=i;if(i===M().qa){d.question=i;d.questionUsed=true;sfx("clue");notify("사건에 도움이 되는 질문을 기록했어.")}else{if(!d.questionUsed)d.question=i;sfx("tap")}save();ask()}
function saveQuestion(){const e=$("custom-question");if(e){D().customQuestion=e.value.trim();save();updateAskFooter();notify(D().customQuestion?"내 질문을 수첩에 기록했어.":"더 알고 싶은 것을 적어 봐.")}}
function keyText(k){const [i,j]=String(k).split("-").map(Number);return M().sources[i]?.[3].split("\n")[j]||""}
function keySource(k){return M().sources[Number(String(k).split("-")[0])]?.[1]||""}
function board(){const d=D();if(d.visited.length<3||d.marks.length<R().slots.length){explore();return}d.phase="board";d.slots=R().slots.map((_,i)=>d.slots[i]||null);const filled=R().slots.every((_,i)=>!!d.slots[i]),askNow=filled&&questionDue(d);const selected=d.marks.includes(selectedClue)?selectedClue:null;selectedClue=selected;const cards=d.marks.map(k=>'<button draggable="true" class="evidence-card '+(selected===k?"selected ":"")+(d.slots.includes(k)?"used":"")+'" data-do="select-clue" data-v="'+k+'"><small>⌕ '+esc(keySource(k))+'</small>'+esc(keyText(k))+'</button>').join("");setView("board",'<div class="title-row">'+b("← 현장 조사","explore","","ghost small")+'<div><h1>사건판</h1><p class="muted">'+esc(M().title)+'</p></div><span class="tag">근거 연결</span></div><section class="panel">'+sideLumi(M().task)+'</section><div class="board"><section class="board-side"><div class="row between"><h3>발견한 단서</h3><span class="tag">'+d.marks.length+'개</span></div><p class="mini-info">단서 카드를 누른 후 오른쪽 칸을 누르거나 끌어다 놓아.</p><div class="card-pool">'+cards+'</div>'+b("다른 문장 찾아보기","explore","","ghost block")+'</section><section class="board-side"><h3>사건을 설명하는 근거</h3><div class="slots">'+R().slots.map((s,i)=>'<button class="slot '+(d.slots[i]?"filled":"empty")+(selected?" target":"")+'" data-do="slot" data-v="'+i+'"><small>'+esc(s[0])+'</small>'+(d.slots[i]?'<strong>'+esc(keyText(d.slots[i]))+'</strong>':'<span>＋ 여기에 단서를 연결</span>')+'</button>').join("")+'</div>'+(actionMessage?'<div class="feedback" role="status">'+esc(actionMessage)+'</div>':'')+'<div class="board-tools">'+b("연결 초기화","clear-board","","ghost small")+(askNow?b("루미에게 질문하기 →","ask","","gold pulse"):"")+b("근거 확인하고 현장 해결 →","check-board","",filled&&!askNow?"gold":"ghost")+'</div></section></div>')}
function selectClue(k){selectedClue=selectedClue===k?null:k;actionMessage="";board();if(selectedClue&&window.innerWidth<=620)document.querySelector(".slots")?.scrollIntoView({block:"center",behavior:"smooth"})}
function putSlot(i,key=selectedClue){const d=D();if(!key){d.slots[i]=null}else{if(!d.marks.includes(key))return;d.slots=d.slots.map(k=>k===key?null:k);d.slots[i]=key}selectedClue=null;actionMessage="";sfx("tap");board();if(window.innerWidth<=620&&!D().slots.every(Boolean))document.querySelector(".card-pool")?.scrollIntoView({block:"center",behavior:"smooth"})}
function checkBoard(){const d=D();if(!R().slots.every((_,i)=>d.slots[i])){notify("모든 근거 칸에 단서를 놓아 봐.");return}if(!R().slots.every((s,i)=>s[1].includes(d.slots[i]))){d.errors++;d.boardFailures=(d.boardFailures||0)+1;actionMessage="아직 사건이 설명되지 않아. "+(d.boardFailures>=2?"화면 아래의 힌트로 루미의 도움을 받아 봐.":"각 칸의 뜻과 단서 문장을 다시 비교해 봐. 막히면 힌트를 눌러 봐.");sfx("wrong");board();return}if(questionDue(d)){notify("이 사건에서는 질문도 활용해 보자.");ask();return}actionMessage="";d.phase="action";d.verified=true;sfx("ok");action()}
function action(){const d=D();d.phase="action";d.action=d.action||{};actionStage(false)}
function A(){return practiceIdx>=0?practiceState:D().action}
function activeRule(){return practiceIdx>=0?caseRules[practiceIdx]:R()}
function activeMission(){return practiceIdx>=0?missions[practiceIdx]:M()}
function bodyArt(){const r=regions[activeMission().r];return scene(r.scene)}
function shuffled(n,seed){const a=Array.from({length:n},(_,i)=>i);let x=(seed+137)*113;for(let i=n-1;i>0;i--){x=(x*9301+49297)%233280;let j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(a.every((v,i)=>v===i)&&n>1)[a[0],a[1]]=[a[1],a[0]];return a}
function actionStage(practice){const r=activeRule(),m=activeMission(),a=A();const name=practice?"독서 연습 · "+m.title:m.title;setView(practice?"practice":"action",'<div class="title-row">'+b(practice?"← 연습 선택":"← 사건판",practice?"minigames":"board","","ghost small")+'<div><h1>'+esc(name)+'</h1><p class="muted">'+esc(r.action)+'</p></div><span class="tag">'+(practice?"자유 연습":"현장 해결")+'</span></div><div class="action-layout"><section class="action-space"><img class="action-back" src="'+bodyArt()+'" alt=""><div class="game-body"><div id="action-widget"></div></div></section><aside class="side"><section class="panel stack">'+sideLumi(practice?"배운 내용을 다시 활용해 봐.":m.task)+(practice?"":'<h3>연결한 단서</h3>'+D().slots.map(k=>'<div class="paper"><div class="paper-label">'+esc(keySource(k))+'</div><p style="font-size:17px">'+esc(keyText(k))+'</p></div>').join(""))+'</section>'+(practice?"":'<section class="panel">'+b("다시 자료 읽기","explore","","ghost block")+'</section>')+'</aside></div>');renderAction()}
function renderAction(){const el=$("action-widget");if(!el)return;const r=activeRule(),m=activeMission(),a=A();const k=r.kind;let html="";
if(k==="sequence"){a.order=a.order||[];html='<h2>순서에 맞게 연결해 봐</h2><div class="action-body"><div class="tray">'+(a.order.length?a.order.map((v,i)=>'<button class="tile" data-do="unseq" data-v="'+i+'">'+(i+1)+'. '+esc(r.items[v])+' ×</button>').join(""):'<p>여기에 순서대로 놓아.</p>')+'</div><div class="tile-row">'+shuffled(r.items.length,lvl+1).map(i=>'<button class="tile" data-do="seq" data-v="'+i+'" '+(a.order.includes(i)?"disabled":"")+'>'+esc(r.items[i])+'</button>').join("")+'</div></div>'+b(lvl===0?"봉인 풀기":"연결 작동하기","verify-action","","gold block")}
else if(k==="match"){a.match=a.match||{};const pool=shuffled(r.items.length,lvl+4).filter(i=>a.match[i]===undefined);html='<h2>알맞은 곳에 카드 놓기</h2><p>카드를 고르고 붙일 곳을 눌러.</p><div class="action-body"><div class="tile-row">'+(pool.length?pool.map(i=>'<button class="tile '+(selectedMatch===i?"selected":"")+'" data-do="match-pick" data-v="'+i+'">'+esc(r.items[i])+'</button>').join(""):'<span class="tag">모든 카드 배치 완료</span>')+'</div><div class="tile-row">'+r.labels.map((l,j)=>'<button class="match-target '+(Object.values(a.match).includes(j)?"set":"")+'" data-do="match-put" data-v="'+j+'"><b>'+esc(l)+'</b><div class="match-items">'+Object.entries(a.match).filter(([i,v])=>v===j).map(([i])=>'<span class="chip">'+esc(r.items[i])+'</span>').join("")+'</div></button>').join("")+'</div></div><div class="row">'+b("카드 되돌리기","reset-action","","ghost")+b("연결 완성 →","verify-action","","gold")+'</div>'}
else if(k==="place"){const id=practiceIdx>=0?practiceIdx:lvl,base=id===1?0:id===7?3:6;html='<h2>'+esc(r.action)+'</h2><div class="action-body"><div class="place-grid">'+r.labels.map((l,i)=>'<button class="place-choice illustrated '+(a.place===i?"active":"")+'" data-do="place" data-v="'+i+'"><img src="'+asset("path-"+(base+i)+".webp")+'" alt=""><span class="place-text">'+esc(l)+'</span></button>').join("")+'</div>'+(a.place!==undefined?'<div class="location-preview"><img src="'+asset("path-"+(base+a.place)+".webp")+'" alt="'+esc(r.labels[a.place])+'"><div><div class="tag">현재 장소</div><h3>'+esc(r.labels[a.place])+'</h3>'+b("이곳을 조사하기","place-investigate","","gold block")+'</div></div>':'<p>수첩의 단서를 이용해 갈 곳을 선택해.</p>')+'</div>'}
else if(k==="message"){html='<h2>나래에게 보낼 편지</h2><p>나래의 마음을 이해하고 알맞은 문장을 전해 줘.</p><div class="action-body">'+r.items.map((t,i)=>'<button class="tile" data-do="message-choice" data-v="'+i+'">✉ '+esc(t)+'</button>').join("")+'</div>'}
else if(k==="lever"){html='<h2>멈춘 승강기 조작반</h2><div class="machine stack"><div class="lamp '+(a.power&&a.gear?"blue":"")+'">'+(a.power&&a.gear?"파란 등불":"빨간 등불")+'</div><div class="controls"><button class="'+(a.power?"on":"")+'" data-do="lever" data-v="power"><span class="machine-icon">⏻</span>전원 '+(a.power?"켜짐":"꺼짐")+'</button><button class="'+(a.gear?"on":"")+'" data-do="lever" data-v="gear"><span class="machine-icon">⚙</span>톱니바퀴 '+(a.gear?"연결됨":"분리됨")+'</button><button data-do="lever" data-v="start"><span class="machine-icon">↑</span>출발 단추</button></div></div><p>설명서를 읽은 대로 직접 작동시켜 봐.</p>'}
else if(k==="lens"){const colors=["#b09acb","#d9b357","#75c79b"];html='<h2>별빛 관측 장치</h2><div class="lens-view"><div class="starfield" style="--blur:'+(a.lens===2?"0px":a.lens===0?"3px":"7px")+'">'+[[17,23],[37,31],[61,16],[76,37],[53,56],[19,65],[66,75],[39,83],[87,60]].map(p=>'<b style="left:'+p[0]+'%;top:'+p[1]+'%">✦</b>').join("")+'</div></div><div class="tile-row">'+["보라 렌즈","금색 렌즈","초록 렌즈"].map((n,i)=>'<button class="lens '+(a.lens===i?"active":"")+'" data-do="lens" data-v="'+i+'"><span class="lens-disc" style="--lens:'+colors[i]+'"></span>'+n+'</button>').join("")+'</div><p>렌즈를 바꾸어 별빛이 어떻게 보이는지 살펴봐.</p>'+b("이 렌즈로 관측하기","verify-action","","gold block")}
else if(k==="build"){html='<h2>광장 설계</h2><p>쉼터를 지을 자리를 선택해 봐. 나무와 지붕 있는 쉼터를 모두 생각해야 해.</p><div class="build-map">'+["오래된 나무","나무 옆 빈 공간","사람들이 다니는 길"].map((n,i)=>'<button class="build-cell '+(a.place===i?"placed":"")+'" data-do="build" data-v="'+i+'"><b>'+(a.place===i?"🏠":["🌳","◌","↔"][i])+'</b>'+esc(n)+'</button>').join("")+'</div>'+b("쉼터 짓기","verify-action","","gold block")}
else if(k==="mirror"){a.clean=Math.min(100,a.clean||0);a.angle=a.angle??-55;html='<h2>기록 거울 되살리기</h2><div class="mirror" id="mirror" style="--blur:'+((100-a.clean)*.045)+'px;--angle:'+a.angle+'deg"><div class="mirror-text">이야기 ✦</div><div class="beam"></div><div class="dust" style="opacity:'+(1-a.clean/100)+'" aria-label="거울을 문질러 닦기"></div></div><div class="row between"><span class="tag">먼지 닦기 '+Math.round(a.clean)+'%</span>'+b("천으로 닦기","wipe","","ghost small")+'</div><label for="angle">별빛 방향 맞추기</label><input id="angle" type="range" min="-60" max="60" step="5" value="'+a.angle+'" style="width:100%;accent-color:#f4c978;min-height:35px" '+(a.clean<100?"disabled":"")+'><p>먼지를 깨끗이 닦고 빛이 수평이 되게 방향을 맞춰 봐.</p>'+b("글자가 돌아오는지 확인","verify-action","","gold block")}
el.innerHTML=html+(actionMessage?'<div class="feedback '+(actionGood?"ok":"")+'" role="status">'+esc(actionMessage)+'</div>':'');save();syncGameActions()}
function fail(msg){if(practiceIdx<0)D().errors++;const a=A();a.failures=(a.failures||0)+1;actionGood=false;actionMessage=msg+(a.failures>=2?" 막히면 화면 아래의 힌트를 눌러 봐.":"");sfx("wrong");renderAction()}
function succeed(){if(practiceIdx>=0){const id=practiceIdx,earned=!S.practice[id];S.practice[id]=true;if(earned)S.shards++;practiceIdx=-1;practiceState=null;selectedMatch=null;actionMessage="";sfx("ok");save();minigames();modal('<h2 id="modal-title">연습 성공! ✦</h2><p>'+(earned?"별빛 조각을 하나 얻었어. 도서관을 꾸며 보자.":"읽기 방법을 다시 익혔어!")+'</p>',"practice","",'<div class="source-actions">'+b("연습 더 하기","minigames","","gold")+b("도서관 가기","library","","ghost")+'</div>');return}const d=D();d.actionDone=true;actionMessage="";sfx("ok");if(M().reflect){d.phase="reflect";reflection()}else finish()}
function verifyAction(){const r=activeRule(),a=A(),kind=r.kind;let ok=false;
if(kind==="sequence"){if((a.order||[]).length!==r.items.length){notify("모든 카드를 순서대로 연결해 봐.");return}ok=r.order.every((v,i)=>a.order[i]===v)}
if(kind==="match"){if(Object.keys(a.match||{}).length!==r.items.length){notify("모든 카드를 알맞은 곳에 배치해 봐.");return}ok=r.match.every((v,i)=>a.match[i]===v)}
if(kind==="lens")ok=a.lens===2;
if(kind==="build")ok=a.place===1;
if(kind==="mirror")ok=a.clean>=100&&Math.abs(a.angle)<=5;
if(ok){succeed();return}
fail(r.wrong||(kind==="build"?"주민들이 걱정해. 나무를 지키고 길을 막지 않는 자리를 찾아 봐.":kind==="lens"?"별이 흐릿해. 깨끗하고 가운데가 두꺼운 렌즈인지 다시 확인해.":kind==="mirror"?"거울을 더 닦거나 별빛 방향을 다시 맞춰 봐.":kind==="sequence"?"장치가 아직 움직이지 않아. 글에서 먼저 일어난 일과 나중에 일어난 일을 확인해 봐.":"몇 개의 연결이 아직 어울리지 않아. 글의 내용과 다시 비교해 봐."))}
function actionClick(act,v){const a=A(),r=activeRule();actionMessage="";actionGood=false;
if(act==="seq"){if(!a.order.includes(v))a.order.push(v)}
if(act==="unseq")a.order.splice(v,1);
if(act==="match-pick"){selectedMatch=selectedMatch===v?null:v;renderAction();return}
if(act==="match-put"){if(selectedMatch===null){notify("먼저 위에서 카드를 골라 줘.");return}a.match[selectedMatch]=v;selectedMatch=null}
if(act==="reset-action"){a.order=[];a.match={};selectedMatch=null}
if(act==="place"){a.place=v}
if(act==="place-investigate"){if(a.place===r.good){succeed();return}fail(r.wrong);return}
if(act==="message-choice"){if(v===r.good){succeed();return}fail(r.wrong);return}
if(act==="lens"){a.lens=v;actionMessage=v===2?"별빛이 선명하게 보여!":v===0?"별빛이 흐릿하게 보여.":"먼지 사이로 흐릿한 별빛이 보여.";actionGood=v===2}
if(act==="build"){a.place=v}
if(act==="lever"){if(v==="power"){a.power=!a.power;if(!a.power)a.gear=false}else if(v==="gear"){if(!a.power){fail("전원이 꺼져 있어. 설명서의 첫 단계부터 확인해 봐.");return}a.gear=!a.gear}else if(v==="start"){if(a.power&&a.gear){succeed();return}fail("빨간 등불이 켜져 있어. 출발할 준비가 아직 되지 않았어.");return}}
if(act==="wipe"){a.clean=Math.min(100,(a.clean||0)+25);if(a.clean===100){actionMessage="먼지가 모두 사라졌어! 빛의 방향을 맞춰 봐.";actionGood=true}}
sfx("tap");renderAction()}
function reflection(){D().phase="reflect";const m=M(),d=D();setView("reflect",'<div class="title-row"><div><span class="tag">읽고 생각 나누기</span><h1>'+esc(m.title)+'</h1></div>'+b("← 자료 보기","explore","","ghost small")+'</div><div class="reflection panel stack">'+sideLumi(m.reflectPrompt)+'<section class="paper"><h3>나의 생각</h3>'+m.reflect.map((s,i)=>'<button class="choice '+(d.reflection===i?"on":"")+'" data-do="reflect-choice" data-v="'+i+'">'+esc(s)+'</button>').join("")+'<label class="field-label" for="reason">그렇게 생각한 까닭</label><textarea id="reason" placeholder="글의 표현이나 내 경험을 떠올리며 적어 봐.">'+esc(d.reason||"")+'</textarea></section>'+b("나의 생각을 남기고 사건 해결 →","finish","","gold block")+'<p class="muted">감상과 생각에는 하나의 정답이 없어.</p></div>')}
function finish(){const d=D();if(!d.actionDone&&!d.completed)return;if(M().reflect&&(d.reflection===null||d.reflection===undefined||!(d.reason||"").trim())){notify("나의 생각과 그 까닭을 적어 줘.");return}if(!d.completed){d.completed=true;d.phase="done";S.shards++;sfx("ok")}save();result()}
function result(){const m=M(),d=D(),r=region(),last=lvl===14,regionDone=regionCases(m.r).every(i=>S.records[i]?.completed);setView("result",'<div class="case-result"><img class="world-bg" src="'+scene(r.scene)+'" alt="빛을 되찾은 '+esc(r.title)+'"><div class="confetti">'+Array.from({length:15},(_,i)=>'<i style="--x:'+((i*37+7)%100)+'%;--s:'+(12+i%3*6)+'px;--delay:'+((i%6)*.5)+'s">✦</i>').join("")+'</div><div class="result-inner"><div class="gem">✦</div><h1>'+(last?"별빛 도서관 완전 복원!":"사건 해결!")+'</h1><p>'+esc(m.reward)+'</p><p style="color:#f0d8a0">'+(regionDone?esc(r.reward)+" 복원 완료 · ":"")+'되찾은 별빛 조각 ✦</p><div class="row" style="justify-content:center;margin-top:19px">'+b(last?"나의 도서관 가기":"다음 사건으로 →",last?"library":"start",last?"":Math.min(lvl+1,14),"gold pulse")+b("세상 지도","home","","ghost")+b("기록 보기","record",lvl,"ghost")+'</div></div></div>')}
function notebook(){const cards=missions.map((m,i)=>{const d=S.records[i];return '<button class="record-card" data-do="record" data-v="'+i+'" '+(!d?.visited?.length&&!d?.completed?"disabled":"")+'><span class="tag">'+(i+1)+'차시 · '+esc(regions[m.r].title)+'</span><h3>'+esc(m.title)+'</h3><p>'+esc(m.goal)+'</p><span class="stat">'+(d?.completed?"✓ 해결 완료":d?"⌕ 조사 중":"아직 기록 없음")+'</span></button>'}).join("");setView("notebook",'<div class="title-row"><div><h1>탐정 수첩</h1><p class="muted">발견한 문장과 나의 생각이 기록돼.</p></div>'+b("학습 기록 저장","export","","ghost")+'</div><div class="notebook-grid">'+cards+'</div>')}
function recordView(i){const m=missions[i],d=S.records[i];if(!d){notify("아직 조사하지 않았어.");return}const lines=(d.marks||[]).map(k=>{const [j,n]=k.split("-").map(Number);return m.sources[j]?.[3].split("\n")[n]}).filter(Boolean);modal('<h2 id="modal-title">'+esc(m.title)+'</h2><p>'+esc(m.goal)+'</p><div class="paper stack" style="margin:15px 0"><h3>발견한 단서</h3>'+(lines.length?lines.map(t=>'<p>• '+esc(t)+'</p>').join(""):'<p>아직 표시한 문장이 없어.</p>')+(d.completed?'<h3>해결 기록</h3><p>'+esc(m.why)+'</p>':'')+(d.questionUsed?'<h3>도움이 된 질문</h3><p>'+esc(m.q[d.question]||"질문을 활용했어요.")+'</p>':'')+(d.customQuestion?'<h3>내 질문</h3><p>'+esc(d.customQuestion)+'</p>':'')+(d.reason?'<h3>나의 생각</h3><p>'+esc(m.reflect?.[d.reflection]||"")+'</p><p>'+esc(d.reason)+'</p>':'')+'</div>',"record","",b("닫기","close","","gold block"))}
function exportRecords(){let rows=[["차시","사건","학습 목표","해결 여부","질문","내 질문","감상과 까닭","발견 문장"]];missions.forEach((m,i)=>{const d=S.records[i]||{};let clues=(d.marks||[]).map(k=>{let [a,j]=k.split("-").map(Number);return m.sources[a]?.[3].split("\n")[j]}).filter(Boolean).join(" / ");rows.push([i+1,m.title,m.goal,d.completed?"완료":"미완료",d.questionUsed?m.q[d.question]:"",d.customQuestion||"",d.reason||"",clues])});const csv="\ufeff"+rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");const u=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="별빛도서관-학습기록.csv";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);notify("학습 기록을 저장했어.")}
function library(){const owned=S.owned||[],sceneId=S.decorScene||0;setView("library",'<div class="title-row"><div><h1>나만의 별빛 도서관</h1><p class="muted">되찾은 이야기 조각으로 도서관을 꾸며 보자.</p></div><span class="tag">✦ '+S.shards+' 조각</span></div><div class="library-layout"><div><div class="library-scene" id="library-scene"><img class="world-bg" src="'+scene(sceneId)+'" alt="도서관 전시 공간">'+S.decor.map((p,i)=>decorHTML(p,i)).join("")+'</div><p class="mini-info">장식을 눌러 선택하고 끌어 옮겨. 장식을 고른 뒤 빈 곳을 누르면 놓을 수 있어.</p></div><aside class="side"><section class="panel stack"><h2>장식 보관함</h2><div class="decor-shop">'+decorDefs.map((d,i)=>'<button class="'+(owned.includes(i)?"owned":"")+'" data-do="decor-buy" data-v="'+i+'">'+decorImage(i)+'<span>'+esc(d.name)+'</span><small>'+ (owned.includes(i)?"놓기":"✦ "+d.cost+" 조각")+'</small></button>').join("")+'</div><div class="row">'+b("선택 장식 회수","decor-remove","","ghost small")+b("장식 크기 +","decor-size",1,"ghost small")+b("장식 크기 −","decor-size",-1,"ghost small")+'</div></section><section class="panel"><h2>복원한 이야기 공간</h2><div class="clue-meter" style="grid-template-columns:repeat(3,1fr)">'+regions.slice(0,6).map((r,i)=>'<button data-do="decor-scene" data-v="'+r.scene+'" '+(i!==0&&countRegion(i)!==regionCases(i).length?"disabled":"")+' class="'+(sceneId===r.scene?"done":"")+'">'+esc(r.title)+'</button>').join("")+'</div></section></aside></div>')}
function decorImage(i){return '<img src="'+asset("decor-"+i+".webp")+'" alt="" onerror="this.style.display=\'none\'">'}
function decorHTML(p,i){return '<button class="decor-item '+(decorSelection===i?"selected":"")+'" data-decor="'+i+'" aria-label="'+esc(decorDefs[p.id]?.name||"장식")+'" style="left:'+p.x+'%;top:'+p.y+'%;--w:'+p.w+'%;--z:'+Math.round(p.y)+'">'+decorImage(p.id)+'</button>'}
function buyDecor(i){if(!S.owned.includes(i)){if(S.shards<decorDefs[i].cost){notify("사건을 해결해 별빛 조각을 더 모아 줘.");return}S.shards-=decorDefs[i].cost;S.owned.push(i);sfx("ok")}if(S.decor.length>=30){notify("장식은 30개까지 놓을 수 있어.");return}S.decor.push({id:i,x:50+(S.decor.length%3-1)*9,y:78+(S.decor.length%4)*3,w:decorDefs[i].scale});decorSelection=S.decor.length-1;save();library()}
function minigames(){const ids=[3,6,8,10,12,13].filter(i=>S.records[i]?.completed);setView("minigames",'<div class="title-row"><div><h1>독서 연습실</h1><p class="muted">먼저 끝난 탐정은 해결했던 사건의 장치를 다시 연습할 수 있어.</p></div><span class="tag">✦ '+S.shards+' 조각</span></div>'+(ids.length?'<div class="practice-grid">'+ids.map(i=>'<button class="practice-card" data-do="practice" data-v="'+i+'"><img src="'+scene(regions[missions[i].r].scene)+'" alt=""><h3>'+esc(missions[i].title)+'</h3><p>'+esc(caseRules[i].action)+'</p><span class="tag">'+(S.practice[i]?"연습 완료 · 다시 하기":"첫 성공 보상 ✦")+'</span></button>').join("")+'</div>':'<section class="panel stack">'+sideLumi("사건을 해결할수록 연습실에 장치가 생겨. 먼저 이야기 마을까지 탐험해 봐.")+b("사건 조사하기","resume","","gold")+'</section>'))}
function practice(i){practiceIdx=i;practiceState={};selectedMatch=null;actionMessage="";actionGood=false;actionStage(true)}
function guide(){modal('<h2 id="modal-title">게임 설명</h2><h3>탐정 루미와 이야기 복원</h3><p>빛나는 장소를 눌러 글을 읽고, 사건과 관련 있는 문장을 수첩에 담아요. 사건판에서 알맞은 근거 칸에 연결하면 현장에서 장치를 작동할 수 있어요.</p><div class="modal-list"><div class="paper"><h3>학생용 조작</h3><p>• 장소: 클릭·터치, 키보드 방향키로 루미 이동<br>• 단서: 문장을 눌러 담기, 사건판 카드와 칸을 차례로 누르거나 끌어 놓기<br>• 장치: 사건에 맞는 조작과 관찰로 해결하기</p></div><div class="paper"><h3>선생님용 수업 활용</h3><p>4학년 국어 2학기 4단원. 시와 이야기 감상, 읽기 전·중·후 질문, 설명하는 글과 의견을 제시하는 글을 근거와 함께 읽는 15차시를 지원합니다. 학생들의 다양한 감상과 질문은 자동 채점하지 않으며, 기록 수첩에서 학습 내용을 확인하거나 CSV로 저장할 수 있습니다.</p></div><div class="paper"><h3>알아 두기</h3><p>진행, 질문, 감상, 장식은 사용한 브라우저에 저장돼요. 기기 간에 자동 공유되지 않아요. 막히면 힌트 버튼으로 루미의 도움을 받아요. 일찍 끝나면 연습실과 도서관 꾸미기를 이용해요.</p></div></div>',"guide","",b("탐험으로 돌아가기","close","","gold block"))}
function pause(){paused=true;music();modal('<h2 id="modal-title">잠시 쉬어 갈까?</h2><div class="stack">'+b("배경음악 "+(S.sound?"끄기":"켜기"),"music","","ghost block")+b("게임 첫 화면","home","","ghost block")+'<button class="btn ghost block" data-do="hub">배움 놀이터로 이동</button>'+b("처음부터 새로 시작","reset-confirm","","ghost block")+'</div>',"pause","",b("이어서 하기","close","","gold block"))}
function confirmReset(){modal('<h2 id="modal-title">새로운 탐험을 시작할까요?</h2><p>이 개선본의 사건, 수첩, 장식 기록이 삭제돼요. 기존 버전 저장 기록은 그대로 남아요.</p>',"reset","",'<div class="source-actions">'+b("취소","pause","","ghost")+b("새로 시작","reset","","gold")+'</div>')}
function reset(){S=fresh();lvl=0;practiceIdx=-1;paused=false;save();closeModal();music();home()}
document.addEventListener("click",e=>{const btn=e.target.closest("[data-do]");if(!btn||btn.disabled)return;lastActivity=Date.now();if(!started){started=true;music()}const act=btn.dataset.do,raw=btn.dataset.v??"",v=Number(raw);if(!["mark","pick-question","check-board","verify-action","place","message-choice","lever","lens","build","wipe"].includes(act))sfx("tap");
if(act==="home"){closeModal();practiceIdx=-1;home()}
else if(act==="resume"){closeModal();begin(unlocked(lvl)&&!S.records[lvl]?.completed?lvl:nextIndex())}
else if(act==="region"){closeModal();regionPage(v)}
else if(act==="start"){closeModal();begin(v)}
else if(act==="visit")visit(v)
else if(act==="mark")mark(raw)
else if(act==="close"){closeModal()}
else if(act==="source-return"){closeModal();openSource(v)}
else if(act==="source-page")showSourcePage(v,true)
else if(act==="hint")openHint()
else if(act==="hint-more"&&hintContext){hintContext.tier=Math.min(2,hintContext.tier+1);renderHint()}
else if(act==="hint-other"&&hintContext){hintContext.slot=(hintContext.slot+1)%R().slots.length;hintContext.tier=0;renderHint()}
else if(act==="hint-source")showHintSource(v)
else if(act==="hint-question"){closeHint(false);ask(true)}
else if(act==="ask")ask()
else if(act==="ask-again")ask(true)
else if(act==="pick-question")pickQuestion(v)
else if(act==="save-question")saveQuestion()
else if(act==="explore"){closeModal();selectedClue=null;actionMessage="";explore()}
else if(act==="board"){closeModal();actionMessage="";board()}
else if(act==="select-clue")selectClue(raw)
else if(act==="slot")putSlot(v)
else if(act==="clear-board"){D().slots=[];selectedClue=null;actionMessage="";board()}
else if(act==="check-board")checkBoard()
else if(act==="verify-action")verifyAction()
else if(["seq","unseq","match-pick","match-put","reset-action","place","place-investigate","message-choice","lens","build","wipe"].includes(act))actionClick(act,v)
else if(act==="lever")actionClick(act,raw)
else if(act==="reflect-choice"){const r=$("reason");if(r)D().reason=r.value;D().reflection=v;save();document.querySelectorAll("[data-do=reflect-choice]").forEach(x=>x.classList.toggle("on",+x.dataset.v===v))}
else if(act==="finish"){if($("reason"))D().reason=$("reason").value.trim();finish()}
else if(act==="notebook"){closeModal();practiceIdx=-1;notebook()}
else if(act==="record")recordView(v)
else if(act==="export")exportRecords()
else if(act==="library"){closeModal();practiceIdx=-1;library()}
else if(act==="decor-buy")buyDecor(v)
else if(act==="decor-remove"){if(decorSelection<0||!S.decor[decorSelection]){notify("회수할 장식을 먼저 골라 줘.");return}S.decor.splice(decorSelection,1);decorSelection=-1;library()}
else if(act==="decor-size"){const p=S.decor[decorSelection];if(!p){notify("크기를 바꿀 장식을 골라 줘.");return}p.w=Math.max(9,Math.min(38,p.w+v*3));library()}
else if(act==="decor-scene"){S.decorScene=v;save();library()}
else if(act==="minigames"){closeModal();practiceIdx=-1;minigames()}
else if(act==="practice")practice(v)
else if(act==="guide"){if(window.BaeumGuide)window.BaeumGuide.open();else guide()}
else if(act==="pause"){if(window.BaeumMenu)window.BaeumMenu.open();else pause()}
else if(act==="music"){S.sound=!S.sound;save();music();pause()}
else if(act==="fullscreen"){if(window.BaeumMenu){window.BaeumMenu.full()}else if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.().catch(()=>notify("이 기기는 전체화면 기능을 지원하지 않을 수 있어."))}
else if(act==="reset-confirm")confirmReset()
else if(act==="reset")reset()
else if(act==="hub")location.href="https://ainoia.github.io/games/";
});
document.addEventListener("input",e=>{if(e.target.id==="reason"){D().reason=e.target.value;save()}else if(e.target.id==="custom-question"){D().customQuestion=e.target.value;save();updateAskFooter()}else if(e.target.id==="angle"&&["action","practice"].includes(view)){A().angle=+e.target.value;$("mirror")?.style.setProperty("--angle",A().angle+"deg");save()}});
document.addEventListener("pointerdown",e=>{if(!started){started=true;music()}if(e.target.closest(".hotspot")||e.target.closest("button"))return;lastActivity=Date.now();if(view==="library"&&e.target.closest("#library-scene")&&decorSelection>=0&&S.decor[decorSelection]&&!e.target.closest("[data-decor]")){const box=$("library-scene").getBoundingClientRect(),p=S.decor[decorSelection];p.x=Math.max(7,Math.min(93,(e.clientX-box.left)/box.width*100));p.y=Math.max(25,Math.min(98,(e.clientY-box.top)/box.height*100));library();return}if(view==="explore"&&e.target.closest("#world")&&$("modal").hidden){const box=$("world").getBoundingClientRect();moveTo((e.clientX-box.left)/box.width*100,(e.clientY-box.top)/box.height*100)}if(e.target.closest(".dust")&&["action","practice"].includes(view)){mirrorPointer={id:e.pointerId,x:e.clientX,y:e.clientY};e.target.setPointerCapture?.(e.pointerId);e.preventDefault()}})
document.addEventListener("pointermove",e=>{if(mirrorPointer?.id===e.pointerId){const a=A(),dist=Math.hypot(e.clientX-mirrorPointer.x,e.clientY-mirrorPointer.y);a.clean=Math.min(100,(a.clean||0)+dist/6);mirrorPointer.x=e.clientX;mirrorPointer.y=e.clientY;const m=$("mirror");if(m){m.style.setProperty("--blur",(100-a.clean)*.045+"px");m.querySelector(".dust").style.opacity=1-a.clean/100}}if(decorMoving?.id===e.pointerId){const p=S.decor[decorMoving.i],node=document.querySelector('[data-decor="'+decorMoving.i+'"]'),box=$("library-scene")?.getBoundingClientRect();if(!p||!box||!node)return;p.x=Math.max(7,Math.min(93,(e.clientX-box.left)/box.width*100+decorMoving.dx));p.y=Math.max(25,Math.min(98,(e.clientY-box.top)/box.height*100+decorMoving.dy));node.style.left=p.x+"%";node.style.top=p.y+"%";node.style.setProperty("--z",Math.round(p.y));e.preventDefault()}})
document.addEventListener("pointerdown",e=>{const node=e.target.closest("[data-decor]");if(node&&view==="library"){e.preventDefault();const i=+node.dataset.decor,p=S.decor[i],box=$("library-scene").getBoundingClientRect();decorSelection=i;document.querySelectorAll(".decor-item").forEach(x=>x.classList.toggle("selected",x===node));decorMoving={id:e.pointerId,i,dx:p.x-(e.clientX-box.left)/box.width*100,dy:p.y-(e.clientY-box.top)/box.height*100};node.setPointerCapture?.(e.pointerId)}});
function endPointer(e){if(mirrorPointer?.id===e.pointerId){mirrorPointer=null;save();renderAction()}if(decorMoving?.id===e.pointerId){decorMoving=null;save()}}
document.addEventListener("pointerup",endPointer);document.addEventListener("pointercancel",endPointer);
document.addEventListener("dragstart",e=>{const c=e.target.closest("[data-do=select-clue]");if(c){e.dataTransfer.setData("text/plain",c.dataset.v);e.dataTransfer.effectAllowed="move"}});document.addEventListener("dragover",e=>{if(e.target.closest("[data-do=slot]"))e.preventDefault()});document.addEventListener("drop",e=>{const t=e.target.closest("[data-do=slot]");if(t){e.preventDefault();putSlot(+t.dataset.v,e.dataTransfer.getData("text/plain"))}});
document.addEventListener("keydown",e=>{if(!started){started=true;music()}if(e.key==="Escape"&&!$("modal").hidden){closeModal();return}if((e.key==="Enter"||e.key===" ")&&e.target?.matches?.(".inline-line")){e.preventDefault();e.target.click();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","w","a","s","d"].includes(e.key)||view!=="explore"||!$("modal").hidden||["INPUT","TEXTAREA","BUTTON","SELECT"].includes(document.activeElement?.tagName))return;e.preventDefault();const x=player.x,y=player.y;if(["ArrowLeft","a"].includes(e.key))moveTo(x-6,y);if(["ArrowRight","d"].includes(e.key))moveTo(x+6,y);if(["ArrowUp","w"].includes(e.key))moveTo(x,y-6);if(["ArrowDown","s"].includes(e.key))moveTo(x,y+6);if(e.key==="Enter"||e.key===" "){const ps=regionPoints[M().r],nearest=ps.map((p,i)=>[i,Math.hypot(p[0]-x,p[1]+12-y)]).sort((a,b)=>a[1]-b[1])[0];visit(nearest[0])}});
document.addEventListener("visibilitychange",music);
window.addEventListener?.("resize",()=>{measureBottomShelf();if(modalType==="source")layoutSourceSurface()});
if(typeof ResizeObserver==="function"&&$("bottom-shell"))new ResizeObserver(measureBottomShelf).observe($("bottom-shell"));
setInterval(()=>{if(view==="explore"&&$("modal").hidden&&Date.now()-lastActivity>22000){const d=D();const tip=document.querySelector(".inspect-tip");if(tip)tip.textContent=questionPrimary(d)?"루미에게 질문해 사건을 알아보자!":d.visited.length<3?"아직 조사하지 않은 빛나는 장소를 눌러 봐.":D().marks.length<R().slots.length?"자료에서 중요한 문장을 눌러 단서를 더 모아 봐.":"화면 아래의 사건판 버튼을 눌러 단서를 연결해!";lastActivity=Date.now()}},4000);
window.__baeumPlayOwnMusic=()=>{started=true;music()};window.__baeumGameKey="starlight-library";window.__baeumMulti=()=>false;
// Shared pause menu controls the existing approved game's music and progress.
let sharedSoundBtn=null;
function labelSharedSound(){if(sharedSoundBtn)sharedSoundBtn.setLabel("배경음악 "+(S.sound?"끄기":"켜기"))}
function addSharedControls(){if(!window.BaeumMenu||sharedSoundBtn)return;
 sharedSoundBtn=window.BaeumMenu.add("",()=>{S.sound=!S.sound;save();labelSharedSound();music()},"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0");
 labelSharedSound();window.BaeumMenu.add("처음부터 새로 시작",(_b,hide)=>{hide();confirmReset()});
}
window.addEventListener("baeum-menu-ready",addSharedControls);
window.addEventListener("baeum-menu-open",()=>{paused=true;labelSharedSound();music()});
window.addEventListener("baeum-menu-close",()=>{paused=false;music()});
window.addEventListener("baeum-menu-leave",()=>{paused=true;music();save()});
window.addEventListener("baeum-guide-open",()=>{paused=true;music()});
window.addEventListener("baeum-guide-close",()=>{paused=false;music()});
addSharedControls();
save();home();
