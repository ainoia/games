/* Route-building railway puzzle. All letter records remain in game.js. */
const RP_NAMES=['중앙 우체국','숲길 분기점','강변 분기점','언덕 분기점','꽃길 분기점','중앙 분기점'];
const RP_ART=['station-central','station-playground','station-sun','station-wind','station-flower','switch-lever'];
const RP_MAPS=[
 {name:'말풍선 마을 · 순환선',tip:'바깥 순환선과 중앙 지름길을 비교해요.',pos:[[.5,.87],[.19,.24],[.81,.24],[.81,.65],[.19,.65],[.5,.47]],edges:[[0,4,'rail'],[4,1,'tunnel'],[1,2,'rail'],[2,3,'rail'],[3,0,'rail'],[0,5,'rail'],[5,1,'rail'],[5,2,'bridge'],[5,3,'tunnel'],[5,4,'rail']],costs:[1,2,0,1,2,0,2,2,3,1],budget:6,unlock:[7,8]},
 {name:'와글와글 대화방 역 · 갈림길 노선',tip:'갈라진 길을 오가거나 다리로 이어 보세요.',pos:[[.5,.88],[.20,.23],[.80,.23],[.80,.64],[.20,.64],[.5,.48]],edges:[[0,5,'rail'],[5,4,'rail'],[4,1,'rail'],[1,2,'bridge'],[2,3,'rail'],[5,3,'rail'],[5,1,'tunnel'],[0,3,'rail'],[0,4,'rail']],costs:[0,1,1,3,1,1,3,2,2],budget:6,unlock:[3,6]},
 {name:'편지 봉투 마을 · 다리와 터널 노선',tip:'비싼 다리와 터널 대신 기존 선로를 활용해요.',pos:[[.18,.88],[.19,.25],[.80,.22],[.81,.68],[.19,.58],[.51,.48]],edges:[[0,4,'rail'],[4,1,'bridge'],[1,5,'tunnel'],[5,2,'bridge'],[2,3,'rail'],[3,0,'tunnel'],[4,5,'rail'],[5,3,'rail'],[1,2,'rail']],costs:[1,3,2,3,0,3,0,1,2],budget:8,unlock:[3,5]},
 {name:'마음 역 · 편지 한 통의 길',tip:'마음 우편함으로 가는 두 길 중 자재와 거리를 비교해요.',pos:[[.5,.88],[.5,.23],[.81,.43],[.80,.75],[.20,.75],[.19,.43]],edges:[[0,4,'rail'],[4,5,'tunnel'],[5,1,'rail'],[0,3,'rail'],[3,2,'bridge'],[2,1,'rail'],[4,3,'rail'],[5,2,'tunnel']],costs:[1,2,1,2,3,0,2,3],budget:5,unlock:[4,7]}
];
const RP_IMG={};['rail-terrain','travel-loco-side','travel-loco-iso','travel-loco-front','travel-car-side','travel-car-iso','loco-rear-iso','loco-rear','mail-car-rear-iso','mail-car-end','bridge','tunnel','switch-lever','mailbox',...RP_ART].forEach(n=>{if(!RP_IMG[n]){let im=new Image();im.src='art/'+n+'.webp';RP_IMG[n]=im;im.onload=()=>{if(typeof view!=='undefined'&&view==='rail')drawRails()}}});
const rpName=i=>i===0?RP_NAMES[0]:i===5?RP_NAMES[5]:DESTS[i-1]?.stop||RP_NAMES[i];
const rpEdge=(a,b)=>train.edges.findIndex(([x,y])=>x===a&&y===b||x===b&&y===a);
const rpProgress=()=>S.railProgress||(S.railProgress={runs:0,best:null,practice:0});
const rpEnd=()=>train.route[train.route.length-1];
const rpUsed=()=>[...new Set(train.route.slice(1).map((n,i)=>rpEdge(train.route[i],n)))];
const rpSpent=()=>rpUsed().reduce((s,e)=>s+train.costs[e],0);
const rpLeft=()=>train.budget-rpSpent();
const rpCost=e=>rpUsed().includes(e)?0:train.costs[e];
const rpPlanned=()=>train.cargo.filter(i=>train.route.includes(i+1));
const rpReady=()=>rpEnd()===0&&rpPlanned().length===train.cargo.length&&train.route.length>1;
const remaining=()=>train?train.cargo.filter(i=>!train.sent.includes(i)):[];
function rpMake(seed,level,d=district(),practice=false){
 const M=RP_MAPS[d]||RP_MAPS[0],costs=M.costs.slice();
 if(level>=1)costs[M.unlock[0]]=0;
 if(level>=3)costs[M.unlock[1]]=0;
 // Practice varies a single ordinary construction cost, while preserving a feasible budget.
 let budget=M.budget;
 if(practice){const options=M.edges.flatMap((e,i)=>e[2]==='rail'&&costs[i]>0?[i]:[]);if(options.length){const i=options[seed%options.length];costs[i]++;budget++}}
 return {name:M.name,tip:M.tip,pos:M.pos,edges:M.edges,costs,budget};
}
function rpOptimal(T){
 // Breadth-first over position, visited destinations and repaired rail segments.
 const all=T.cargo.reduce((m,i)=>m|1<<i,0),seen=new Set(['0,0,0']),q=[[0,0,0,0,0]];
 for(let k=0;k<q.length;k++){
  const [p,vis,mask,spent,dist]=q[k];if(p===0&&vis===all&&dist)return dist;
  for(let e=0;e<T.edges.length;e++){const [a,b]=T.edges[e];const n=p===a?b:p===b?a:-1;if(n<0)continue;const nm=mask|1<<e,ns=spent+((mask&1<<e)?0:T.costs[e]);if(ns>T.budget)continue;const nv=vis|(n>=1&&n<=4?all&(1<<(n-1)):0),key=n+','+nv+','+nm;if(!seen.has(key)){seen.add(key);q.push([n,nv,nm,ns,dist+1])}}
 }
 return 0;
}
function depart(practice=false){
 const cargo=practice?DESTS.map((_,i)=>i):loaded();
 if(!cargo.length){toast('발송 대기 선반에서 우편물을 실어 주세요.');return}
 const progress=rpProgress(),seed=practice?Math.floor(Math.random()*100):district()*11+(S.voyages||0)+cargo.reduce((a,b)=>a+b,0);
 train={practice,cargo,sent:[],route:[0],...rpMake(seed,progress.runs||0,district(),practice),phase:'plan',step:0,t:0,feedback:RP_MAPS[district()].tip+' 이어진 역을 눌러 선로를 연결해요.'};
 train.best=rpOptimal(train);navigate('rail');
}
function rpAdd(n){
 if(!train||train.phase!=='plan')return;
 const e=rpEdge(rpEnd(),n);if(e<0){toast('현재 위치에서 이어진 선로의 끝점을 골라요.');return}
 if(train.route.length>=25){toast('노선이 너무 길어요. 직전 연결을 취소하거나 새로 설계해요.');return}
 const cost=rpCost(e);if(cost>rpLeft()){toast('자재가 부족해요. 직전 연결을 취소하거나 다른 길을 찾아요.');return}
 train.route.push(n);train.feedback=rpReady()?'모든 배달 역과 우체국이 연결됐어요! 열차를 출발시켜요.':n>=1&&n<=4&&train.cargo.includes(n-1)?rpName(n)+'의 배달 경로를 연결했어요.':cost?'선로를 연결했어요! 다음 길을 골라요.':'기존 선로를 따라 다음 지점으로 이어 가요.';
 if(rpPlanned().length===train.cargo.length&&!rpReady())train.feedback='모든 목적지를 지났어요. 이제 중앙 우체국까지 이어 주세요.';
 if(cost)sound('ok');render();
}
function rpUndo(reset=false){if(!train||train.phase!=='plan')return;if(reset)train.route=[0];else if(train.route.length>1)train.route.pop();train.feedback='노선을 다시 연결해요. 취소한 선로 자재는 돌려받았어요.';render()}
function rpStart(){if(!train||!rpReady()||train.phase!=='plan')return;train.phase='travel';train.step=0;train.t=0;train.feedback='마음 배달 열차 출발!';lastFrame=0;sound('arrive');render();window.scrollTo({top:0,behavior:"instant"})}
function rpPause(){if(train?.phase==='travel'){train.phase='paused';train.feedback='운행을 잠시 멈췄어요.';render();window.scrollTo({top:0,behavior:"instant"})}}
function rpContinue(){if(!train||!['pause','paused','reaction'].includes(train.phase))return;train.phase='travel';train.reaction=null;lastFrame=0;train.feedback='다음 목적지로 출발해요.';render();window.scrollTo({top:0,behavior:"instant"})}
function rpReceive(i){
 if(train.sent.includes(i))return;
 train.sent.push(i);
 if(!train.practice&&stage(i)==='loaded'){jobList()[i].stage='delivered';S.stamps+=2;save()}
 train.reaction=i;train.phase='reaction';train.feedback=DESTS[i].name+'에게 편지가 도착했어요!';sound('ok');render();window.scrollTo({top:0,behavior:"instant"});
}
function rpFinish(){
 if(train.phase==='done')return;
 train.phase='done';const P=rpProgress(),steps=train.route.length-1;
 if(train.practice)P.practice=(P.practice||0)+1;else{P.runs=(P.runs||0)+1;S.voyages=(S.voyages||0)+1;}
 const bonus=steps===train.best;train.excellent=bonus;
 if(bonus)P.best=(P.best||0)+1;
 train.feedback='우체국으로 무사히 귀환했어요!';save();sound('arrive');render();window.scrollTo({top:0,behavior:"instant"})
}
function rpNext(){if(!train)return;const practice=train.practice;navigate(practice||complete()?'complete':'depot')}
function rpNode(i){
 const T=train,plan=T.phase==='plan',cur=plan?rpEnd():T.route[T.step],connected=plan&&rpEdge(cur,i)>=0;
 const target=i>0&&i<5&&T.cargo.includes(i-1),sent=target&&T.sent.includes(i-1),planned=target&&rpPlanned().includes(i-1);
 const e=connected?rpEdge(cur,i):-1,can=connected&&rpCost(e)<=rpLeft();
 const art=i>0&&i<5&&!DESTS[i-1]?'switch-lever':i===1&&DESTS.length===1?'mailbox':RP_ART[i];
 return '<button class="rp-node '+(i===cur?'rp-current ':'')+(can?'rp-available ':'')+(target?'rp-target ':'')+(sent?'rp-sent ':'')+(planned?'rp-planned ':'')+'" style="--px:'+T.pos[i][0]*100+'%;--py:'+T.pos[i][1]*100+'%" data-act="rp-node" data-i="'+i+'" aria-label="'+escapeHtml(rpName(i)+(target?' 배달 목적지':'')+(connected?' 자재 '+rpCost(e)+'개':''))+'" '+(!plan||!can?'aria-disabled="true"':'')+'><span class="rp-building">'+img(art,'','')+(target?'<span class="rp-pin">'+(sent?'✓':planned?'✓':envelope())+'</span>':'')+'</span><span class="rp-label">'+(i===cur?'<span class="rp-here">● </span>':'')+escapeHtml(rpName(i))+'</span></button>';
}
function rpCargo(){return '<div class="rp-cargo">'+train.cargo.map(i=>'<div class="rp-mail '+(train.sent.includes(i)?'sent':rpPlanned().includes(i)?'planned':'')+'">'+man(DESTS[i].name,train.sent.includes(i)?'smile':'calm')+'<div><strong>'+escapeHtml(DESTS[i].name)+'</strong><small>'+escapeHtml(DESTS[i].stop)+'</small></div><span class="rp-mailmark">'+(train.sent.includes(i)?'✓':rpPlanned().includes(i)?'연결':envelope())+'</span></div>').join('')+'</div>'}
function rpChoices(){
 const T=train,cur=rpEnd();
 return '<div class="rp-options">'+T.edges.map(([a,b,type],e)=>{const n=cur===a?b:cur===b?a:-1;if(n<0)return '';const price=rpCost(e),kind=type==='bridge'?'다리':type==='tunnel'?'터널':'선로';return '<button class="rp-option" data-act="rp-node" data-i="'+n+'" '+(price>rpLeft()?'disabled':'')+'>'+(type!=='rail'?img(type,'rp-segment-art',''):'')+'<span>'+escapeHtml(rpName(n))+'</span><small>'+kind+' · '+(price?'자재 '+price:'연결됨')+'</small></button>'}).join('')+'</div>';
}
function rpReaction(){const T=train;return '<section class="rp-reaction-inline"><div class="rp-recipient">'+man(DESTS[T.reaction].name,'smile')+'<div><h3>'+escapeHtml(DESTS[T.reaction].name)+'</h3><small>'+escapeHtml(DESTS[T.reaction].stop)+'</small></div></div><div class="rp-reaction-bubble">'+escapeHtml(DESTS[T.reaction].reply)+'</div></section>'}
function rpResult(){let T=train,P=rpProgress();return '<section class="rp-result panel stack"><div class="rp-success-icon">'+img('star')+'</div><h2>배달 성공!</h2><p>우편 '+T.sent.length+'통을 모두 전했어요.</p><div class="rp-result-stats"><div><b>'+T.sent.length+'</b><small>배달 완료</small></div><div><b>'+(T.route.length-1)+'</b><small>이동 구간</small></div><div><b>'+rpLeft()+'</b><small>남은 자재</small></div></div><div class="callout '+(T.excellent?'good':'info')+'">'+(T.excellent?'최단 노선 완성! 철도 설계 달인 기록을 남겼어요.':'다음에는 더 짧은 길이나 자재가 적게 드는 길도 찾아 보세요.')+'</div>'+(!T.practice&&[1,3].includes(P.runs)?'<div class="callout good">새 지름길 개통! 다음 배달부터 일부 '+(P.runs===1?'다리':'터널')+' 구간을 자재 없이 이용해요.</div>':'')+'</section>'}
function renderRail(){
 if(!train)return '<div class="shell">'+head('철도 배달','',null)+A('depot','발송실로 돌아가기','next')+'</div>';
 const T=train,plan=T.phase==='plan',reaction=T.phase==='reaction',done=T.phase==='done';
 const phase=plan?'노선 설계':reaction?'편지 도착':done?'배달 완료':T.phase==='paused'?'운행 중지':'열차 운행';
 const now=T.route[Math.min(T.step,T.route.length-1)];
 const actions=plan?'<div class="rp-tools">'+A('rp-undo','↶ 취소','secondary',T.route.length===1?'disabled':'')+A('rp-reset','다시 설계','secondary',T.route.length===1?'disabled':'')+A('rp-start','출발!','green '+(rpReady()?'next':''),rpReady()?'':'disabled')+'</div>':T.phase==='travel'?'<div class="rp-travel">'+A('rp-pause','Ⅱ 잠시 정차','secondary')+'<strong>'+(T.step+1)+' / '+(T.route.length-1)+' 구간</strong></div>':T.phase==='paused'?A('rp-continue','운행 계속','next block'):reaction?A('rp-continue',remaining().length?'다음 역으로 출발':'우체국으로 출발','next block'):done?A('rp-finish',T.practice?'연습 종료':complete()?'마을 축하 행사':'발송실로 돌아가기','next block'):'';
 const details=plan?'<section class="rp-plan-details"><h3>다음으로 이을 곳</h3><div class="rp-plan-summary"><b>설계한 구간 '+(T.route.length-1)+'개</b><span>'+(rpReady()?'✓ 출발 준비 완료':'우체국까지 이어 주세요')+'</span></div>'+rpChoices()+'</section>':reaction?rpReaction():done?rpResult():'<section class="rp-run-details"><p>'+escapeHtml(rpName(now))+' → '+escapeHtml(rpName(T.route[Math.min(T.step+1,T.route.length-1)]))+'</p><div class="bar"><i style="width:'+Math.round(T.step/(T.route.length-1)*100)+'%"></i></div></section>';
 return '<div class="shell rp-shell" data-rail-phase="'+T.phase+'">'+head('마음 배달 철도',T.name+(T.practice?' · 자유 노선 연습':''),null)+'<div class="rp-layout"><section class="rp-play"><div class="rp-top"><div class="rp-phase"><span class="rp-indicator"></span>'+phase+'</div><div class="rp-kits">'+img('switch-lever')+'<span>자재 <b>'+rpLeft()+'</b>/'+T.budget+'</span></div><div class="rp-kits">'+envelope()+'<span>'+(plan?rpPlanned().length:T.sent.length)+'/'+T.cargo.length+'</span></div></div><div class="rp-target-strip"><b>배달할 곳</b>'+T.cargo.map(i=>'<span class="'+(T.sent.includes(i)?'sent':rpPlanned().includes(i)?'planned':'')+'">'+(T.sent.includes(i)||rpPlanned().includes(i)?'✓ ':'')+escapeHtml(DESTS[i].stop)+'</span>').join('')+'</div><div class="rp-map"><canvas id="rail-canvas" aria-label="철도 노선 지도"></canvas>'+T.pos.map((_,i)=>rpNode(i)).join('')+'</div><div class="rp-legend"><span><i class="rp-solid"></i> 기존 선로</span><span><i class="rp-dashed"></i> 설치할 선로</span><span><i class="rp-route"></i> 내 노선</span></div><div class="rp-status" role="status">'+escapeHtml(T.feedback)+'</div></section><aside class="rp-side"><section class="rp-control-card panel tight"><div class="rp-control-actions">'+actions+'</div><div class="rp-control-details">'+details+'</div></section><section class="rp-cargo-card panel tight"><div class="panel-header"><h3>오늘의 우편</h3><span class="tag gold">'+T.cargo.length+'통</span></div>'+rpCargo()+'</section>'+(!done?A('rail-exit','발송실로 돌아가기','secondary block small rp-exit'):'')+'</aside></div></div>';
}
// Arc-length sampling keeps the coupled vehicles on the same railway, including
// through junctions. At a direct reversal the consist backs up (the mail car leads).
function rpTrack(T,P){
 const points=T.route.map(i=>P[i]),legs=[];let total=0,sign=1;
 for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1],dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy)||1;
  if(i>0&&T.route[i-1]===T.route[i+1])sign=-sign;
  legs.push({a,b,ux:dx/length,uy:dy/length,length,start:total,sign});total+=length;
 }
 return {legs,total};
}
function rpTrackPose(track,distance,preferPrevious=false){
 const {legs,total}=track;
 if(!legs.length)return null;
 let index=legs.findIndex(l=>preferPrevious?distance<=l.start+l.length+1e-7:distance<l.start+l.length-1e-7);
 if(index<0)index=legs.length-1;
 const l=legs[index],p=distance-l.start;
 let ux=l.ux,uy=l.uy;
 // Ease heading near a junction without shifting the wheel contact off the rails.
 const turn=Math.min(12,l.length*.19);
 const other=p<turn&&p>=0?legs[index-1]:p>l.length-turn&&p<=l.length?legs[index+1]:null;
 if(other&&other.sign===l.sign){
  const f=.5*(p<turn?1-p/turn:1-(l.length-p)/turn),x=ux*(1-f)+other.ux*f,y=uy*(1-f)+other.uy*f,n=Math.hypot(x,y);
  if(n>.1){ux=x/n;uy=y/n}
 }
 return {x:l.a[0]+p*l.ux,y:l.a[1]+p*l.uy,ux,uy,sign:l.sign};
}
function rpConsist(T,P,spacing){
 const track=rpTrack(T,P),legs=track.legs;
 if(!legs.length)return null;
 const parked=T.step>=legs.length||T.t===0&&T.step>0&&T.phase!=='travel';
 const step=Math.min(T.step,legs.length-1),l=legs[step];
 const d=T.step>=legs.length?track.total:l.start+l.length*Math.max(0,Math.min(1,T.t||0));
 const engine=rpTrackPose(track,d,parked);
 if(!engine)return null;
 // Foreshorten the coupling distance on steep track, as the train is seen from above.
 const sign=engine.sign,gap=spacing*Math.hypot(engine.ux,.77*engine.uy),car=rpTrackPose(track,d-sign*gap,sign<0);
 return {engine:{...engine,ux:engine.ux*sign,uy:engine.uy*sign},car:{...car,ux:car.ux*sign,uy:car.uy*sign}};
}
// Choose a genuine viewing angle from the heading of each vehicle. The art
// remains upright: reflect on X, shorten the longitudinal projection, and
// adjust its axle-line slope without rotating the chimney or roof sideways.
function rpSprite(p,car=false){
 const {ux,uy}=p,ax=Math.abs(ux),ay=Math.abs(uy);
 if(ax<.28){
  return car?{name:'mail-car-end',a:1,b:0,cx:.5,cy:.76,scale:.42}
   :uy<0?{name:'loco-rear',a:1,b:0,cx:.5,cy:.76,scale:.43}
   :{name:'travel-loco-front',a:1,b:0,cx:.5,cy:.86,scale:.51};
 }
 const iso=ay>.27;
 const flip=ux<0?1:-1;
 let name,scale,cy,naturalSlope,a;
 if(!iso){
  name=car?'travel-car-side':'travel-loco-side';
  scale=car?.90:1;cy=car?.95:.95;naturalSlope=0;a=flip*ax;
 }else if(uy<0){
  name=car?'mail-car-rear-iso':'loco-rear-iso';
  scale=car?.86:.96;cy=car?.80:.79;naturalSlope=.56;
  a=flip*Math.max(.34,ax/.86);
 }else{
  name=car?'travel-car-iso':'travel-loco-iso';
  scale=car?.87:.96;cy=car?.80:.78;
  naturalSlope=car?.56:-.57;
  // The car has no preferred leading end; its near end faces down-right.
  a=(car?-flip:flip)*Math.max(.34,ax/.86);
 }
 const b=Math.max(-.95,Math.min(.95,a*uy/ux-naturalSlope));
 return {name,a,b,cx:.5,cy,scale};
}
function drawRails(){
 const cv=$('#rail-canvas');if(!cv||!train)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 const dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
 const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
 const art=(name,x,y,ww,hh)=>{const im=RP_IMG[name];if(im?.complete&&im.naturalWidth)c.drawImage(im,x,y,ww,hh)};
 const bg=RP_IMG['rail-terrain'];if(bg?.complete&&bg.naturalWidth){let s=Math.max(w/bg.naturalWidth,h/bg.naturalHeight);c.drawImage(bg,(w-bg.naturalWidth*s)/2,(h-bg.naturalHeight*s)/2,bg.naturalWidth*s,bg.naturalHeight*s)}else{c.fillStyle='#a8bd76';c.fillRect(0,0,w,h)}
 c.fillStyle='#e1edb92a';c.fillRect(0,0,w,h);
 const P=train.pos.map(([x,y])=>[x*w,y*h]),used=rpUsed(),u=Math.max(3,Math.min(6,w*.009));
 const line=(a,b,col,width,dash=[])=>{c.beginPath();c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.moveTo(...a);c.lineTo(...b);c.stroke();c.setLineDash([])};
 train.edges.forEach(([a,b,type],e)=>{
  const A=P[a],B=P[b],built=!train.costs[e]||used.includes(e),chosen=used.includes(e);
  const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
  if(!built){line(A,B,'#fef4d6',u*2.55,[8,9]);line(A,B,'#786648',u*.9,[5,12]);}
  else{
   line(A,B,chosen?'#f6d67c':'#b1a17d',u*3.5);
   if(chosen)line(A,B,'#387b50',u*2.8);
   for(let d=10;d<L-7;d+=u*2.3){const x=A[0]+dx*d/L,y=A[1]+dy*d/L;line([x+nx*u*1.4,y+ny*u*1.4],[x-nx*u*1.4,y-ny*u*1.4],chosen?'#e2c184':'#745938',u*.55)}
   for(let s of [-1,1]){const off=(p)=>[p[0]+s*nx*u*.78,p[1]+s*ny*u*.78];line(off(A),off(B),'#493b2d',u*.5);line(off(A),off(B),'#d7d9c7',u*.22)}
  }
 });
 // Small repair labels are painted above rails but below the accessible station labels.
 train.edges.forEach(([a,b,type],e)=>{
  const A=P[a],B=P[b],chosen=used.includes(e),price=train.costs[e];
  if(!price&&!chosen&&type==='rail')return;
  let x=(A[0]+B[0])/2,y=(A[1]+B[1])/2;
  const fs=Math.max(11,Math.min(15,w*.037)),label=(type==='bridge'?'다리 ':type==='tunnel'?'터널 ':'')+(chosen?'✓':price?price:'✓');
  c.font='800 '+fs+'px sans-serif';const wid=c.measureText(label).width+13;
  c.fillStyle=chosen?'#e3f4d6':'#fff5d9';c.strokeStyle=chosen?'#37734e':'#997334';c.lineWidth=1.5;c.beginPath();c.roundRect(x-wid/2,y-10,wid,21,7);c.fill();c.stroke();c.fillStyle=chosen?'#236241':'#684b26';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x,y+.5);
 });
 // Render the whole train continuously, using a contact anchor on the railway.
 const T=train;
 if(T.phase!=='plan'){
  const tw=Math.max(34,Math.min(78,w*.13,h*.21)),poses=rpConsist(T,P,tw*.80);
  if(poses){
   const drawVehicle=(p,car)=>{
    const spec=rpSprite(p,car),im=RP_IMG[spec.name];if(!im?.naturalWidth)return;
    const size=tw*spec.scale,hh=size*im.naturalHeight/im.naturalWidth;
    c.save();c.translate(p.x,p.y);c.transform(spec.a,spec.b,0,1,0,0);
    c.drawImage(im,-size*spec.cx,-hh*spec.cy,size,hh);c.restore();
   };
   // Farther vehicle first produces the correct overlap when coming toward the camera.
   if(poses.car.y<=poses.engine.y){drawVehicle(poses.car,true);drawVehicle(poses.engine,false)}
   else{drawVehicle(poses.engine,false);drawVehicle(poses.car,true)}
  }
 }
}
function tick(ts){
 if(view!=='rail'||!train){raf=0;return}
 let T=train;if(T.phase==='travel'){
  const dt=lastFrame?Math.min(.15,(ts-lastFrame)/1000):0;
  const a=T.pos[T.route[T.step]],b=T.pos[T.route[T.step+1]],cv=$('#rail-canvas'),aspect=cv?.clientWidth&&cv?.clientHeight?cv.clientWidth/cv.clientHeight:1;
  const legDuration=Math.max(1.35,Math.min(2.4,Math.hypot((b[0]-a[0])*aspect,b[1]-a[1])*3.9));T.t+=dt/legDuration;
  if(T.t>=1){T.step++;T.t=0;const n=T.route[T.step];if(n>0&&n<5&&T.cargo.includes(n-1)&&!T.sent.includes(n-1)){rpReceive(n-1)}else if(T.step>=T.route.length-1){rpFinish()}else {T.feedback=rpName(n)+'을 통과했어요.';render()}}
  drawRails()
 }lastFrame=ts;raf=requestAnimationFrame(tick)
}
