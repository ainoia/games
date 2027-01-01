'use strict';
const $=i=>document.getElementById(i);
/* # 담·지붕, . 길, h 숨는 곳 */
const MAP1=[
'#################',
'#.....#.....#...#',
'#.###.#.###.#.#.#',
'#.###...###...#.#',
'#.###.#.###.#.#.#',
'#h....#....h#...#',
'###.###.#.###.###',
'#.......#.......#',
'#.#####.#.#####.#',
'#.#####...#####.#',
'#.#####.#h#####.#',
'#...h...#...h...#',
'#.###.#####.###.#',
'#.###.......###.#',
'#.###.##.##.###.#',
'#.....##h##.....#',
'##.######.#####.#',
'#..h....#.....h.#',
'#.####.......##.#',
'#.####.##.##.##.#',
'#......##.##....#',
'#.###h....#..##h#',
'#################'];
const BEATS1=[
 [[1,1],[5,1],[5,5],[1,5]],
 [[11,3],[13,3],[13,1],[15,1],[15,5],[13,5],[13,3]],
 [[7,11],[7,7],[1,7],[1,11]],
 [[15,7],[15,11],[9,11],[9,7]],
 [[5,13],[11,13]],
 [[1,17],[6,17],[6,20],[1,20]]];
let W=17,H=23;
const vflip=m=>m.slice().reverse(),hflip=m=>m.map(r=>[...r].reverse().join(''));
const poke=(m,list,ch)=>{const a=m.map(r=>[...r]);list.forEach(([x,y])=>a[y][x]=ch);return a.map(r=>r.join(''))};
let MAP,BEATS,HOUSES,FRIEND,EXIT,START,L=0,doors=false;
const free=(x,y)=>{const c=MAP[y]&&MAP[y][x];return !!c&&c!=='#'&&(c!=='d'||doors)};
/* 그림 파일이 art 폴더에 있으면 쓰고, 없으면 코드로 그린다 */
const ART={};
['player','today','sunsa','friend','child','hide','house1','house1b','house2','house2b','house3','house3b',
 'ground','roof','tground','troof','b_school','b_park','b_home','b_play','b_stairs','b_tree','town','friend2','friend3','bisa1','bisa2','bisastone','mystone','ddak1','ddak2','ddakji1','ddakji2',
 ...[4,5,6,7,8,9].flatMap(n=>['house'+n,'house'+n+'b']),...[1,2,3,4,5].flatMap(n=>['t'+n,'t'+n+'b']),'wall','window','windowlit','flag','jegibg','jegi','kick1','kick2','title','march',
 ...['player','sunsa','child','today'].flatMap(k=>['front','back','side'].flatMap(d=>[k+'_'+d+'1',k+'_'+d+'2']))].forEach(n=>{const i=new Image();i.onload=()=>ART[n]=i;i.src='art/'+n+'.webp'});

const PROMISES=['어린이를 존중해 주세요','어린이에게 일을 시키지 마세요','어린이에게 배우고 놀 곳을 주세요'];
const H_=(at,ans,say,see,after)=>({at,ans,say,see,after});
const LEVELS=[
 {name:'첫째 골목',map:MAP1,beats:BEATS1,start:[9,20],friend:[15,20],exit:[1,21],houses:[
  H_([2,2],0,'"쪼그만 게 뭘 안다고! 저리 가!"','아이가 말을 꺼내다가 고개를 푹 숙여요.','"그래, 네 말도 들어 보마."'),
  H_([10,2],1,'"해 지기 전에 지게를 세 번 더 져라."','아이 어깨보다 큰 짐이 놓여 있어요.','"그 짐은 내가 지마. 다녀오너라."'),
  H_([3,10],2,'"밖에 나가면 갈 데가 어디 있니."','아이가 혼자 벽에 금만 긋고 있어요.','"우리 마당에서 다 같이 놀려무나."')]},
 {name:'둘째 골목',map:poke(vflip(MAP1),[[6,9],[10,15]],'.'),beats:BEATS1.map(r=>r.map(([x,y])=>[x,22-y])),start:[9,2],friend:[15,2],exit:[1,1],houses:[
  H_([13,18],1,'"아기 업고 이 빨래까지 다 해 놓아라."','아이 등에는 아기가, 앞에는 빨래가 산더미예요.','"아기는 내가 업으마. 나가 보렴."'),
  H_([2,14],2,'"글은 배워서 뭐 하게. 담이나 그만 넘봐라."','아이가 담 너머를 까치발로 훔쳐봐요.','"그래, 너도 가서 배워 보렴."'),
  H_([10,6],0,'"애들은 빠져 있어라."','아이가 말하려다 입을 꾹 다물어요.','"네 생각은 어떠니? 말해 보렴."')]},
 {name:'셋째 골목',map:poke(hflip(vflip(MAP1)),[[6,1],[5,6],[11,6],[8,15],[1,16]],'d'),beats:BEATS1.map(r=>r.map(([x,y])=>[16-x,22-y])),start:[7,2],friend:[1,2],exit:[15,1],houses:[
  H_([3,18],0,'"야, 이놈아! 냉큼 갔다 오지 못해!"','아이가 어깨를 움찔해요.','"얘야, 이것 좀 부탁해도 되겠니?"'),
  H_([13,12],1,'"물 다 길을 때까지 놀 생각 마라."','아이가 제 몸만 한 물지게에 비틀거려요.','"물은 내가 길으마. 팽이 치고 오너라."'),
  H_([3,6],2,'"방에서 꼼짝 말고 있어라."','아이가 창살 너머만 바라봐요.','"문 열어 두마. 마당에서 뛰어놀아라."')]}];
const SAVE='flyer1923';
let abil={look:false,stone:false,door:false},lure=null,aim=false,cool=0,today=false;
const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify({L,abil,today}))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem(SAVE))}catch(e){return null}};
const wallOk=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1&&MAP[y][x]==='#';
/* 원하는 자리에서 가장 가까운, 문 앞이 길인 담을 집으로 삼는다 */
function place(at){let best=null;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!wallOk(x,y))continue;const door=[[x,y+1],[x-1,y],[x+1,y],[x,y-1]].find(([a,b])=>MAP[b][a]==='.');if(!door)continue;const d=Math.abs(x-at[0])+Math.abs(y-at[1]);if(!best||d<best.d)best={d,x,y,door}}return best}
/* 친구는 길을 막지 않는 자리에 선다 */
function seat(at){const cells=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(MAP[y][x]==='.'||MAP[y][x]==='h')cells.push([x,y]);
 const open_=cells.filter(c=>MAP[c[1]][c[0]]==='.').sort((a,b)=>Math.abs(a[0]-at[0])+Math.abs(a[1]-at[1])-Math.abs(b[0]-at[0])-Math.abs(b[1]-at[1]));
 for(const f of open_){const seen=new Set([cells.find(c=>c+''!==f+'')+'']),q=[cells.find(c=>c+''!==f+'')];while(q.length){const [x,y]=q.shift();for(const [a,b] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){const k=a+','+b;if(!seen.has(k)&&free(a,b)&&k!==f+''){seen.add(k);q.push([a,b])}}}if(seen.size>=cells.length-1)return f}return open_[0]}
