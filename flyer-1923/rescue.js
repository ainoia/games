/* 흩어진 친구 모으기: 본편을 마친 뒤 이어서 하는 놀이. 골목과 순사 자리가 판마다 새로 생긴다. */
const RKEY='flyer1923x';
const rload=()=>{try{return JSON.parse(localStorage.getItem(RKEY))||{}}catch(e){return{}}};
const rsave=o=>{try{localStorage.setItem(RKEY,JSON.stringify({...rload(),...o}))}catch(e){}};
const KINDS=['friend','friend2','friend3','child'],D4=[[1,0],[-1,0],[0,1],[0,-1]];
const rnd=n=>Math.floor(Math.random()*n),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* 판이 올라갈수록 넓어지고 순사와 친구가 는다 */
const plan=n=>({w:Math.min(21,11+2*Math.ceil(n/2)),h:Math.min(27,15+2*Math.ceil(n/2)),cops:Math.min(9,2+n),friends:Math.min(6,2+Math.ceil(n/2))});

function maze(w,h){const m=Array.from({length:h},()=>Array(w).fill('#'));m[h-2][1]='.';
 const st=[[1,h-2]];while(st.length){const [x,y]=st[st.length-1];const n=shuffle(D4.slice()).find(([a,b])=>{const X_=x+2*a,Y_=y+2*b;return X_>0&&Y_>0&&X_<w-1&&Y_<h-1&&m[Y_][X_]==='#'});
  if(!n){st.pop();continue}m[y+n[1]][x+n[0]]='.';m[y+2*n[1]][x+2*n[0]]='.';st.push([x+2*n[0],y+2*n[1]])}
 /* 담을 더 터서 돌아갈 길을 만든다 */
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)if(m[y][x]==='#'&&(x+y)%2===1&&Math.random()<.38)m[y][x]='.';
 return m}

/* 순사가 돌 길: 네모나게 도는 길과 곧은 길 */
function beats(m,start,count){const w=m[0].length,h=m.length,open_=(x,y)=>m[y]&&m[y][x]&&m[y][x]!=='#';
 const line=(a,b)=>{const out=[],n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));for(let i=0;i<=n;i++)out.push([a[0]+Math.sign(b[0]-a[0])*i,a[1]+Math.sign(b[1]-a[1])*i]);return out};
 const loop=r=>r.flatMap((a,i)=>line(a,r[(i+1)%r.length]));
 const cand=[];
 for(let y=1;y<h-1;y+=2)for(let x=1;x<w-1;x+=2)for(const dw of [2,4,6])for(const dh of [2,4]){const r=[[x,y],[x+dw,y],[x+dw,y+dh],[x,y+dh]];if(x+dw<w-1&&y+dh<h-1&&dw+dh>=6&&loop(r).every(([a,b])=>open_(a,b)))cand.push(r)}
 for(let y=1;y<h-1;y+=2){let a=1;for(let x=1;x<w;x++)if(!open_(x,y)){if(x-a>=4)cand.push([[a,y],[x-1,y]]);a=x+1}}
 for(let x=1;x<w-1;x+=2){let a=1;for(let y=1;y<h;y++)if(!open_(x,y)){if(y-a>=4)cand.push([[x,a],[x,y-1]]);a=y+1}}
 const used=new Map(),out=[];
 for(const r of shuffle(cand)){if(out.length>=count)break;const cells=loop(r);
  if(cells.some(([x,y])=>Math.abs(x-start[0])+Math.abs(y-start[1])<6))continue;
  if(cells.filter(c=>used.has(c+'')).length>cells.length*.25)continue;
  cells.forEach(c=>used.set(c+'',1));out.push(r)}
 return out}

/* 끝까지 갈 수 있는 판인지, 친구들까지 안 들키는 길이 있는지 미리 걸어 본다 */
function solvable(start,legs){ /* legs: {goals:갈 칸들, joins:닿으면 한 명이 따라붙는지} */
 const F=1/30,TF=9,SUB=3,frames=[];resetCops();for(let f=0;f<30*(window.__horizon||120);f++){if(f%SUB===0)frames.push(cops.map(c=>({x:c.x,y:c.y,dir:c.dir})));cops.forEach(c=>moveCop(c,F))}
 const cache=new Map();
 const watched=(x,y,i)=>{const k=i*1000+y*W+x;let v=cache.get(k);if(v===undefined){const o={x,y};v=frames[i].some(c=>seesAt(c,o));cache.set(k,v)}return v};
 const steps=TF/SUB,last=legs.length;
 /* (몇 번째 목표까지 왔는지, 칸)마다 하나씩 남기며 시간을 앞으로 보낸다. 목표에 일찍 닿는 것에만 매이지 않는다 */
 let cur=new Map([['0,'+start,{t:start,trail:[start],run:0,leg:0,n:0}]]);
 for(let s=0;(s+1)*steps<frames.length&&cur.size;s++){const next=new Map();
  for(const st of cur.values())for(const [dx,dy] of [[0,0],...D4]){const x=st.t[0]+dx,y=st.t[1]+dy;if(!free(x,y)||(x===FRIEND.x&&y===FRIEND.y))continue;
   const moved=dx||dy,trail=moved?[[x,y],...st.trail].slice(0,8):st.trail,n=st.n;let run=st.run,ok=true;
   for(let k=1;k<=steps;k++){const i=s*steps+k,late=k*2>steps,me=late?[x,y]:st.t;let seen=false;
    if(MAP[me[1]][me[0]]!=='h'){seen=watched(me[0],me[1],i);
     for(let j=1;!seen&&j<=n;j++){const p=(late||!moved?trail[j]:trail[j+1])||trail[trail.length-1];seen=watched(p[0],p[1],i)}}
    if(seen){if(++run>2){ok=false;break}}else run=Math.max(0,run-1)}
   if(!ok)continue;let leg=st.leg,m=n;const l=legs[leg];if(l.goals.some(c=>c[0]===x&&c[1]===y)){leg++;if(l.joins)m++;if(leg===last)return true}
   const key=leg+','+x+','+y,o=next.get(key);if(!o||o.run>run)next.set(key,{t:[x,y],trail,run,leg,n:m})}
  cur=next}
 return false}

