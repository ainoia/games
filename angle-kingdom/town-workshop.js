"use strict";
/* Persistent kingdom growth, resource supply, town connectivity and building blueprints. */
const townTypes={
  road:{name:'길',cost:[1,0,0],level:1,icon:'road',help:'성문에서 이어지는 길을 만들어요.'},
  house:{name:'주택',cost:[10,5,0],level:1,icon:'house',help:'길 옆에 지으면 주민 +5. 3단계까지 강화할 수 있어요.'},
  tree:{name:'정원',cost:[5,0,0],level:1,icon:'tree',help:'주택 옆에 지으면 행복도가 올라가요.'},
  sawmill:{name:'벌목장',cost:[6,3,0],level:1,icon:'sawmill',help:'연결된 벌목장마다 나무 채집량이 +5 늘어요.'},
  quarry:{name:'채석장',cost:[6,3,0],level:1,icon:'quarry',help:'연결된 채석장마다 돌 채집량이 +4 늘어요.'},
  field:{name:'밀밭',cost:[5,2,0],level:2,icon:'field',help:'풍차와 맞닿아 있으면 밀을 생산해요.'},
  windmill:{name:'풍차',cost:[14,8,0],level:2,icon:'windmill',help:'길 옆에 짓고 밀밭과 연결하면 수확량이 늘어요.'},
  bridge:{name:'다리',cost:[12,10,0],level:2,icon:'bridge',help:'강 위에 놓아 맞은편 길을 이어요.'},
  market:{name:'시장',cost:[18,12,0],level:3,icon:'market',help:'생산물을 교환하고 나무·돌을 수정으로 바꿀 수 있어요.'},
  workshop:{name:'공방',cost:[16,12,0],level:3,icon:'workshop',help:'연결하면 돌 채집량 +3, 밀 교환 수익 증가.'},
  wall:{name:'성벽',cost:[7,9,0],level:4,icon:'wall',help:'길과 연결해 왕국의 방어 시설을 완성해요.'},
  castle:{name:'성',cost:[24,20,1],level:4,icon:'castle',help:'길 옆에 지어 도시의 중심을 만들어요.'},
  palace:{name:'왕궁',cost:[40,35,3],level:5,icon:'palace',help:'최종 왕궁. 길에 연결하고 곁에 각도 수정을 세우세요.'},
  crystal:{name:'각도 수정',cost:[0,15,2],level:5,icon:'crystal',help:'왕궁 옆에 세우면 최종 복원 조건을 완성해요.'}
};
const TW=13,TH=9,river=i=>i%TW===3,idx=(x,y)=>y*TW+x,gate=idx(0,2),
adj=i=>[i%TW>0?i-1:-1,i%TW<TW-1?i+1:-1,i>=TW?i-TW:-1,i<TW*(TH-1)?i+TW:-1].filter(j=>j>=0);
const levelNames=['개척지','작은 마을','큰 마을','도시','왕국','각도의 대왕국'];
const maps=[[7,5],[9,5],[9,7],[11,7],[13,9],[13,9]];
const townLevels=[
 {pop:10,checks:[['주민 10명',s=>s.population,10],['행복 3',s=>s.happiness,3]],reward:[32,24,1]},
 {pop:30,checks:[['주민 30명',s=>s.population,30],['풍차와 밀밭 연결',s=>s.farms,1],['강 건너 길 연결',s=>+s.bridged,1]],reward:[48,34,1]},
 {pop:60,checks:[['주민 60명',s=>s.population,60],['연결된 시장',s=>s.market,1],['행복 10',s=>s.happiness,10]],reward:[65,44,2]},
 {pop:100,checks:[['주민 100명',s=>s.population,100],['연결된 성',s=>s.castles,1],['연결된 성벽 2개',s=>s.walls,2],['연결된 공방',s=>s.workshops,1]],reward:[85,65,3]},
 {pop:150,checks:[['주민 150명',s=>s.population,150],['연결된 왕궁',s=>s.palaces,1],['왕궁 옆 수정',s=>s.royal,1],['8개 지역 모두 복원',s=>s.regions,8]],reward:[100,80,5]}
];
function oldTown(){
 const tiles={14:{type:'gate',level:1},15:{type:'road',level:1},16:{type:'road',level:1},18:{type:'road',level:1},19:{type:'road',level:1}};
 const choices=[8,22,7,21,9,23,12,26,0,1,2,4,5,6,10,11,13,20,24,25,27,28,29,30,32,33,34].filter(i=>i%7!==3&&!tiles[i]);let bridge=0;
 for(const type of Object.values(save.placed||{})){if(!townTypes[type])continue;const i=type==='bridge'?[17,10,24,3,31][bridge++]:choices.shift();if(i!==undefined)tiles[i]={type,level:1}}
 return {tiles,claimed:[]};
}
function townInit(){
 if(save.town?.version===2)return save.town;
 const legacy=save.town?.tiles?save.town:oldTown(),tiles={};
 for(const [k,v] of Object.entries(legacy.tiles))tiles[idx(+k%7,Math.floor(+k/7))]={...v};
 // Existing homes, crates, roads, buildings, upgrades and all unlocked missions remain.
 save.town={...legacy,version:2,tiles,rank:1,claimed:legacy.claimed||[],lastWood:0,lastStone:0,blueprints:legacy.blueprints||{},ending:false};
 persist();return save.town;
}
function townStats(t=townInit()){
 const tiles=t.tiles,reach=new Set([gate]),queue=[gate];
 while(queue.length){const i=queue.shift();for(const j of adj(i)){
  if(reach.has(j))continue;const a=tiles[i]?.type,b=tiles[j]?.type;
  if(!['road','bridge','gate'].includes(b))continue;
  if((a==='bridge'||b==='bridge')&&Math.abs(i-j)!==1)continue;
  reach.add(j);queue.push(j)
 }}
 const connected=i=>adj(i).some(j=>reach.has(j))||reach.has(i);
 let population=0,production=0,happiness=0,linked=0,farms=0,royal=0,market=0,workshops=0,walls=0,castles=0,palaces=0,woodSites=0,stoneSites=0;
 for(const [k,v] of Object.entries(tiles)){const i=+k,l=v.level||1,conn=connected(i);
  if(v.type==='house'&&conn){population+=5*l;linked++;if(adj(i).some(j=>tiles[j]?.type==='tree'))happiness+=2*l}
  if(v.type==='tree'&&adj(i).some(j=>tiles[j]?.type==='house'&&connected(j)))happiness++;
  if(v.type==='windmill'&&conn&&adj(i).some(j=>tiles[j]?.type==='field')){production+=3*l;farms++}
  if(v.type==='market'&&conn)market+=l;
  if(v.type==='workshop'&&conn)workshops+=l;
  if(v.type==='wall'&&conn)walls++;
  if(v.type==='castle'&&conn){castles++;happiness+=2*l}
  if(v.type==='palace'&&conn){palaces++;happiness+=5*l}
  if(v.type==='crystal'&&adj(i).some(j=>tiles[j]?.type==='palace'&&connected(j))){royal++;happiness+=3*l}
  if(v.type==='sawmill'&&conn)woodSites+=l;
  if(v.type==='quarry'&&conn)stoneSites+=l
 }
 const regions=CH.filter((_,i)=>ST.filter(x=>x.ch===i+1&&save.cleared[x.id]).length===3).length;
 return {reach,connected,population,production,happiness,linked,farms,royal,market,workshops,walls,castles,palaces,woodSites,stoneSites,regions,bridged:[...reach].some(i=>i%TW>3),upgraded:Object.values(tiles).some(t=>t.level>1)};
}
function pay(cost){const ks=['wood','stone','crystal'];if(ks.some((k,i)=>save.resources[k]<cost[i]))return false;ks.forEach((k,i)=>save.resources[k]-=cost[i]);return true}
function canPay(c){return ['wood','stone','crystal'].every((k,i)=>save.resources[k]>=c[i])}
function gain(cost){['wood','stone','crystal'].forEach((k,i)=>save.resources[k]+=cost[i]||0)}
const costText=c=>['🪵','🪨','💎'].map((v,i)=>c[i]?v+' '+c[i]:'').filter(Boolean).join(' · ')||'무료';
const townContracts=[
 {id:'homes',title:'주민을 맞이해요',desc:'성문에서 길이 이어진 주택 2채',reward:[20,10,0],test:s=>s.linked>=2},
 {id:'garden',title:'꽃피는 마을',desc:'행복 3 달성',reward:[12,12,0],test:s=>s.happiness>=3},
 {id:'industry',title:'자급자족 첫걸음',desc:'연결된 벌목장과 채석장 각각 1채',reward:[16,14,0],test:s=>s.woodSites&&s.stoneSites},
 {id:'harvest',title:'풍차를 돌려요',desc:'길에 연결된 풍차 옆에 밀밭 설치',reward:[18,15,1],test:s=>s.farms>=1},
 {id:'bridge',title:'강 건너 새 마을',desc:'다리로 반대편 길 연결',reward:[20,18,1],test:s=>s.bridged},
 {id:'upgrade',title:'마을이 자라나요',desc:'건물 한 채를 2단계로 강화',reward:[20,12,0],test:s=>s.upgraded},
 {id:'trade',title:'활기찬 시장',desc:'시장과 공방을 길에 연결',reward:[25,20,2],test:s=>s.market&&s.workshops},
 {id:'fortress',title:'도시의 수호자',desc:'성과 성벽 2개를 길에 연결',reward:[35,30,2],test:s=>s.castles&&s.walls>=2},
 {id:'crown',title:'빛나는 왕궁',desc:'왕궁에 연결된 길과 왕궁 옆 수정',reward:[25,25,2],test:s=>s.royal>=1}
];
const blueprints={
 house:{title:'지붕 받침 조립',values:[45,60,30,50],desc:n=>'지붕의 경사각을 '+n+'°로 맞추세요.',hint:'직각은 90°예요. 지붕의 밑변과 경사진 변 사이의 각을 맞춰요.',kind:'roof'},
 tree:{title:'정원 입구 설계',values:[45,60,35],desc:n=>'정원에 들어가는 두 나무 길을 '+n+'°로 벌려 주세요.',hint:'예각은 직각보다 작은 각이에요.',kind:'garden'},
 sawmill:{title:'나무 절단 지지대',values:[90],desc:()=> '고정대 두 변이 서로 직각이 되게 조립하세요.',hint:'직각은 90°예요.',kind:'frame'},
 quarry:{title:'채석 운반 받침대',values:[30,40,50],desc:n=>'돌 운반 받침대의 경사각을 '+n+'°로 맞추세요.',hint:'밑변에서 위로 벌어진 각을 비교해 보세요.',kind:'roof'},
 field:{title:'밭의 모서리 만들기',values:[90],desc:()=> '밭 울타리의 모서리를 직각으로 맞추세요.',hint:'네모난 밭의 모서리처럼 90°가 되어야 해요.',kind:'frame'},
 windmill:{title:'풍차 날개 조립',values:[90],desc:()=> '이웃한 두 풍차 날개가 직각이 되게 회전하세요.',hint:'90°는 두 날개가 수직으로 만나는 각이에요.',kind:'windmill'},
 bridge:{title:'다리 판자 이어 붙이기',values:[180],desc:()=> '판자 두 개가 한 직선이 되어 강을 건널 수 있게 조립하세요.',hint:'일직선의 각은 180°예요.',kind:'bridge'},
 market:{title:'시장 천막 받침대',values:[110,120,130],desc:n=>'천막 지지대의 각을 '+n+'°로 맞춰 주세요.',hint:'90°보다 크고 180°보다 작은 둔각이에요.',kind:'roof'},
 workshop:{title:'공방 회전 장치',values:[75,105,115],desc:n=>'부품을 40° 돌린 뒤 같은 방향으로 '+(n-40)+'° 더 돌리세요. 총 각도에 맞추세요.',hint:'같은 방향으로 두 번 회전하면 각도를 더해요.',kind:'machine'},
 wall:{title:'성벽 모서리 맞춤',values:[90],desc:()=> '성벽 돌 모양의 두 변을 직각으로 맞추세요.',hint:'90°에 맞추면 모서리가 반듯해져요.',kind:'frame'},
 castle:{title:'삼각 지붕 설계',values:[50,60,70],desc:n=>'삼각 지붕의 두 각이 60°, '+(120-n)+'°예요. 마지막 각을 맞추세요.',hint:'삼각형의 세 각의 합은 180°예요.',kind:'polygon'},
 palace:{title:'왕궁 평면 설계',values:[100,110,120],desc:n=>'사각형 왕궁의 세 각이 '+(180-n)+'°, 90°, 90°예요. 마지막 각을 맞추세요.',hint:'사각형의 네 각의 합은 360°예요.',kind:'polygon'},
 crystal:{title:'수정 받침대 맞추기',values:[110,120,130],desc:n=>'수정 받침대의 사각형 세 각이 '+(250-n-85)+'°, 85°, 110°예요. 마지막 각을 맞추세요.',hint:'세 각을 더한 후 360°에서 빼 보세요.',kind:'polygon'}
};
function sprite(type){
 if(type==='gate')return '<i class="asset castle"></i>';
 if(type==='road')return '<i class="town-road"></i>';
 if(type==='field')return '<i class="town-field"></i>';
 if(['sawmill','quarry','market','workshop','wall','palace'].includes(type))return '<i class="town-new '+type+'"></i>';
 return '<i class="asset '+type+'"></i>';
}
function eligible(t,i){const [w,h]=maps[t.rank-1];return i%TW<w&&Math.floor(i/TW)<h}
function requirements(t,st){return (townLevels[t.rank-1]?.checks||[]).map(([label,fn,goal])=>({label,actual:fn(st),goal,done:fn(st)>=goal}))}
function upgradeCost(v){return v.level===1?[8,5,0]:[12,8,0]}
function supplyAmount(type,st){return type==='wood'?10+5*st.woodSites:7+4*st.stoneSites+3*st.workshops}
function supplyWait(t,type){return Math.max(0,Math.ceil(20-(Date.now()-(t[type==='wood'?'lastWood':'lastStone']||0))/1000))}
Object.assign(Builder,{
 sel:'house',remove:false,focus:null,mode:'build',pending:null,pendingAngle:0,flash:null,
 select(id){const t=townInit();if(townTypes[id].level>t.rank){toast('왕국 성장 목표를 달성하면 '+townTypes[id].name+'을(를) 해금해요.');return}this.sel=id;this.remove=false;this.mode='build';this.focus=null;tone();this.render()},
 toggle(){this.remove=!this.remove;this.mode=this.remove?'remove':'build';this.focus=null;this.render()},
 inspect(){this.mode='inspect';this.remove=false;this.focus=null;this.render()},
 render(){
  const t=townInit(),st=townStats(t),tiles=t.tiles,[w,h]=maps[t.rank-1],next=townLevels[t.rank-1],req=requirements(t,st),ready=req.length>0&&req.every(r=>r.done);
  if(!townTypes[this.sel]||townTypes[this.sel].level>t.rank)this.sel='house';
  $('remove-btn').textContent=this.remove?'철거 선택 중':'철거 모드';
  $('town-rank').innerHTML='<span class="rank-medal">'+(t.rank===6?'♛':'Lv.'+t.rank)+'</span><div><h2>'+levelNames[t.rank-1]+'</h2><p>'+(t.rank===6?'왕국 복원 완료! 마음껏 확장해 보세요.':'다음 목표 · '+levelNames[t.rank])+'</p></div><span class="rank-number">'+t.rank+' / 6 단계</span>';
  $('town-stats').innerHTML='<span>👥 주민 <b>'+st.population+'</b></span><span>🌾 생산 <b>'+st.production+'</b></span><span>♥ 행복 <b>'+st.happiness+'</b></span>';
  $('town-level-track').innerHTML=levelNames.map((n,i)=>'<div class="rank-step '+(i+1<t.rank?'done':i+1===t.rank?'now':'')+'"><span>'+(i+1<t.rank?'✓':i+1)+'</span><small>'+n+'</small></div>').join('');
  $('town-goals').innerHTML=t.rank===6?'<div class="kingdom-final"><strong>👑 왕국 완성!</strong><p>모든 지역과 왕궁을 복원했어요. 계속 건설해도 좋아요.</p><button class="btn gold wide" onclick="Builder.showVictory()">엔딩 다시 보기</button></div>':'<div class="rank-goal-head"><b>'+levelNames[t.rank]+' 승격 조건</b><span>'+req.filter(r=>r.done).length+'/'+req.length+'</span></div>'+req.map(r=>'<div class="rank-goal '+(r.done?'done':'')+'"><div><span>'+(r.done?'✓':'○')+' '+r.label+'</span><b>'+Math.min(r.actual,r.goal)+' / '+r.goal+'</b></div><div class="goal-meter"><i style="width:'+Math.min(100,r.actual/r.goal*100)+'%"></i></div></div>').join('')+'<p class="rank-reward">승격 보상 '+costText(next.reward)+'</p><button class="btn '+(ready?'gold':'cream')+' wide" '+(ready?'':'disabled')+' onclick="Builder.promote()"> '+(ready?'왕국 성장!':'성장 조건 달성하기')+'</button>';
  $('town-restoration').innerHTML=CH.map((c,i)=>{let n=ST.filter(x=>x.ch===i+1&&save.cleared[x.id]).length;return '<button type="button" class="'+(n===3?'restored':'')+'" onclick="go(\'map\');selectRegion('+(i+1)+')" title="'+c[0]+'">'+(n===3?'✓':n+'/3')+' '+c[0]+'</button>'}).join('');
  const grid=$('builder-grid');grid.style.setProperty('--cols',w);grid.style.setProperty('--rows',h);
  grid.innerHTML=Array.from({length:w*h},(_,k)=>{
   const i=idx(k%w,Math.floor(k/w)),v=tiles[i],type=v?.type,water=river(i),connected=type==='road'||type==='bridge'?st.reach.has(i):st.connected(i);
   const art=type==='road'?'<i class="road-network"><em></em>'+adj(i).filter(j=>['road','bridge','gate'].includes(tiles[j]?.type)).map(j=>'<b class="'+(j===i-1?'left':j===i+1?'right':j===i-TW?'up':'down')+'"></b>').join('')+'</i>':type?sprite(type):'<b class="build-plus">+</b>';
   const name=type==='gate'?'성문':townTypes[type]?.name||(water?'강':'빈 땅');
   return '<button class="town-tile '+(water?'water':'grass')+' '+(v?'occupied':'empty')+' '+(type==='road'?'road-tile':'')+' '+(connected?'connected':'')+' '+(this.focus===i?'focused':'')+' '+(this.flash===i?'new-build':'')+'" onclick="Builder.tap('+i+')" aria-label="'+name+' '+(k+1)+'번 타일">'+art+(type&&type!=='road'&&type!=='gate'?'<small class="tile-level">'+(v.level>1?'Lv.'+v.level:'')+(connected||['tree','field'].includes(type)?'':'길 필요')+'</small>':'')+'</button>'
  }).join('');
  $('building-list').innerHTML=Object.entries(townTypes).filter(([id,b])=>b.level<=t.rank||(b.level===2&&t.rank===1&&['field','windmill','bridge'].includes(id))).map(([id,b])=>{
   const locked=b.level>t.rank;return '<button class="building-item '+(this.sel===id&&this.mode==='build'?'selected':'')+' '+(locked?'locked-build':'')+'" onclick="Builder.select(\''+id+'\')" '+(locked?'aria-disabled="true"':'')+'>'+sprite(id)+'<span><b>'+b.name+'</b><small>'+(locked?'🔒 Lv.'+b.level:costText(b.cost))+'</small></span></button>'
  }).join('');
  $('town-unlocks').textContent=t.rank===6?'모든 건축물 해금':Object.values(townTypes).filter(b=>b.level===t.rank+1).map(b=>b.name).join(' · ')+' · 영토 확장';
  this.supplyStatus(st);
  const f=tiles[this.focus],b=townTypes[f?.type];
  $('town-tool-help').textContent=this.remove?'철거할 건물을 누르세요. 이미 사용한 비용의 일부를 돌려받아요.':this.mode==='inspect'?'건물을 눌러 연결 상태를 확인하거나 강화하세요.':townTypes[this.sel].help+' 빈 칸을 선택해 건축하세요.';
  $('town-selected').innerHTML=f&&b?'<div class="inspect"><b>'+b.name+' · '+(f.level||1)+'단계</b><p>'+b.help+'</p><p>'+(st.connected(this.focus)?'✓ 길 연결 완료':'길과 연결되지 않았어요.')+'</p>'+(f.level<3&&['house','windmill','castle','sawmill','quarry','market','workshop'].includes(f.type)?'<button class="btn green wide small" onclick="Builder.upgrade()">강화 '+costText(upgradeCost(f))+'</button>':'')+'<button class="btn cream wide small" onclick="Builder.select(Builder.sel)">건설 계속하기</button></div>':'';
  $('town-contracts').innerHTML=townContracts.map(q=>{let done=t.claimed.includes(q.id),r=q.test(st);return '<article class="contract '+(done?'complete':r?'ready':'')+'"><div><b>'+q.title+'</b><small>'+q.desc+'</small><small class="contract-reward">보상 '+costText(q.reward)+'</small></div><button class="btn '+(r&&!done?'green':'cream')+' small" '+(done||!r?'disabled':'')+' onclick="Builder.claim(\''+q.id+'\')">'+(done?'완료':r?'받기':'진행 중')+'</button></article>'}).join('');
 },
 tap(i){
  const t=townInit(),v=t.tiles[i],b=townTypes[this.sel];if(!eligible(t,i))return;
  if(this.remove){if(!v||v.type==='gate')return;if(v.type==='road'&&i===gate+1){toast('성문 앞 첫 길은 남겨 주세요.');return}const item=townTypes[v.type];if(item)gain(item.cost.map(n=>Math.floor(n/2)));delete t.tiles[i];this.focus=null;persist();tone();this.render();return}
  if(v){this.focus=i;this.mode='inspect';this.render();return}
  if(this.mode==='inspect'){this.focus=i;this.render();return}
  if(b.level>t.rank)return;
  if(river(i)!==(this.sel==='bridge')){toast(river(i)?'강 위에는 다리만 지을 수 있어요.':'다리는 강 위에 놓아 주세요.');return}
  if(!canPay(b.cost)){toast('자원 창고가 부족해요. 위의 나무·돌 채집 버튼을 활용하세요.');return}
  if(this.sel==='road'){pay(b.cost);t.tiles[i]={type:'road',level:1};this.flash=i;persist();tone();this.render();return}
  this.beginBlueprint(i,this.sel,b.cost,false)
 },
 upgrade(){const t=townInit(),v=t.tiles[this.focus];if(!v||v.level>=3||!['house','windmill','castle','market','workshop','sawmill','quarry'].includes(v.type))return;const cost=upgradeCost(v);if(!canPay(cost)){toast('강화할 자원이 부족해요. 채집해 보세요.');return}this.beginBlueprint(this.focus,v.type,cost,true)},
 beginBlueprint(i,type,cost,upgrade){
  const t=townInit(),b=blueprints[type],n=t.blueprints[type]||0,target=b.values[n%b.values.length];let start=target===90?50:target===180?125:target===50?85:90; if(start===target)start=30;
  this.pending={i,type,cost,upgrade,target,start,kind:b.kind};this.pendingAngle=start;this.draggingBlueprint=false;
  $('blueprint-title').textContent=townTypes[type].name+' '+(upgrade?'강화':'건설')+' · '+b.title;
  $('blueprint-description').textContent=b.desc(target);
  $('blueprint-hint').hidden=true;$('blueprint-message').textContent='';$('blueprint-cost').textContent='성공하면 차감: '+costText(cost);$('blueprint-submit').disabled=false;
  $('build-dialog').showModal();this.drawBlueprint();tone()
 },
 rotateBlueprint(d){if(!this.pending)return;this.pendingAngle=clamp(this.pendingAngle+d,0,180);this.drawBlueprint();tone()},
 hintBlueprint(){if(!this.pending)return;$('blueprint-hint').hidden=false;$('blueprint-hint').textContent=blueprints[this.pending.type].hint},
 drawBlueprint(){
  const p=this.pending;if(!p)return;const res=canvas('blueprint-canvas');if(!res)return;const {c,w,h}=res;workbench(c,w,h);
  const cx=w*.5,cy=h*.76,L=Math.min(w*.38,h*.60),r=rad(this.pendingAngle),tip={x:cx+L*Math.cos(r),y:cy-L*Math.sin(r)};
  this.bpCenter={x:cx,y:cy};
  // The mathematical construction and movable member are drawn at the actual angle.
  c.save();c.fillStyle='#f4c96a70';c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,Math.min(40,L*.36),0,-r,true);c.closePath();c.fill();c.restore();
  if(p.kind==='roof'){c.fillStyle='#dcb78945';c.fillRect(cx-L*.97,cy+8,L*1.94,Math.max(14,h-cy-12))}
  if(p.kind==='garden'){for(const a of [30,70,130,160]){c.fillStyle='#83bd6b70';c.beginPath();c.arc(cx+L*.73*Math.cos(rad(a)),cy-L*.73*Math.sin(rad(a)),10,0,7);c.fill()}}
  if(p.kind==='bridge'){line(c,cx-L-8,cy+28,cx+L+8,cy+28,'#78afca',12)}
  if(p.kind==='windmill'||p.kind==='machine'){c.fillStyle='#d8ac5070';c.beginPath();c.arc(cx,cy,29,0,7);c.fill()}
  beam(c,cx,cy,cx+L,cy,'#c48c48',12);beam(c,cx,cy,tip.x,tip.y,'#66a189',12);joint(c,cx,cy,8);
  c.beginPath();c.arc(tip.x,tip.y,10,0,7);c.fillStyle='#ffdb6f';c.fill();c.strokeStyle='#8c602e';c.lineWidth=2;c.stroke();
  const mid=r/2;const arcR=Math.min(62,L*.52);if(this.pendingAngle>8){c.beginPath();c.arc(cx,cy,arcR,0,-r,true);c.strokeStyle='#a76c25';c.lineWidth=2;c.stroke()}
  textAt(c,this.pendingAngle+'°',w*.5,22,23,'#285f48');
  $('blueprint-angle').textContent=this.pendingAngle+'°';
 },
 finishBlueprint(){
  const p=this.pending;if(!p)return;
  if(this.pendingAngle!==p.target){$('blueprint-message').textContent='아직 각이 맞지 않아요. 조금 더 조절해 보세요!';tone(220,.13);return}
  const t=townInit(),v=t.tiles[p.i];if((p.upgrade&&(!v||v.type!==p.type||v.level>=3))||(!p.upgrade&&v)||!eligible(t,p.i)||!pay(p.cost)){$('blueprint-message').textContent='현재 위치나 자원을 다시 확인해 주세요.';return}
  if(p.upgrade)v.level++;else t.tiles[p.i]={type:p.type,level:1};
  t.blueprints[p.type]=(t.blueprints[p.type]||0)+1;this.flash=p.i;this.focus=null;this.mode='build';this.pending=null;this.draggingBlueprint=false;closeDialog('build-dialog');success();persist();this.render();toast(townTypes[p.type].name+(p.upgrade?' 강화':' 건설')+' 성공! 왕국이 성장했어요.')
 },
 supplyStatus(st=townStats()){
  const t=townInit();
  for(const type of ['wood','stone']){const wait=supplyWait(t,type),btn=$('supply-'+type),amount=supplyAmount(type,st);btn.disabled=wait>0;btn.innerHTML='<i class="mini asset '+(type==='wood'?'logs':'stones')+'"></i><span>'+(type==='wood'?'나무 채집':'돌 채집')+'<small>+'+amount+(wait?' · '+wait+'초':' · 준비 완료')+'</small></span>'}
  const secs=Math.max(0,Math.ceil(30-(Date.now()-(t.lastHarvest||0))/1000)),btn=$('harvest-btn');
  btn.disabled=!st.production||secs>0;btn.textContent=!st.production?'🌾 밀 수확 · 풍차 필요':secs?'🌾 다음 수확 '+secs+'초':'🌾 수확 · '+costText([st.production*2+st.market,Math.ceil(st.production/2)+st.workshops,0]);
  $('trade-btn').disabled=!st.market||!canPay([24,18,0]);$('trade-btn').textContent=st.market?'💎 수정 교환 (🪵24 · 🪨18)':'💎 수정 교환 · 시장 필요';
 },
 collect(type){const t=townInit(),st=townStats(t);if(!['wood','stone'].includes(type)||supplyWait(t,type))return;const amount=supplyAmount(type,st);t[type==='wood'?'lastWood':'lastStone']=Date.now();gain(type==='wood'?[amount,0,0]:[0,amount,0]);persist();success();this.render();toast((type==='wood'?'나무':'돌')+' +'+amount+' 채집! 연결된 생산 시설을 더 지으면 채집량이 늘어요.')},
 harvest(){const t=townInit(),st=townStats(t);if(!st.production||Date.now()-(t.lastHarvest||0)<30000)return;t.lastHarvest=Date.now();const wood=st.production*2+st.market,stone=Math.ceil(st.production/2)+st.workshops;gain([wood,stone,0]);persist();success();this.render();toast('밀 생산물 교환! 나무 +'+wood+' · 돌 +'+stone)},
 trade(){const st=townStats();if(!st.market||!pay([24,18,0]))return;gain([0,0,1]);persist();success();this.render();toast('시장에서 각도 수정 1개를 교환했어요.')},
 claim(id){const t=townInit(),q=townContracts.find(q=>q.id===id);if(!q||t.claimed.includes(id)||!q.test(townStats(t)))return;t.claimed.push(id);gain(q.reward);success();persist();this.render();toast('공사 의뢰 완료! 보상을 창고에 넣었어요.')},
 promote(){
  const t=townInit(),st=townStats(t),next=townLevels[t.rank-1];if(!next||!requirements(t,st).every(r=>r.done))return;
  gain(next.reward);t.rank++;if(t.rank===6)t.ending=true;persist();success();this.flash=null;this.render();
  if(t.rank===6){this.showVictory();return}
  $('rank-up-title').textContent=levelNames[t.rank-1]+'로 성장했어요!';
  $('rank-up-body').innerHTML='<p>새로운 영토와 건축물이 해금됐어요.</p><div class="rank-unlock-art">'+Object.entries(townTypes).filter(([_,b])=>b.level===t.rank).map(([type,b])=>'<div>'+sprite(type)+'<b>'+b.name+'</b></div>').join('')+'</div><p>성장 보상 '+costText(next.reward)+'</p>';
  $('rank-dialog').showModal()
 },
 showVictory(){const t=townInit();if(!t.ending)return;$('rank-up-title').textContent='각도의 대왕국 완성!';$('rank-up-body').innerHTML='<div class="victory-palace">'+sprite('palace')+'</div><p>8개 지역을 되살리고 150명 이상의 주민이 살아갈 왕국을 완성했어요!</p><p>루미와 하나, 몽이가 위대한 건축가의 모험을 축하해요.</p>'; $('rank-dialog').showModal()}
});
const bpc=$('blueprint-canvas');
function bpDrag(e){if(!Builder.pending||!Builder.bpCenter)return;const p=point(e,bpc),o=Builder.bpCenter;let a=-Math.atan2(p.y-o.y,p.x-o.x)*180/Math.PI;Builder.pendingAngle=clamp(Math.round(a),0,180);Builder.drawBlueprint()}
bpc.addEventListener('pointerdown',e=>{if(!Builder.pending)return;Builder.draggingBlueprint=true;bpc.setPointerCapture(e.pointerId);bpDrag(e);e.preventDefault()});
bpc.addEventListener('pointermove',e=>{if(Builder.draggingBlueprint){bpDrag(e);e.preventDefault()}});
for(const name of ['pointerup','pointercancel','lostpointercapture'])bpc.addEventListener(name,()=>Builder.draggingBlueprint=false);
$('build-dialog').addEventListener('close',()=>{Builder.pending=null;Builder.draggingBlueprint=false});
window.addEventListener('resize',()=>{if($('build-dialog').open)Builder.drawBlueprint()});
setInterval(()=>{if(current==='builder')Builder.supplyStatus()},1000);
/* Free construction: stable, small 2-D ball/track simulator and meshing gears. */
const FW=800,FH=480;
const freePresets={
  ramp:{title:'경사로 운반',desc:'판자를 기울여 구슬을 오른쪽 목표까지 보내세요.',parts:[{type:'rod',x:400,y:260,a:0,len:470},{type:'ball',x:205,y:104,a:0,fixed:true}],goal:{x:678,y:425},terrain:'floor'},
  bridge:{title:'골짜기 다리',desc:'판자를 수평에 가깝게 맞추어 구슬이 골짜기를 건너게 하세요.',parts:[{type:'rod',x:440,y:355,a:25,len:330},{type:'ball',x:90,y:250,a:0,vx:115,fixed:true}],goal:{x:704,y:336},terrain:'gap'},
  gears:{title:'톱니 동력 전달',desc:'톱니 4개를 모터와 목표 톱니 사이에 맞물리게 놓으세요.',parts:[{type:'motor',x:145,y:235,a:0,fixed:true},{type:'target',x:645,y:235,a:0,fixed:true},{type:'gear',x:245,y:130,a:0},{type:'gear',x:345,y:340,a:0},{type:'gear',x:445,y:130,a:0},{type:'gear',x:545,y:340,a:0}],terrain:'gear'},
  custom:{title:'나만의 장치',desc:'부품을 놓고 기울기와 연결을 바꾸며 실험하세요. 모터에 맞물린 톱니는 반대 방향으로 돌아갑니다.',parts:[{type:'motor',x:190,y:180,a:0},{type:'gear',x:290,y:180,a:0},{type:'rod',x:480,y:270,a:20,len:230},{type:'ball',x:425,y:95,a:0}],terrain:'floor'}
};
function freeWorld(parts,preset){return {parts:parts.map(p=>({...p})),balls:parts.filter(p=>p.type==='ball').map(p=>({id:p.id,x:p.x,y:p.y,vx:p.vx||0,vy:0})),elapsed:0,won:false,preset}}
const rotatePt=(x,y,a)=>({x:x*Math.cos(rad(a))-y*Math.sin(rad(a)),y:x*Math.sin(rad(a))+y*Math.cos(rad(a))});
function segmentsOf(p){
  let pts=p.type==='rod'?[[-(p.len||210)/2,0],[(p.len||210)/2,0]]:p.type==='tri'?[[-50,40],[50,40],[-50,-40],[-50,40]]:p.type==='quad'?[[-40,-33],[40,-33],[40,33],[-40,33],[-40,-33]]:[];
  pts=pts.map(([x,y])=>{const q=rotatePt(x,y,p.a);return {x:q.x+p.x,y:q.y+p.y}});
  return pts.slice(1).map((v,i)=>[pts[i],v]);
}
function gearTrain(parts){
  const gs=parts.filter(p=>['motor','gear','target'].includes(p.type)),directions=new Map(),queue=[];
  for(const g of gs.filter(g=>g.type==='motor')){directions.set(g.id,1);queue.push(g)}
  while(queue.length){const a=queue.shift();for(const b of gs){if(a.id===b.id||directions.has(b.id))continue;let d=Math.hypot(a.x-b.x,a.y-b.y);if(d>=87&&d<=113){directions.set(b.id,-directions.get(a.id));queue.push(b)}}}
  return directions;
}
function collideBall(b,A,B,dt){
  const dx=B.x-A.x,dy=B.y-A.y,l=dx*dx+dy*dy;
  if(l<1)return;const t=clamp(((b.x-A.x)*dx+(b.y-A.y)*dy)/l,0,1),px=A.x+t*dx,py=A.y+t*dy;
  let nx=b.x-px,ny=b.y-py,d=Math.hypot(nx,ny);const R=14;
  if(d>=R||d<.0001)return;
  nx/=d;ny/=d;b.x+=nx*(R-d+.05);b.y+=ny*(R-d+.05);
  const normal=b.vx*nx+b.vy*ny;
  if(normal<0){b.vx-=normal*1.06*nx;b.vy-=normal*1.06*ny;const drag=1-.22*dt;b.vx*=drag;b.vy*=drag}
}
function freeStep(world,dt){
  world.elapsed+=dt;
  const preset=freePresets[world.preset],directions=gearTrain(world.parts);
  for(const p of world.parts){
    if(directions.has(p.id))p.a=(p.a+directions.get(p.id)*78*dt+360)%360;
    if(p.type==='rod'){const hub=world.parts.find(g=>directions.has(g.id)&&Math.hypot(g.x-p.x,g.y-p.y)<21);if(hub)p.a=(p.a+directions.get(hub.id)*78*dt+360)%360}
  }
  const segs=world.parts.flatMap(segmentsOf);
  if(preset.terrain==='gap'){segs.push([{x:0,y:355},{x:288,y:355}],[{x:592,y:355},{x:800,y:355}])}
  else segs.push([{x:0,y:448},{x:800,y:448}]);
  for(const b of world.balls){if(b.y>FH+70)continue;b.vy+=650*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<12){b.x=12;b.vx=Math.abs(b.vx)*.5}if(b.x>788){b.x=788;b.vx=-Math.abs(b.vx)*.5}
    for(const [A,B] of segs)collideBall(b,A,B,dt);
    if(preset.goal&&Math.hypot(b.x-preset.goal.x,b.y-preset.goal.y)<39)world.won=true;
  }
  if(world.preset==='gears'&&world.elapsed>.9&&world.parts.some(p=>p.type==='target'&&directions.has(p.id)))world.won=true;
}
function gearArt(c,x,y,a,type,direction){
  c.save();c.translate(x,y);c.rotate(rad(a));c.beginPath();for(let i=0;i<64;i++){const t=i*Math.PI/32,r=i%4<2?53:44;i?c.lineTo(Math.cos(t)*r,Math.sin(t)*r):c.moveTo(Math.cos(t)*r,Math.sin(t)*r)}c.closePath();
  c.fillStyle=type==='motor'?'#5fa789':type==='target'?'#c99be2':'#d8a34b';c.fill();c.lineWidth=4;c.strokeStyle='#865a2b';c.stroke();
  c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.fillStyle='#fff0c9';c.fill();c.stroke();for(let n=0;n<4;n++){c.rotate(Math.PI/2);line(c,0,0,26,0,'#a16a32',7)}joint(c,0,0,12);c.restore();
  if(type!=='gear')textAt(c,type==='motor'?'모터':'목표',x,y+67,18,'#5a3d23');
  if(direction)arcArrow(c,x,y,29,0,direction*Math.PI*.65,'#236f4e',4);
}
Object.assign(Free,{
  preset:'ramp',parts:[],id:null,nextId:1,snap:true,world:null,frameTime:0,wins:0,playing:false,drag:null,
  initialize(){if(!this.parts.length&&!this.initialized){this.initialized=true;this.load('ramp')}},
  load(mode){
    if(!freePresets[mode])return;
    this.stop();this.preset=mode;let p=mode==='custom'&&Array.isArray(save.workshop?.parts)?save.workshop.parts:freePresets[mode].parts;
    this.parts=p.map((q,i)=>({...q,id:i+1}));this.nextId=this.parts.length+1;this.id=this.parts.find(p=>!p.fixed)?.id||null;
    this.world=null;this.initialized=true;this.refresh();this.draw();
  },
  refresh(){const a=freePresets[this.preset];$('free-mode').value=this.preset;$('free-objective').textContent=a.desc;$('free-status').textContent=this.playing?'장치 작동 중':this.world?.won?'성공!':'조립 모드';$('free-snap').textContent=this.snap?'자석 맞춤 켜짐':'자석 맞춤 꺼짐';const p=this.parts.find(x=>x.id===this.id);$('free-angle').textContent=p?(p.type==='ball'?'구슬 선택됨':Math.round(p.a)+'°'):'부품을 선택하세요';$('play').textContent=this.playing?'⏸ 멈추기':'▶ 작동';$('free-wins').textContent=(save.workshopWins||[]).length+' / 3 도전 성공'},
  add(type){this.initialize();if(this.playing){toast('먼저 장치를 멈추세요.');return}if(this.preset!=='custom'&&type==='ball'){toast('도전에서는 시작 구슬을 사용하세요. 나만의 장치에서 구슬을 추가할 수 있어요.');return}if(this.preset==='gears'&&type==='motor'){toast('고정된 모터의 동력을 목표 톱니에 전달하세요.');return}if(this.parts.length>=30){toast('부품은 30개까지 놓을 수 있어요.');return}const id=this.nextId++;this.parts.push({id,type,x:340+(id%4)*45,y:120+(id%3)*45,a:0,...(type==='rod'?{len:220}:{})});this.id=id;this.world=null;tone();this.refresh();this.draw()},
  rotate(d){const p=this.parts.find(x=>x.id===this.id);if(!p||p.fixed||p.type==='ball'||this.playing)return;p.a=(p.a+d+360)%360;this.world=null;tone();this.refresh();this.draw()},
  length(d){const p=this.parts.find(x=>x.id===this.id);if(p?.type!=='rod'||this.playing)return;p.len=clamp((p.len||220)+d,80,520);this.draw()},
  delete(){if(this.playing)return;this.parts=this.parts.filter(p=>p.id!==this.id||p.fixed);this.id=null;this.world=null;this.refresh();this.draw()},
  clear(){this.stop();this.parts=this.parts.filter(p=>p.fixed);this.id=null;this.world=null;this.refresh();this.draw()},
  toggleSnap(){this.snap=!this.snap;this.refresh()},
  saveLayout(){if(this.preset!=='custom'){toast('나만의 장치 모드에서 작품을 저장할 수 있어요.');return}save.workshop={parts:this.parts.map(p=>({...p}))};persist();toast('작품을 저장했어요!')},
  toggle(){this.initialize();if(this.playing){this.stop();this.draw();return}this.world=freeWorld(this.parts,this.preset);this.playing=true;this.frameTime=performance.now();this.refresh();this.loop(this.frameTime)},
  stop(){this.playing=false;cancelAnimationFrame(this.raf);this.world=null;if(this.initialized)this.refresh()},
  loop(now){if(!this.playing||current!=='free')return;let dt=Math.min(.06,Math.max(0,(now-this.frameTime)/1000));this.frameTime=now;while(dt>0){let s=Math.min(dt,1/120);freeStep(this.world,s);dt-=s}
    if(this.world.won){
      this.playing=false;const won=save.workshopWins||(save.workshopWins=[]);if(!won.includes(this.preset)){won.push(this.preset);gain([12,8,1]);persist();toast('공방 도전 성공! 나무 +12 · 돌 +8 · 수정 +1')}else toast('공방 도전 성공!');success();this.refresh();$('free-status').textContent='성공! 장치가 작동했어요.';this.draw();return;
    }
    if(this.world.elapsed>=15&&this.preset!=='custom'){this.playing=false;this.refresh();$('free-status').textContent='다시 조립해 보세요!';this.draw();return}
    this.draw();this.raf=requestAnimationFrame(t=>this.loop(t));
  },
  view(){const r=$('fc').getBoundingClientRect(),s=Math.min(r.width/FW,r.height/FH);return {s,ox:(r.width-FW*s)/2,oy:(r.height-FH*s)/2}},
  pt(e){const p=point(e,$('fc')),v=this.view();return {x:(p.x-v.ox)/v.s,y:(p.y-v.oy)/v.s}},
  draw(){this.initialize();const res=canvas('fc');if(!res)return;const {c,w,h}=res;workbench(c,w,h);const v=this.view();c.save();c.translate(v.ox,v.oy);c.scale(v.s,v.s);c.fillStyle='#f8ebcb';c.fillRect(0,0,FW,FH);c.strokeStyle='#c6b08255';c.lineWidth=1;for(let x=0;x<FW;x+=25){line(c,x,0,x,FH,'#c6b08255',1)}for(let y=0;y<FH;y+=25){line(c,0,y,FW,y,'#c6b08255',1)}
    const preset=freePresets[this.preset],p=this.world?.parts||this.parts,dirs=this.world?gearTrain(p):new Map();let selectedAngle=null;
    if(preset.terrain==='gap'){c.fillStyle='#71a7bf';c.fillRect(288,355,304,125);c.fillStyle='#8eb763';c.fillRect(0,355,288,125);c.fillRect(592,355,208,125);line(c,0,355,288,355,'#7a562f',9);line(c,592,355,800,355,'#7a562f',9)}
    else{c.fillStyle='#a7c87c';c.fillRect(0,448,800,32);line(c,0,448,800,448,'#8b693a',7)}
    if(preset.goal){const g=preset.goal;c.save();c.strokeStyle='#38895b';c.lineWidth=5;c.setLineDash([7,5]);c.beginPath();c.arc(g.x,g.y,30,0,Math.PI*2);c.stroke();c.restore();textAt(c,'목표',g.x,g.y-45,20,'#276b43')}
    for(const part of p){if(part.type==='ball')continue;
      if(['motor','gear','target'].includes(part.type))gearArt(c,part.x,part.y,part.a,part.type,dirs.get(part.id));
      else{c.save();c.translate(part.x,part.y);c.rotate(rad(part.a));if(part.type==='rod'){beam(c,-(part.len||210)/2,0,(part.len||210)/2,0,'#cf9a58',16);joint(c,0,0,8)}
      else{const pts=part.type==='tri'?[[-50,40],[50,40],[-50,-40]]:[[-40,-33],[40,-33],[40,33],[-40,33]];c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=part.type==='tri'?'#8bb965':'#edc064';c.fill();c.strokeStyle='#835c30';c.lineWidth=5;c.stroke()}c.restore()}
      if(part.id===this.id&&!this.playing&&!this.world){c.save();c.strokeStyle='#3283ac';c.lineWidth=3;c.setLineDash([7,5]);c.beginPath();c.arc(part.x,part.y,part.type==='rod'?27:59,0,7);c.stroke();c.restore();selectedAngle=part}
    }
    const balls=this.world?.balls||p.filter(x=>x.type==='ball');for(const b of balls){c.beginPath();c.arc(b.x,b.y,13,0,7);c.fillStyle='#dd6d42';c.fill();c.lineWidth=3;c.strokeStyle='#834328';c.stroke();c.beginPath();c.arc(b.x-4,b.y-4,4,0,7);c.fillStyle='#ffdb9e';c.fill();if(b.id===this.id&&!this.world){c.strokeStyle='#287aa6';c.lineWidth=3;c.beginPath();c.arc(b.x,b.y,20,0,7);c.stroke()}}
    c.restore();
    if(selectedAngle){
      const size=typeof diagramAngleSize==='function'?diagramAngleSize(w,h):22;
      const x=v.ox+selectedAngle.x*v.s,y=v.oy+selectedAngle.y*v.s;
      if(typeof boardTag==='function')boardTag(c,Math.round(selectedAngle.a)+'°',x,y-Math.max(65*v.s,size*1.35),size,w,h,'#216887','#3283ac','#fff9e8');
      else textAt(c,Math.round(selectedAngle.a)+'°',x,Math.max(size,y-65*v.s),size,'#216887');
    }
  }
});
const fc=$('fc');
fc.addEventListener('pointerdown',e=>{
  if(Free.playing)return;Free.initialize();Free.world=null;const pt=Free.pt(e);
  let hit=[...Free.parts].reverse().find(p=>{if(p.fixed)return false;let d=Math.hypot(pt.x-p.x,pt.y-p.y);if(p.type==='rod'){let a=rotatePt(pt.x-p.x,pt.y-p.y,-p.a);return Math.abs(a.y)<22&&Math.abs(a.x)<(p.len||210)/2+12}return d<(p.type==='ball'?26:59)});
  if(hit){Free.id=hit.id;Free.drag={pointerId:e.pointerId,dx:hit.x-pt.x,dy:hit.y-pt.y};fc.setPointerCapture(e.pointerId);Free.refresh();Free.draw();e.preventDefault()}
});
fc.addEventListener('pointermove',e=>{if(Free.drag?.pointerId!==e.pointerId)return;const p=Free.parts.find(x=>x.id===Free.id);if(!p)return;let pt=Free.pt(e);p.x=clamp(pt.x+Free.drag.dx,15,785);p.y=clamp(pt.y+Free.drag.dy,15,435);Free.draw();e.preventDefault()});
['pointerup','pointercancel','lostpointercapture'].forEach(name=>fc.addEventListener(name,e=>{if(Free.drag?.pointerId!==e.pointerId)return;Free.drag=null;const p=Free.parts.find(x=>x.id===Free.id);if(p&&Free.snap){
  if(['gear','motor'].includes(p.type)){const gears=Free.parts.filter(g=>g.id!==p.id&&['gear','motor','target'].includes(g.type)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));const g=gears[0];let d=g?Math.hypot(p.x-g.x,p.y-g.y):0;if(g&&d>60&&d<140){let a=Math.atan2(p.y-g.y,p.x-g.x);if(Math.abs(Math.sin(a))<.32)a=Math.cos(a)>0?0:Math.PI;if(Math.abs(Math.cos(a))<.32)a=Math.sin(a)>0?Math.PI/2:-Math.PI/2;p.x=g.x+100*Math.cos(a);p.y=g.y+100*Math.sin(a)}else{p.x=Math.round(p.x/5)*5;p.y=Math.round(p.y/5)*5}}
  else{p.x=Math.round(p.x/5)*5;p.y=Math.round(p.y/5)*5}
}Free.refresh();Free.draw()}));