function loadLevel(n){L=n;today=false;W=17;H=23;const v=LEVELS[n];MAP=v.map;BEATS=v.beats;doors=false;
 const h=v.houses.map(h=>{const p=place(h.at);return {...h,x:p.x,y:p.y,door:p.door}});HOUSES=h;
 const f=seat(v.friend);FRIEND={x:f[0],y:f[1]};EXIT={x:v.exit[0],y:v.exit[1]};START=v.start}
let P,cops,state,done,pal,safe,path,idle,last=0,keys={},near=null;
function reset(){
 P={x:START[0],y:START[1]};safe={...P};path=[];done=[false,false,false];pal=false;idle=0;followers=[];trail=[];lure=null;aim=false;cool=0;doors=false;
 resetCops();
}
let followers=[],trail=[];
function resetCops(){lure=null;cops=(today?[]:BEATS).map(r=>({x:r[0][0],y:r[0][1],i:1,dir:Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]),wait:0,seen:0,route:r}))}

/* 소리 */
let ac;function beep(f,d=.12,type='triangle',when=0,v=.12){try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const good=()=>[523,659,784].forEach((f,i)=>beep(f,.18,'triangle',i*.09)),bad=()=>beep(150,.25,'sawtooth',0,.07);

function say(t,ms=2600){$('msg').textContent=t;clearTimeout(say.t);if(ms)say.t=setTimeout(()=>$('msg').textContent='',ms)}
function open(html){$('card').innerHTML=html;$('veil').hidden=false;$('top').hidden=true;state='card';path=[];keys={};if(typeof drop==='function'&&$('stick'))$('stick').firstChild.style.transform='';$('act').hidden=true;$('stone').hidden=true;say('')}
function close(){$('veil').hidden=true;$('top').hidden=false;state='play';idle=0;goal()}
function goal(){
 const n=done.filter(Boolean).length;
 if(today){$('gtxt').textContent='? 표시를 찾아 오늘의 동네를 살펴요';$('count').textContent=`살핀 곳 ${done.filter(Boolean).length}/${done.length}`;return}
 $('gtxt').textContent=n===3?'골목 끝 깃발로 가요':'집 창문을 살피고 전단을 전해요';
 $('count').textContent=`${LEVELS[L].name} · 전한 집 ${n}/3`;
}

/* 길 찾기 */
function route(a,b){const q=[[a.x,a.y]],from=new Map([[a.x+','+a.y,null]]);
 while(q.length){const [x,y]=q.shift();if(x===b.x&&y===b.y){const r=[];let k=x+','+y;while(from.get(k)!==null){r.unshift(k.split(',').map(Number));k=from.get(k)}return r}
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(free(nx,ny)&&!from.has(k)&&!(nx===FRIEND.x&&ny===FRIEND.y)){from.set(k,x+','+y);q.push([nx,ny])}}}
 return null}

/* 순사의 눈 */
const RANGE=3.8,HALF=.64,COPSPEED=1.9,SPOT=.35;
function clear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d*8);for(let i=1;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(!free(Math.round(x),Math.round(y)))return false}return true}
const hidden=()=>!today&&MAP[Math.round(P.y)][Math.round(P.x)]==='h';
function sees(cop){if(hidden())return false;const dx=P.x-cop.x,dy=P.y-cop.y,d=Math.hypot(dx,dy);if(d>RANGE)return false;
 let a=Math.atan2(dy,dx)-cop.dir;a=Math.atan2(Math.sin(a),Math.cos(a));return (Math.abs(a)<HALF||d<.7)&&clear(cop.x,cop.y,P.x,P.y)}
function moveCop(cop,dt){const [tx,ty]=cop.route[cop.i];
 if(cop.lure>0){cop.lure-=dt;let a=Math.atan2(cop.ly-cop.y,cop.lx-cop.x)-cop.dir;a=Math.atan2(Math.sin(a),Math.cos(a));cop.dir+=Math.max(-5*dt,Math.min(5*dt,a));return}
 if(cop.wait>0){cop.wait-=dt;let a=Math.atan2(ty-cop.y,tx-cop.x)-cop.dir;a=Math.atan2(Math.sin(a),Math.cos(a));cop.dir+=Math.max(-4*dt,Math.min(4*dt,a))}
 else{cop.dir=Math.atan2(ty-cop.y,tx-cop.x);if(step(cop,tx,ty,COPSPEED*dt)){cop.i=(cop.i+1)%cop.route.length;cop.wait=.8}}}
function step(o,tx,ty,s){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(d<=s){o.x=tx;o.y=ty;return true}o.x+=dx/d*s;o.y+=dy/d*s;return false}

function update(dt){
 if(state!=='play')return;idle+=dt;
 if(!path.length){const k=keys.ArrowUp||keys.w?[0,-1]:keys.ArrowDown||keys.s?[0,1]:keys.ArrowLeft||keys.a?[-1,0]:keys.ArrowRight||keys.d?[1,0]:null;
  if(k){const x=Math.round(P.x)+k[0],y=Math.round(P.y)+k[1];if(free(x,y)&&!(x===FRIEND.x&&y===FRIEND.y))path=[[x,y]];idle=0}}
 if(path.length){if(step(P,path[0][0],path[0][1],3.4*dt)){path.shift();trail.unshift([P.x,P.y]);trail.length=Math.min(trail.length,8);if(hidden()){safe={x:P.x,y:P.y};say('장독 뒤에 숨었어요. 여기서는 안 보여요.',1600)}}}
 followers.forEach((f,i)=>{const t=trail[i+1];if(t)step(f,t[0],t[1],3.6*dt)});
 /* 순사 */
 let caught=false;
 for(const c of cops){moveCop(c,dt);if(sees(c)){c.seen+=dt;if(c.seen>SPOT)caught=true}else c.seen=Math.max(0,c.seen-dt)}
 if(caught){bad();P={x:safe.x,y:safe.y};path=[];trail=[];followers.forEach(f=>{f.x=P.x;f.y=P.y});resetCops();say('순사에게 들켰어요! 숨었던 곳에서 다시 해요.',2800)}
/* 돌 소리 */
 if(cool>0)cool-=dt;if(lure){lure.t-=dt;if(lure.t<=0)lure=null}
 const sb=$('stone');sb.hidden=!abil.stone||today;if(!sb.hidden){const t=cool>0?`돌 줍는 중 ${Math.ceil(cool)}`:aim?'던질 곳을 눌러요':'돌 던지기';if(sb.textContent!==t)sb.textContent=t;sb.style.opacity=cool>0?.5:1}
 /* 쪽문: 잠겨 있으면 알려 주고, 열린 뒤 지나가면 알려 준다 */
 if(!today&&L===2){const rx=Math.round(P.x),ry=Math.round(P.y),on=MAP[ry][rx]==='d',by=!doors&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>MAP[ry+b]&&MAP[ry+b][rx+a]==='d');
  if(by&&!byDoor)say(LOCKED,3200);if(on&&!onDoor){say('쪽문으로 질러가요!',1800);beep(700,.1)}byDoor=by;onDoor=on}
 /* 가까이 있는 것 */
 near=null;const at=(x,y)=>Math.hypot(P.x-x,P.y-y)<.6;
 HOUSES.forEach((h,i)=>{if(!done[i]&&at(...h.door))near={t:today?'살펴보기':'창문 살펴보기',f:()=>today?spot(i):house(i)}});
 if(!today&&!pal&&Math.hypot(P.x-FRIEND.x,P.y-FRIEND.y)<1.3)near={t:GAMES[L].btn,f:GAMES[L].intro};
 const b=$('act');if(near){if(b.hidden||b.textContent!==near.t){b.textContent=near.t;b.className='go';b.hidden=false}}else b.hidden=true;
 if(!today&&done.every(Boolean)&&at(EXIT.x,EXIT.y))finish();
 if(idle>9){idle=0;say(near?'노란 버튼을 눌러요.':done.every(Boolean)?'깃발이 있는 곳을 눌러 가요.':'가고 싶은 길을 눌러요. 반짝이는 화살표를 따라가 봐요.',3500);nudge=4}
 if(nudge>0)nudge-=dt;
}
let nudge=0;