function tour(start,friends,exit){const left=friends.slice(),legs=[];let at=start;
 while(left.length){left.sort((a,b)=>Math.abs(a[0]-at[0])+Math.abs(a[1]-at[1])-Math.abs(b[0]-at[0])-Math.abs(b[1]-at[1]));at=left.shift();legs.push({goals:[at],joins:true})}
 return [...legs,{goals:[exit]}]}
function build(n){const p=plan(n);
 for(let tries=0;tries<60;tries++){const count=Math.max(2,p.cops-Math.floor(tries/15));
  W=p.w;H=p.h;const m=maze(W,H),start=[1,H-2],exit=[W-2,1];
  const cells=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(m[y][x]==='.'&&(x+''!==start[0]+''||y!==start[1])&&!(x===exit[0]&&y===exit[1]))cells.push([x,y]);
  const far=(c,list,d)=>list.every(o=>Math.abs(c[0]-o[0])+Math.abs(c[1]-o[1])>=d);
  const friends=[];for(const c of shuffle(cells.slice()))if(friends.length<p.friends&&far(c,[start,exit,...friends],5))friends.push(c);
  const jars=[];for(const c of shuffle(cells.slice()))if(jars.length<count+2+Math.floor(n/3)&&far(c,jars,4)&&far(c,friends,1))jars.push(c);
  jars.forEach(([x,y])=>m[y][x]='h');
  if(friends.length<p.friends)continue;
  MAP=m.map(r=>r.join(''));BEATS=beats(m,start,count);if(BEATS.length<count)continue;
  if(solvable(start,tour(start,friends,exit)))return {start,exit,friends}}
 return null}

function rescueStart(n){
 today=false;L=0;doors=false;abil={look:false,stone:false,door:false};HOUSES=[];FRIEND={x:-9,y:-9};
 open(`<h1>${n}판</h1><p>골목을 새로 만들고 있어요…</p>`);
 setTimeout(()=>{const v=build(n);if(!v){rescueStart(n);return}
  START=v.start;EXIT={x:v.exit[0],y:v.exit[1]};reset();done=[];
  RS={n,total:v.friends.length,wait:v.friends.map(([x,y],i)=>({x,y,kind:KINDS[i%KINDS.length]})),saved:[]};
  open(`<h1>흩어진 친구 모으기 ${n}판</h1><p>골목에 흩어진 친구 <b>${RS.total}명</b>을 모두 데리고 깃발로 가요.</p><p><b style="color:#b0261a">따라오는 친구가 들켜도 안 돼요!</b><br>내가 장독 뒤에 숨으면 친구들도 함께 숨어요.<br>들키면, 숨은 뒤에 만난 친구는 제자리로 돌아가요.</p><div class="col"><button class="go" id="s">찾으러 가기</button></div>`);
  $('s').onclick=close},60)}

function rescueIntro(){const r=rload(),n=(r.best||0)+1;
 open(`<h1>흩어진 친구 모으기</h1><p>전단은 다 전했어요. 이제 골목에 흩어진 친구들을 데려와요.</p><p>${r.best?`지금까지 <b>${r.best}판</b>을 깼어요.`:'골목과 순사 자리는 판마다 새로 생겨요.'}</p><div class="col"><button class="go" id="s">${n}판 시작</button>${n>1?'<button id="one">1판부터</button>':''}<button id="home">첫 화면으로</button></div>`);
 $('s').onclick=()=>rescueStart(n);if($('one'))$('one').onclick=()=>rescueStart(1);$('home').onclick=()=>location.reload()}

/* 친구를 만남 */
function rescueStep(){
 const i=RS.wait.findIndex(f=>Math.hypot(P.x-f.x,P.y-f.y)<.5);
 if(i>=0){const f=RS.wait.splice(i,1)[0],k=followers.length,t=trail[k+1]||trail[trail.length-1]||[P.x,P.y];followers.push({x:t[0],y:t[1],kind:f.kind,home:[f.x,f.y]});good();goal();say(RS.wait.length?`친구를 만났어요! ${RS.wait.length}명 남았어요.`:'모두 모였어요! 깃발로 가요.',2200)}
 if(!RS.wait.length&&Math.hypot(P.x-EXIT.x,P.y-EXIT.y)<.5){const n=RS.n,best=Math.max(n,rload().best||0);rsave({best});good();
  open(`<h1>${n}판 성공!</h1><p>친구 ${RS.total}명을 모두 데려왔어요.<br>가장 많이 간 판: <b>${best}판</b></p><div class="col"><button class="go" id="s">${n+1}판 가기</button><button id="home">그만하기</button></div>`);
  $('s').onclick=()=>rescueStart(n+1);$('home').onclick=()=>location.reload()}}
/* 들켰을 때: 마지막으로 숨은 곳에서 다시. 그 뒤에 만난 친구는 제자리로 */
function rescueCaught(friend){
 const back=followers.splice(RS.saved.length);back.forEach(f=>RS.wait.push({x:f.home[0],y:f.home[1],kind:f.kind}));
 trail=[];followers.forEach(f=>{f.x=P.x;f.y=P.y});goal();
 say((friend?'친구가 들켰어요!':'순사에게 들켰어요!')+(back.length?` 친구 ${back.length}명이 제자리로 돌아갔어요.`:' 숨었던 곳에서 다시 해요.'),3200)}