/* 그리기 */
const touch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
const cv=$('map'),g=cv.getContext('2d');let S,baseS,ox,oy,vw,vh;
function size(){const d=Math.min(2,devicePixelRatio||1);vw=innerWidth;vh=innerHeight;cv.width=vw*d;cv.height=vh*d;cv.style.width=vw+'px';cv.style.height=vh+'px';g.setTransform(d,0,0,d,0,0);
 baseS=S=Math.round(Math.max(38,Math.min(60,Math.min(vw,vh)/10.5)))}
addEventListener('resize',size);size();
function cam(){ /* 지도가 화면을 가득 채우고, 단추들은 그 위에 비쳐 보이게 놓인다 */
 S=today?Math.ceil(Math.min(vh<=480?46:64,Math.max(vw/W,vh/H))):Math.max(baseS,Math.ceil(vw/W),Math.ceil(vh/H));
 const fw=W*S,fh=H*S;
 /* 가장자리에 서도 안내 상자·조이스틱·단추에 가리지 않게, 지도 밖까지 밀어서 보여 준다 */
 const wide=touch&&vw>vh,gb=$('goal').getBoundingClientRect(),T=(gb.height?gb.bottom:80)+8,B=wide?16:touch?180:64,L=wide?180:0,R=L;
 const fit=(v,full,a,b,len)=>{const lo=v-b-full,hi=a;return lo>hi?(lo+hi)/2:Math.max(lo,Math.min(hi,len))};
 ox=fit(vw,fw,L,R,vw/2-(P.x+.5)*S);oy=fit(vh,fh,T,B,vh/2-(P.y+.5)*S)}
function el(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
/* 걷는 모습: 움직인 방향을 보고 앞·뒤·옆 그림을 번갈아 쓴다. 그림이 없으면 서 있는 그림을 통통 튀긴다 */
function walker(c,x,y,s,kind,o,t){
 const dx=o.x-(o.px??o.x),dy=o.y-(o.py??o.y),moving=Math.hypot(dx,dy)>.001;o.px=o.x;o.py=o.y;
 if(moving){o.face=Math.abs(dx)>Math.abs(dy)?'side':dy<0?'back':'front';if(Math.abs(dx)>.001)o.left=dx<0}
 const beat=Math.floor(t/170)%2,img=moving&&ART[kind+'_'+(o.face||'front')+(beat+1)];
 const hop=moving?Math.abs(Math.sin(t/170*Math.PI/1))*s*.07:0,tilt=moving&&!img?(beat?.07:-.07):0;
 el(c,x,y,s*.24,s*.07,'rgba(0,0,0,.22)');
 c.save();c.translate(x,y-hop);c.rotate(tilt);if(o.left&&(o.face==='side'||!img))c.scale(-1,1);
 if(img){const w=s*img.width/img.height;c.drawImage(img,-w/2,-s,w,s)}else person(c,0,0,s,kind);c.restore()}
/* 사람: (x,y)는 발밑 가운데, s는 키 */
function person(c,x,y,s,kind){
 const img=ART[kind];if(img){const w=s*img.width/img.height;c.drawImage(img,x-w/2,y-s,w,s);return}
 const cop_=kind==='sunsa',body={player:'#f4efe2',friend:'#7fa6c9',child:'#e8a0a0',sunsa:'#26262e',adult:'#8c7a5a'}[kind]||'#e8a0a0';
 el(c,x,y,s*.28,s*.08,'rgba(0,0,0,.22)');
 c.fillStyle=cop_?'#26262e':'#4a3b2c';c.fillRect(x-s*.17,y-s*.26,s*.13,s*.26);c.fillRect(x+s*.04,y-s*.26,s*.13,s*.26);
 c.fillStyle=body;c.beginPath();c.moveTo(x-s*.27,y-s*.2);c.lineTo(x-s*.17,y-s*.56);c.lineTo(x+s*.17,y-s*.56);c.lineTo(x+s*.27,y-s*.2);c.fill();
 el(c,x,y-s*.72,s*.2,s*.19,'#f1c9a0');
 el(c,x,y-s*.82,s*.22,s*.12,cop_?'#15151c':'#2b1d14');
 if(cop_){c.fillStyle='#d9b23a';c.fillRect(x-s*.22,y-s*.82,s*.44,s*.04)}
 el(c,x-s*.07,y-s*.7,s*.025,s*.03,'#222');el(c,x+s*.07,y-s*.7,s*.025,s*.03,'#222');
 if(kind==='player'){c.fillStyle='#b98a4a';c.fillRect(x+s*.1,y-s*.45,s*.2,s*.2);c.fillStyle='#fff';c.fillRect(x+s*.13,y-s*.49,s*.14,s*.07)}
}
const X=x=>ox+(x+.5)*S,Y=y=>oy+(y+.5)*S;
/* 큰 무늬 그림 한 장을 4x4칸에 나눠 깐다 */
function tile(img,x,y,px,py){const w=img.width/4,h=img.height/4;g.drawImage(img,((x%4+4)%4)*w,((y%4+4)%4)*h,w,h,px,py,S+1,S+1)}
function draw(t){
 cam();g.fillStyle=today?'#a9cd7e':'#b99a6a';g.fillRect(0,0,vw,vh);
 for(let y=Math.floor(-oy/S);y<Math.ceil((vh-oy)/S);y++)for(let x=Math.floor(-ox/S);x<Math.ceil((vw-ox)/S);x++){const px=ox+x*S,py=oy+y*S,cell=(MAP[y]&&MAP[y][x])||'#';
  if(today)continue;g.fillStyle=(x+y)%2?'#e3cb9b':'#dfc592';g.fillRect(px,py,S+1,S+1);const gi=ART.ground;if(gi)tile(gi,x,y,px,py);
  if(cell==='d'){g.fillStyle=doors?'rgba(90,58,34,.35)':'#8a5a30';g.fillRect(px+S*.08,py+S*.08,S*.84,S*.84);g.strokeStyle='#ffcf4a';g.lineWidth=3;g.strokeRect(px+S*.08,py+S*.08,S*.84,S*.84);if(!doors){g.beginPath();g.moveTo(px+S*.5,py+S*.1);g.lineTo(px+S*.5,py+S*.9);g.stroke()}}
  if(cell==='#'){const roof=y>0&&y<H-1&&x>0&&x<W-1;g.fillStyle=today?'#6f9b7a':roof?'#55606b':'#8d7b66';g.fillRect(px,py,S+1,S+1);const ri=ART[today?'troof':'roof'];
   g.strokeStyle=ri||today?'transparent':roof?'#3b434d':'#6c5c4a';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();if(roof){g.moveTo(px+i*S/4,py);g.lineTo(px+i*S/4,py+S)}else{g.moveTo(px,py+i*S/4);g.lineTo(px+S,py+i*S/4)}g.stroke()}
   if(ri){tile(ri,x,y,px,py);if(!roof){g.fillStyle='rgba(40,25,10,.35)';g.fillRect(px,py,S+1,S+1)}}
   if(free(x,y+1)&&!today){if(ART.wall)g.drawImage(ART.wall,px,py+S*.5,S+1,S*.5);else{g.fillStyle='#a5825a';g.fillRect(px,py+S*.72,S+1,S*.28)}}}}
 /* 집 창문 */
 if(today)town();else HOUSES.forEach((h,i)=>{const [dx,dy]=h.door,px=X(dx+(h.x-dx)),py=Y(h.y);
  const wi=ART[done[i]?'windowlit':'window'];if(wi)g.drawImage(wi,px-S*.45,py-S*.45,S*.9,S*.9);else{g.fillStyle=done[i]?'#ffe27a':'#f3e9cf';g.fillRect(px-S*.34,py-S*.34,S*.68,S*.68);g.strokeStyle='#5a3a22';g.lineWidth=3;g.strokeRect(px-S*.34,py-S*.34,S*.68,S*.68);
  g.beginPath();g.moveTo(px,py-S*.34);g.lineTo(px,py+S*.34);g.moveTo(px-S*.34,py);g.lineTo(px+S*.34,py);g.stroke()}
  if(!done[i]){const b=Math.sin(t/300)*3;el(g,X(dx),Y(dy)+b,S*.2,S*.2,'#fff6df');g.fillStyle='#9b3a22';g.font=`bold ${S*.3}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('…',X(dx),Y(dy)+b-S*.06)}
  else{el(g,X(dx),Y(dy),S*.18,S*.18,'#3f8f4a');g.strokeStyle='#fff';g.beginPath();g.moveTo(X(dx)-S*.09,Y(dy));g.lineTo(X(dx)-S*.02,Y(dy)+S*.07);g.lineTo(X(dx)+S*.1,Y(dy)-S*.07);g.stroke()}});
 /* 장독 */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!today&&MAP[y][x]==='h'){if(ART.hide){const h=S*ART.hide.height/ART.hide.width;g.drawImage(ART.hide,ox+x*S,oy+(y+1)*S-h,S,h)}else[[-.2,.08,.22],[.2,.12,.18],[0,-.12,.2]].forEach(([a,b,r])=>{el(g,X(x)+a*S,Y(y)+b*S,r*S,r*S*1.1,'#6b3f26');el(g,X(x)+a*S,Y(y)+b*S-r*S*.8,r*S*.8,r*S*.3,'#8a5636')})}
 /* 깃발 */
 if(today){}else if(ART.flag)g.drawImage(ART.flag,X(EXIT.x)-S*.6,Y(EXIT.y)-S*.8,S*1.2,S*1.2);else{g.fillStyle='#5a3a22';g.fillRect(X(EXIT.x)-2,Y(EXIT.y)-S*.4,4,S*.8);g.fillStyle=done.every(Boolean)?'#e2432a':'#a99';g.beginPath();g.moveTo(X(EXIT.x),Y(EXIT.y)-S*.4);g.lineTo(X(EXIT.x)+S*.4,Y(EXIT.y)-S*.25);g.lineTo(X(EXIT.x),Y(EXIT.y)-S*.08);g.fill()}
 /* 돌 떨어진 곳과 던질 수 있는 거리 */
 if(lure){g.strokeStyle='#3a2618';g.lineWidth=3;for(let k=1;k<4;k++){g.beginPath();g.arc(X(lure.x),Y(lure.y),S*.2*k+Math.sin(t/90)*3,0,7);g.stroke()}}
 if(aim){g.strokeStyle='#fff';g.setLineDash([8,8]);g.lineWidth=3;g.beginPath();g.arc(X(P.x),Y(P.y),S*6,0,7);g.stroke();g.setLineDash([])}
 /* 망보기 친구: 순사가 갈 길 */
 if(abil.look){g.setLineDash([6,8]);g.strokeStyle='#8a1f14';g.lineWidth=3;for(const c of cops){g.beginPath();g.moveTo(X(c.x),Y(c.y));for(let k=0;k<2;k++){const r=c.route[(c.i+k)%c.route.length];g.lineTo(X(r[0]),Y(r[1]))}g.stroke()}g.setLineDash([])}
 /* 순사의 눈길: 담에 막히는 곳까지 */
 for(const c of cops){g.fillStyle=c.seen>0?'rgba(220,40,20,.5)':'rgba(230,90,30,.3)';g.beginPath();g.moveTo(X(c.x),Y(c.y));
  for(let i=0;i<=24;i++){const a=c.dir-HALF+2*HALF*i/24;let r=0;while(r<RANGE&&free(Math.round(c.x+Math.cos(a)*(r+.1)),Math.round(c.y+Math.sin(a)*(r+.1))))r+=.1;g.lineTo(X(c.x+Math.cos(a)*r),Y(c.y+Math.sin(a)*r))}g.fill()}
 if(path.length){const p=path[path.length-1];el(g,X(p[0]),Y(p[1]),S*.14,S*.14,'rgba(90,58,34,.5)')}
 if(!today)person(g,X(FRIEND.x),Y(FRIEND.y)+S*.45,S*1.2,['friend','friend2','friend3'][L]);
 followers.forEach(f=>walker(g,X(f.x),Y(f.y)+S*.4,S*1.05,'child',f,t));
 if(hidden())g.globalAlpha=.55;walker(g,X(P.x),Y(P.y)+S*.4,S*1.25,today&&ART.today?'today':'player',P,t);g.globalAlpha=1;
 for(const c of cops){walker(g,X(c.x),Y(c.y)+S*.45,S*1.35,'sunsa',c,t);
  if(c.seen>0){g.fillStyle='#c01c10';g.font=`bold ${S*.8}px sans-serif`;g.textAlign='center';g.fillText('!',X(c.x),Y(c.y)-S*1.1)}}
 if(today)townMarks(t);else doorMarks();
 /* 안내 화살표: 목표가 화면 밖이면 가장자리에서 방향을 알려 준다 */
 if(state!=='play')return;
 const q=today?(HOUSES[done.indexOf(false)]||HOUSES[0]).door:done.every(Boolean)?[EXIT.x,EXIT.y]:!pal?[FRIEND.x,FRIEND.y]:HOUSES[done.indexOf(false)].door;
 if(today&&Math.hypot(P.x-q[0],P.y-q[1])<.9)return;
 const tx=X(q[0]),ty=Y(q[1]),off=tx<0||tx>vw||ty<80||ty>vh;
 g.fillStyle='#ffcf4a';g.strokeStyle='#5a3a22';g.lineWidth=3;
 if(off){const cx=vw/2,cy=vh/2,a=Math.atan2(ty-cy,tx-cx),k=Math.min((vw/2-28)/Math.abs(Math.cos(a)||1e-6),(vh/2-96)/Math.abs(Math.sin(a)||1e-6));
  g.save();g.translate(cx+Math.cos(a)*k,cy+Math.sin(a)*k);g.rotate(a);g.beginPath();g.moveTo(18,0);g.lineTo(-10,-16);g.lineTo(-10,16);g.closePath();g.fill();g.stroke();g.restore()}
 else if(nudge>0||(!pal&&!today)){const ay=ty-S*1.15+Math.sin(t/180)*5;g.beginPath();g.moveTo(tx,ay+S*.3);g.lineTo(tx-S*.28,ay-S*.1);g.lineTo(tx+S*.28,ay-S*.1);g.closePath();g.fill();g.stroke()}
}

let byDoor=false,onDoor=false;
const LOCKED='잠긴 쪽문이에요. 딱지치기 친구에게 이기면 열려요.';
function doorMarks(){if(L!==2)return;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='d'){const cx=X(x),cy=Y(y);
 if(!doors){g.strokeStyle='#3a2618';g.lineWidth=S*.07;g.beginPath();g.arc(cx,cy-S*.06,S*.12,Math.PI,0);g.stroke();g.fillStyle='#ffcf4a';g.fillRect(cx-S*.19,cy-S*.06,S*.38,S*.3)}
 label_(doors?'지름길 쪽문':'잠긴 쪽문',cx,cy+S*.5)}}

/* 입력 */
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;idle=0;const t={x:Math.floor((e.clientX-ox)/S),y:Math.floor((e.clientY-oy)/S)};
 const b=today?PLACES.findIndex(({box:[x,y,w,h]})=>t.x>=x&&t.x<x+w&&t.y>=y&&t.y<y+h):-1;
 const h=b>=0?HOUSES[b]:HOUSES.find(h=>h.x===t.x&&h.y===t.y);if(h){t.x=h.door[0];t.y=h.door[1]}
 if(aim){if(Math.hypot(t.x-P.x,t.y-P.y)<=6&&free(t.x,t.y)){aim=false;cool=10;lure={x:t.x,y:t.y,t:3};cops.forEach(c=>{if(Math.hypot(c.x-t.x,c.y-t.y)<=5){c.lure=3;c.lx=t.x;c.ly=t.y}});beep(900,.08,'square');beep(600,.08,'square',.1)}else say('하얀 동그라미 안의 길을 눌러요.',1800);return}
 if(!today&&t.x===FRIEND.x&&t.y===FRIEND.y){const n=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[t.x+a,t.y+b]).find(([a,b])=>free(a,b));t.x=n[0];t.y=n[1]}
 if(!today&&!doors&&MAP[t.y]&&MAP[t.y][t.x]==='d'){say(LOCKED);return}
 const from={x:Math.round(P.x),y:Math.round(P.y)};if(t.x===from.x&&t.y===from.y){path=path.length?[path[0]]:[];return}if(!free(t.x,t.y))return;const r=route(from,t);if(r)path=[[from.x,from.y],...r]});
addEventListener('keydown',e=>{keys[e.key]=true;if((e.key===' '||e.key==='Enter')&&state==='play'&&near){e.preventDefault();near.f()}});
addEventListener('keyup',e=>keys[e.key]=false);addEventListener('blur',()=>keys={});
$('act').onclick=()=>{if(near)near.f()};
/* 손가락 조이스틱: 민 쪽으로, 누르는 동안 걸어간다 */
if(touch)document.body.classList.add('touch');
const stick=$('stick'),knob=stick.firstChild,DIRS=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];let held=null;
function push(e){const r=stick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy),k=Math.min(1,44/(d||1));
 knob.style.transform=`translate(${dx*k}px,${dy*k}px)`;const dir=d<16?null:Math.abs(dx)>Math.abs(dy)?(dx<0?'ArrowLeft':'ArrowRight'):(dy<0?'ArrowUp':'ArrowDown');
 DIRS.forEach(n=>keys[n]=n===dir)}
function drop(){held=null;DIRS.forEach(n=>keys[n]=false);knob.style.transform=''}
stick.onpointerdown=e=>{e.preventDefault();if(state!=='play')return;held=e.pointerId;try{stick.setPointerCapture(held)}catch(_){}aim=false;idle=0;path=path.slice(0,1);push(e)};
stick.onpointermove=e=>{if(e.pointerId===held&&state==='play'){idle=0;push(e)}};
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId===held)drop()};stick.oncontextmenu=e=>e.preventDefault();
$('stone').onclick=()=>{if(cool<=0&&state==='play'){aim=!aim;path=path.length?[path[0]]:[]}};

/* 집 창문 장면 */
function scene(c,i,ok){const n='house'+(L===1?[5,6,4][i]:L*3+i+1)+(ok?'b':''),W_=480,H_=270;
 if(ART[n]){c.canvas.height=Math.round(c.canvas.width*ART[n].height/ART[n].width);c.drawImage(ART[n],0,0,c.canvas.width,c.canvas.height);return}
 c.setTransform(2,0,0,2,0,0);
 c.fillStyle=ok?'#fbe9b8':'#c9b693';c.fillRect(0,0,W_,H_);c.fillStyle='#8a6a48';c.fillRect(0,205,W_,65);
 c.strokeStyle='#5a3a22';c.lineWidth=10;c.strokeRect(5,5,W_-10,H_-10);
 if(L>0){person(c,140,240,185,'adult');person(c,330,240,130,'child');c.font='44px sans-serif';c.fillStyle='#9b2a18';c.textAlign='center';c.fillText(ok?'♪':'…',235,80);return}
 if(i===0){person(c,150,235,190,'adult');person(c,330,ok?238:255,130,'child');c.font='44px sans-serif';c.fillStyle='#9b2a18';c.textAlign='center';c.fillText(ok?'♪':'!!',215,70)}
 if(i===1){person(c,120,235,180,'adult');person(c,300,238,125,'child');const bx=ok?95:300,by=ok?95:92;c.fillStyle='#8a5a30';for(let k=0;k<5;k++){c.fillRect(bx-55+k*3,by+k*12-30,110-k*6,9)}}
 if(i===2){person(c,ok?170:240,240,130,'child');if(ok){person(c,270,240,125,'friend');person(c,360,240,115,'child');el(c,220,140,14,14,'#e2432a')}else{c.strokeStyle='#4a3524';c.lineWidth=4;for(let k=0;k<9;k++){c.beginPath();c.moveTo(320+k*14,110);c.lineTo(320+k*14,150);c.stroke()}}}
}
function house(i){const h=HOUSES[i];
 open(`<div class="split"><div><canvas id="sc" width="960" height="540"></canvas><p>${h.say}</p><p>${h.see}</p></div><div class="col"><p><b>이 집에 어떤 전단을 넣을까요?</b></p>${PROMISES.map((p,k)=>`<button data-k="${k}">${p}</button>`).join('')}<button id="back">조금 더 살펴볼게요</button></div></div>`);
 scene($('sc').getContext('2d'),i,false);$('back').onclick=close;
 $('card').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
  if(+b.dataset.k!==h.ans){bad();open(`<p>어른이 전단을 읽고 고개를 갸웃해요.<br>"우리 집 이야기는 아닌 것 같은데?"</p><p>집 안 모습은 그대로예요.</p><div class="col"><button class="go" id="again">다시 살펴보기</button></div>`);$('again').onclick=()=>house(i);return}
  good();done[i]=true;followers.push({x:P.x,y:P.y});
  open(`<canvas id="sc" width="960" height="540"></canvas><p>${h.after}</p><p>아이가 나와서 함께 걸어요!</p><div class="col"><button class="go" id="ok">계속하기</button></div>`);
  scene($('sc').getContext('2d'),i,true);$('ok').onclick=close});
}

/* 제기차기 */
let J=null;
function jegiIntro(){open(`<h1>제기차기</h1><p>"나를 이기면 순사가 어디로 가는지 망을 봐 줄게!"</p><p>제기가 <b>노란 칸</b>에 왔을 때 차요.<br>5번 차면 이겨요. 헛발질하면 하나 줄어요.</p><div class="col"><button class="go" id="s">시작하기</button><button id="back">나중에 할게요</button></div>`);$('back').onclick=close;$('s').onclick=jegi}
function jegi(){
 open(`<div class="split"><div><p id="jn"></p><canvas id="jc" width="320" height="300"></canvas></div><div class="col"><button class="go" id="kick">차기!</button><button id="back">그만하기</button></div></div>`);
 J={y:30,v:0,n:0,lock:0,kick:0};$('back').onclick=()=>{J=null;close()};
 $('kick').onpointerdown=e=>{e.preventDefault();kick()};$('kick').onclick=e=>{if(!e.detail)kick()};
 label();
}
const label=()=>$('jn').textContent=`찬 횟수 ${J.n} / 5`;
function kick(){if(!J||J.lock>0)return;J.kick=.18;
 if(J.y>=200&&J.y<=262&&J.v>=0){J.n++;J.v=-330-J.n*8;beep(440+J.n*60,.12);if(J.n>=5){J=null;pal=true;abil.look=true;good();save();open(`<h1>이겼어요!</h1><p>"좋아, 내가 망을 볼게. 붉은 점선이 순사가 갈 길이야."</p><div class="col"><button class="go" id="ok">계속하기</button></div>`);$('ok').onclick=close;return}}
 else{J.n=Math.max(0,J.n-1);J.lock=.6;bad()}
 label()}
addEventListener('keydown',e=>{if(J&&e.code==='Space'&&!e.repeat){e.preventDefault();kick()}});
function jegiStep(dt){if(!J||!$('jc'))return;if(document.hidden)return;J.v+=420*dt;J.y+=J.v*dt;J.lock-=dt;J.kick-=dt;
 if(J.y>285){J.y=30;J.v=0;J.n=0;label();bad()}
 $('kick').style.opacity=J.lock>0?.4:1;
 const c=$('jc').getContext('2d');
 if(ART.jegibg)c.drawImage(ART.jegibg,0,0,320,300);else{c.fillStyle='#cfe6ee';c.fillRect(0,0,320,300);c.fillStyle='#d8bd8a';c.fillRect(0,275,320,25)}
 c.fillStyle='rgba(255,207,74,.38)';c.fillRect(0,200,320,62);c.strokeStyle='#ffcf4a';c.lineWidth=4;c.strokeRect(2,200,316,62);
 const kimg=ART[J.kick>0?'kick2':'kick1'];
 if(kimg){const h=170,w=h*kimg.width/kimg.height;c.drawImage(kimg,130-w/2,290-h,w,h)}
 else{const k=J.kick>0;c.save();c.translate(110,285);c.rotate(k?-.12:0);person(c,0,0,150,'player');c.restore();c.strokeStyle='#4a3b2c';c.lineWidth=14;c.beginPath();c.moveTo(120,250);c.lineTo(k?175:135,k?238:282);c.stroke()}
 const x=180,y=J.y;if(ART.jegi){const h=58,w=h*ART.jegi.width/ART.jegi.height;c.drawImage(ART.jegi,x-w/2,y+12-h,w,h)}
 else{['#e2432a','#f0b23a','#3f8f4a','#2f6fc4'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x-21+i*14,y-28);c.stroke()});el(c,x,y+4,14,8,'#b9902f')}}

/* ── 골목의 친구와 하는 놀이 ── */
let M=null;
function won(key,text){M=null;pal=true;abil[key]=true;if(key==='door')doors=true;good();save();
 open(`<h1>이겼어요!</h1><p>${text}</p><div class="col"><button class="go" id="ok">계속하기</button></div>`);$('ok').onclick=close}
function intro(title,line,how,play){open(`<h1>${title}</h1><p>${line}</p><p>${how}</p><div class="col"><button class="go" id="s">시작하기</button><button id="back">나중에 할게요</button></div>`);$('back').onclick=close;$('s').onclick=play}
function board(btn){open(`<div class="split"><div><p id="jn"></p><canvas id="jc" width="320" height="300"></canvas></div><div class="col"><button class="go" id="kick">${btn}</button><button id="back">그만하기</button></div></div>`);$('back').onclick=()=>{M=null;close()}}
function bisa(){board('던지기!');M={kind:'bisa',n:0,t:0,fly:0,target:.62,p:0,res:''};
 const go=()=>{if(!M||M.fly>0)return;M.power=M.p;M.fly=.7;beep(500,.1)};$('kick').onpointerdown=e=>{e.preventDefault();go()};$('kick').onclick=e=>{if(!e.detail)go()}}
function ddakji(){board('누르고 있다가 떼기');M={kind:'ddak',n:0,hold:false,p:0,dir:1,hit:0,res:''};
 const b=$('kick'),down=e=>{e.preventDefault();if(M&&M.hit<=0){M.hold=true;M.p=0;M.dir=1;M.res=''}},up=()=>{if(!M||!M.hold)return;M.hold=false;M.hit=.8;const ok=M.p>=.68&&M.p<=.9;M.res=ok?'넘어갔어요!':M.p<.68?'힘이 모자라요':'너무 세요';if(ok){M.n++;beep(660,.2)}else bad()};
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);down(e)};b.onpointerup=b.onpointercancel=up;b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)down(e)};b.onkeyup=up}
const GAMES=[
 {btn:'제기차기 하기',intro:jegiIntro},
 {btn:'비사치기 하기',intro:()=>intro('비사치기','"나를 이기면 돌 소리로 순사의 눈을 돌리는 법을 알려 줄게!"','움직이는 힘 막대가 <b>초록 칸</b>에 올 때 던져요.<br>비석을 3번 맞히면 이겨요.',bisa)},
 {btn:'딱지치기 하기',intro:()=>intro('딱지치기','"나를 이기면 담에 있는 잠긴 쪽문을 열어 줄게!"','단추를 누르고 있으면 힘이 차요.<br><b>초록 칸</b>에서 손을 떼요. 3번 넘기면 이겨요.',ddakji)}];
function bar(c,p,a,b){c.fillStyle='#fff6df';c.fillRect(20,14,280,26);c.fillStyle='#57b267';c.fillRect(20+280*a,14,280*(b-a),26);c.strokeStyle='#5a3a22';c.lineWidth=4;c.strokeRect(20,14,280,26);c.fillStyle='#9b3a22';c.fillRect(17+280*p,8,7,38)}
function sprite(c,n,x,y,h){const i=ART[n];if(!i)return false;const w=h*i.width/i.height;c.drawImage(i,x-w/2,y-h,w,h);return true}
function gameStep(dt){if(!M||!$('jc')||document.hidden||state!=='card')return;const c=$('jc').getContext('2d');
 if(ART.jegibg)c.drawImage(ART.jegibg,0,0,320,300);else{c.fillStyle='#e3cb9b';c.fillRect(0,0,320,300)}
 if(M.kind==='bisa'){const a=M.target-.09,b=M.target+.09;
  if(M.fly>0){M.fly-=dt;if(M.fly<=0){const ok=M.power>=a&&M.power<=b;M.res=ok?'맞혔어요!':M.power<a?'짧았어요':'지나갔어요';if(ok){M.n++;M.down=.8;beep(760,.2);M.next=true}else bad();M.wait=.9;M.fly=-1}}
  else if(M.wait>0){M.wait-=dt;if(M.wait<=0){M.fly=0;M.res='';if(M.next){M.target=.3+Math.random()*.55;M.next=false;M.down=0}if(M.n>=3){won('stone','"잘하는데! 이제 <b>돌 던지기</b> 단추를 누르고 길을 누르면, 순사가 소리 난 쪽을 돌아볼 거야."');return}}}
  else{M.t+=dt*(1.5+M.n*.3);M.p=.5-.5*Math.cos(M.t)}
  const tx=100+200*M.target;
  if(!sprite(c,M.fly!==0?'bisa2':'bisa1',60,285,150))person(c,60,285,150,'friend2');
  if(M.down>0){c.fillStyle='#777';c.fillRect(tx-10,268,40,10)}else if(!sprite(c,'bisastone',tx,282,70)){c.fillStyle='#777';c.fillRect(tx-9,226,18,52)}
  if(M.fly>0){const k=1-M.fly/.7,x=90+(100+200*M.power-90)*k,y=210+55*k-90*Math.sin(Math.PI*k);if(!sprite(c,'mystone',x,y+12,24))el(c,x,y,11,8,'#555')}
  bar(c,M.p,a,b);$('jn').textContent=`맞힌 횟수 ${M.n} / 3 ${M.res}`}
 else{if(M.hold){M.p+=dt*M.dir*(1+M.n*.2);if(M.p>=1){M.p=1;M.dir=-1}if(M.p<=0){M.p=0;M.dir=1}}
  if(M.hit>0){M.hit-=dt;if(M.hit<=0&&M.n>=3){won('door','"대단해! 담에 있는 <b>쪽문 다섯 곳</b>을 모두 열었어. 담을 빙 돌지 말고 그리로 질러가."');return}}
  if(!sprite(c,M.hit>0?'ddak2':'ddak1',225,285,170))person(c,225,285,160,'friend3');
  const flip=M.hit>0&&M.res==='넘어갔어요!';
  if(!sprite(c,flip?'ddakji2':'ddakji1',80,285,60)){c.fillStyle=flip?'#2f6fc4':'#d8b25a';c.fillRect(50,250,60,30);c.strokeStyle='#5a3a22';c.strokeRect(50,250,60,30)}
  bar(c,M.p,.68,.9);$('jn').textContent=`넘긴 횟수 ${M.n} / 3 ${M.res}`}
}
addEventListener('keydown',e=>{if(M&&M.kind==='bisa'&&e.code==='Space'&&!e.repeat){e.preventDefault();$('kick').click()}});

/* ── 골목 마침, 행진 ── */
function picture(names){const c=$('sc').getContext('2d');if(ART.march){c.drawImage(ART.march,0,0,480,270);return}c.fillStyle='#e3cb9b';c.fillRect(0,0,480,270);names.forEach((k,i)=>person(c,45+i*65,230,110,k))}
function finish(){good();const last_=L===2;
 open(`<h1>${last_?'모두 함께 행진!':LEVELS[L].name+' 성공!'}</h1><canvas id="sc" width="480" height="270"></canvas><p>${last_?'1923년 5월 1일, 소년들은 거리에서 전단을 나눠 주고 행진했어요.<br>어린이를 사람답게 대해 달라는 약속이었지요.':'아이들이 모였어요. 다음 골목에도 약속을 전해요.'}</p><div class="col"><button class="go" id="next">${last_?'오늘의 동네로 가기':'다음 골목으로'}</button></div>`);
 picture(['player','child','child','child','friend','friend2','friend3']);
 if(last_){today=true;save()}else{const n=L+1;try{localStorage.setItem(SAVE,JSON.stringify({L:n,abil,today:false}))}catch(e){}}
 $('next').onclick=()=>last_?goToday():startLevel(L+1)}
function startLevel(n){loadLevel(n);reset();save();close();say(['먼저 제기 차는 친구에게 가 볼까요?','비사치기 친구를 만나 보세요.','담의 자물쇠 문은 잠긴 쪽문이에요. 딱지치기 친구가 열 수 있대요.'][n],4000)}

/* ── 오늘의 동네 ── */
const SPOTS=[
 {at:[2,2],title:'학교 가는 길',q:'1923년과 무엇이 달라졌을까요?',then:'1923년에는 일하느라 학교에 못 가는 아이가 많았어요.',ans:'누구나 학교에 다니며 배워요',no:['어른만 학교에 다녀요','아이들은 일을 먼저 해야 해요'],after:'오늘은 모든 어린이가 학교에서 배울 수 있어요.'},
 {at:[13,3],title:'어린이날 공원',q:'1923년과 무엇이 달라졌을까요?',then:'1923년의 어린이날은 순사가 지켜보는 가운데 열렸어요.',ans:'어린이날을 마음껏 함께 즐겨요',no:['어린이날이 사라졌어요','아직도 몰래 모여야 해요'],after:'오늘의 어린이날은 누구나 함께 기뻐하는 날이에요.'},
 {at:[3,11],title:'가족 회의',q:'이 아이를 위해 무엇을 할까요?',then:'어른들끼리만 여행 갈 곳을 정하고 있어요.',ans:'아이의 생각도 물어보고 들어요',no:['아이에게 간식만 주어요','어른끼리 빨리 정해요'],after:'"너는 어디에 가고 싶니?" 모두 함께 정해요.'},
 {at:[13,13],title:'놀이터 앞',q:'이 아이를 위해 무엇을 할까요?',then:'아이가 학원 가방을 잔뜩 들고 놀이터를 지나가요.',ans:'쉬고 놀 시간을 함께 정해요',no:['더 큰 가방을 사 주어요','놀이터에 울타리를 쳐요'],after:'하루에 마음껏 노는 시간이 생겼어요.'},
 {at:[4,18],title:'놀이터 입구',q:'이 아이를 위해 무엇을 할까요?',then:'휠체어를 탄 아이가 계단 앞에서 바라만 보고 있어요.',ans:'경사로를 만들어요',no:['구경 잘하라고 해요','집에서 놀라고 해요'],after:'이제 모두 함께 들어가 놀아요.'}];
/* 건물 자리(왼쪽 위 칸, 가로, 세로). SPOTS와 같은 차례 */
/* 배경 그림(9:16)의 빈터에 맞춘 자리. 9x16칸. cx,by는 건물 아래 가운데, box는 못 지나가는 칸, door는 ? 표시 자리 */
const PLACES=[
 {name:'학교',cx:2.4,by:3.55,art:'b_school',box:[1,1,3,2],door:[4,3]},
 {name:'공원',cx:6.6,by:5.5,art:'b_park',box:[5,3,3,2],door:[5,5]},
 {name:'우리 집',cx:2.3,by:8.15,art:'b_home',box:[1,6,3,2],door:[4,7]},
 {name:'놀이터',cx:6.5,by:10.5,art:'b_play',box:[5,8,3,2],door:[4,9]},
 {name:'놀이터 입구',cx:2.6,by:13.5,art:'b_stairs',box:[1,11,3,2],door:[4,12]}];
function goToday(){today=true;L=0;W=9;H=16;doors=false;
 const m=Array.from({length:H},()=>Array(W).fill('.'));
 const block=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)m[j][i]='#'};
 PLACES.forEach(b=>block(...b.box));block(7,6,2,2);block(0,14,W,2); /* 연못, 찻길 */
 MAP=m.map(r=>r.join(''));
 HOUSES=SPOTS.map((s,i)=>{const b=PLACES[i];return {...s,x:b.box[0]+1,y:b.box[1]+1,door:b.door}});FRIEND={x:-9,y:-9};EXIT={x:-9,y:-9};START=[5,13];
 reset();done=SPOTS.map(()=>false);save();close();
 open(`<h1>오늘의 동네</h1><p>백 년이 지났어요.<br>무엇이 달라지고, 무엇이 아직 남았을까요?</p><p>이제 순사는 없어요. <b>?</b> 표시를 찾아가요.</p><div class="col"><button class="go" id="s">살펴보러 가기</button></div>`);$('s').onclick=close}
function label_(text,x,y){g.font=`bold ${Math.max(13,S*.32)}px sans-serif`;const w=g.measureText(text).width+12,h=Math.max(13,S*.32)+8;g.fillStyle='#fff6df';g.strokeStyle='#5a3a22';g.lineWidth=2;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,h/2);g.fill();g.stroke();g.fillStyle='#3a2618';g.textAlign='center';g.textBaseline='middle';g.fillText(text,x,y+1)}
function town(){
 if(ART.town){const i=ART.town;if(ox>0||oy>0||ox+W*S<vw||oy+H*S<vh){const k=Math.max(vw/i.width,vh/i.height);g.drawImage(i,(vw-i.width*k)/2,(vh-i.height*k)/2,i.width*k,i.height*k);g.fillStyle='rgba(30,45,20,.4)';g.fillRect(0,0,vw,vh)}g.drawImage(i,ox,oy,W*S,H*S)}
 for(const b of PLACES){const img=ART[b.art];if(!img)continue;const k=Math.min(S*3.2/img.width,S*2.6/img.height),w=img.width*k,h=img.height*k;
  g.drawImage(img,ox+b.cx*S-w/2,oy+b.by*S-h,w,h)}}
/* ? 표시와 이름은 사람보다 위에 그려 가려지지 않게 한다 */
function townMarks(t){HOUSES.forEach((h,i)=>{const b=PLACES[i],[dx,dy]=h.door,on=Math.hypot(P.x-dx,P.y-dy)<.9,mx=X(dx),my=Y(dy)-(on?S*1.15:0)+Math.sin(t/300)*3;
 label_(b.name,ox+b.cx*S,oy+(b.by+.2)*S);
 el(g,mx,my,S*.34,S*.34,done[i]?'#3f8f4a':'#ffcf4a');g.strokeStyle='#5a3a22';g.lineWidth=2;g.stroke();g.fillStyle=done[i]?'#fff':'#3a2618';g.font=`bold ${S*.44}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(done[i]?'✓':'?',mx,my+1)})}
function view(i,ok){const c=$('sc').getContext('2d'),n='t'+(i+1)+(ok?'b':'');if(ART[n]){c.canvas.width=720;c.canvas.height=ART[n].height;c.drawImage(ART[n],0,0,720,ART[n].height);return}
 c.fillStyle=ok?'#dff0d8':'#dfe3e8';c.fillRect(0,0,480,240);person(c,150,225,150,ok?'child':'player');if(ok){person(c,260,225,150,'player');person(c,360,225,130,'friend')}c.fillStyle='#3a2618';c.font='24px sans-serif';c.textAlign='center';c.fillText(HOUSES[i].title+(ok?' (바뀐 모습)':''),240,40)}
function spot(i){const s=HOUSES[i],list=[s.ans,...s.no].sort(()=>Math.random()-.5);
 open(`<div class="split"><div><canvas id="sc" width="480" height="240"></canvas><p>${s.then}</p></div><div class="col"><p><b>${s.q}</b></p>${list.map(t=>`<button data-ok="${t===s.ans?1:0}">${t}</button>`).join('')}<button id="back">조금 더 살펴볼게요</button></div></div>`);
 view(i,false);$('back').onclick=close;
 $('card').querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>{
  if(b.dataset.ok!=='1'){bad();open(`<p>그대로예요. 아이의 표정도 달라지지 않았어요.</p><div class="col"><button class="go" id="again">다시 살펴보기</button></div>`);$('again').onclick=()=>spot(i);return}
  good();done[i]=true;open(`<canvas id="sc" width="480" height="240"></canvas><p>${s.after}</p><div class="col"><button class="go" id="ok">계속하기</button></div>`);view(i,true);
  $('ok').onclick=()=>done.every(Boolean)?ending():close()})}
function ending(){good();open(`<h1>약속은 이어져요</h1><canvas id="sc" width="480" height="270"></canvas><p>1923년의 약속</p><p><b>${PROMISES.join('<br>')}</b></p><p>오늘 내가 친구와 지키고 싶은 약속을 말해 보세요.</p><div class="col"><button class="go" id="re">처음부터 다시 하기</button></div>`);
 picture(['player','child','friend','friend2','friend3','child']);
 $('re').onclick=()=>{try{localStorage.removeItem(SAVE)}catch(e){}location.reload()}}

/* ── 첫 화면 ── */
loadLevel(0);reset();
const saved=load();
open(`<h1>1923 비밀 전단 배달부</h1><p>1923년 5월, 첫 어린이날.<br>골목 집집마다 어린이를 위한 약속을 전해요.</p><p><b>순사의 붉은 눈길</b>을 피해요.<br>장독 뒤에 숨을 수 있어요.<br>가고 싶은 길을 누르면 걸어가요.</p><div class="col">${saved&&(saved.L>0||saved.today)?'<button class="go" id="cont">이어서 하기</button><button id="s">처음부터 하기</button>':'<button class="go" id="s">출발하기</button>'}</div>`);
if(ART.title)showTitle();else{const i=new Image();i.onload=showTitle;i.src='art/title.webp'}
function showTitle(){const h=$('card').querySelector('h1');if(h&&$('s')&&!$('card').querySelector('img')){const i=new Image();i.src='art/title.webp';i.style.cssText='width:100%;border-radius:12px;max-height:28vh;object-fit:cover';h.after(i)}}
$('s').onclick=()=>{beep(660,.1);abil={look:false,stone:false,door:false};startLevel(0)};
if($('cont'))$('cont').onclick=()=>{abil=saved.abil;if(saved.today)goToday();else startLevel(saved.L)};
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;update(dt);jegiStep(dt);gameStep(dt);draw(t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
