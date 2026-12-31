'use strict';
const $=i=>document.getElementById(i);
/* # 담·지붕, . 길, h 숨는 곳 */
const MAP=[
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
/* 순사마다 도는 길 */
const BEATS=[
 [[1,1],[5,1],[5,5],[1,5]],
 [[11,3],[13,3],[13,1],[15,1],[15,5],[13,5],[13,3]],
 [[7,11],[7,7],[1,7],[1,11]],
 [[15,7],[15,11],[9,11],[9,7]],
 [[5,13],[11,13]],
 [[1,17],[6,17],[6,20],[1,20]]];
const W=17,H=23,free=(x,y)=>MAP[y]&&MAP[y][x]&&MAP[y][x]!=='#';

/* 그림 파일이 art 폴더에 있으면 쓰고, 없으면 코드로 그린다 */
const ART={};
['player','sunsa','friend','child','hide','house1','house1b','house2','house2b','house3','house3b',
 'ground','roof','wall','window','windowlit','flag','jegibg','jegi','kick1','kick2','title','march',
 ...['player','sunsa','child'].flatMap(k=>['front','back','side'].flatMap(d=>[k+'_'+d+'1',k+'_'+d+'2']))].forEach(n=>{const i=new Image();i.onload=()=>ART[n]=i;i.src='art/'+n+'.webp'});

const PROMISES=['어린이를 존중해 주세요','어린이에게 일을 시키지 마세요','어린이에게 배우고 놀 곳을 주세요'];
const HOUSES=[
 {x:2,y:2,door:[1,2],ans:0,say:'"쪼그만 게 뭘 안다고! 저리 가!"',see:'아이가 말을 꺼내다가 고개를 푹 숙여요.',after:'"그래, 네 말도 들어 보마."'},
 {x:10,y:2,door:[11,2],ans:1,say:'"해 지기 전에 지게를 세 번 더 져라."',see:'아이 어깨보다 큰 짐이 놓여 있어요.',after:'"그 짐은 내가 지마. 다녀오너라."'},
 {x:3,y:10,door:[3,11],ans:2,say:'"밖에 나가면 갈 데가 어디 있니."',see:'아이가 혼자 벽에 금만 긋고 있어요.',after:'"우리 마당에서 다 같이 놀려무나."'}];
const FRIEND={x:15,y:20};
const EXIT={x:1,y:21};

let P,cops,state,done,pal,seenT,safe,path,idle,last=0,keys={},near=null;
function reset(){
 P={x:9,y:20};safe={x:9,y:20};path=[];done=[false,false,false];pal=false;seenT=0;idle=0;followers=[];trail=[];
 resetCops();
}
let followers=[],trail=[];
function resetCops(){cops=BEATS.map(r=>({x:r[0][0],y:r[0][1],i:1,dir:Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]),wait:0,seen:0,route:r}))}

/* 소리 */
let ac;function beep(f,d=.12,type='triangle',when=0,v=.12){try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const good=()=>[523,659,784].forEach((f,i)=>beep(f,.18,'triangle',i*.09)),bad=()=>beep(150,.25,'sawtooth',0,.07);

function say(t,ms=2600){$('msg').textContent=t;clearTimeout(say.t);if(ms)say.t=setTimeout(()=>$('msg').textContent='',ms)}
function open(html){$('card').innerHTML=html;$('veil').hidden=false;$('top').hidden=true;state='card';path=[];keys={};$('act').hidden=true;say('')}
function close(){$('veil').hidden=true;$('top').hidden=false;state='play';idle=0;goal()}
function goal(){
 const n=done.filter(Boolean).length;
 $('gtxt').textContent=n===3?'골목 끝 깃발로 가요':'집 창문을 살피고 전단을 전해요';
 $('count').textContent=`전한 집 ${n}/3 · 망보기 친구 ${pal?'있음':'없음'}`;
}

/* 길 찾기 */
function route(a,b){const q=[[a.x,a.y]],from=new Map([[a.x+','+a.y,null]]);
 while(q.length){const [x,y]=q.shift();if(x===b.x&&y===b.y){const r=[];let k=x+','+y;while(from.get(k)!==null){r.unshift(k.split(',').map(Number));k=from.get(k)}return r}
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(free(nx,ny)&&!from.has(k)&&!(nx===FRIEND.x&&ny===FRIEND.y)){from.set(k,x+','+y);q.push([nx,ny])}}}
 return null}

/* 순사의 눈 */
const RANGE=3.8,HALF=.64,COPSPEED=1.9,SPOT=.35;
function clear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d*8);for(let i=1;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(!free(Math.round(x),Math.round(y)))return false}return true}
const hidden=()=>MAP[Math.round(P.y)][Math.round(P.x)]==='h';
function sees(cop){if(hidden())return false;const dx=P.x-cop.x,dy=P.y-cop.y,d=Math.hypot(dx,dy);if(d>RANGE)return false;
 let a=Math.atan2(dy,dx)-cop.dir;a=Math.atan2(Math.sin(a),Math.cos(a));return (Math.abs(a)<HALF||d<.7)&&clear(cop.x,cop.y,P.x,P.y)}
function moveCop(cop,dt){const [tx,ty]=cop.route[cop.i];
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
 /* 가까이 있는 것 */
 near=null;const at=(x,y)=>Math.hypot(P.x-x,P.y-y)<.6;
 HOUSES.forEach((h,i)=>{if(!done[i]&&at(...h.door))near={t:'창문 살펴보기',f:()=>house(i)}});
 if(!pal&&Math.hypot(P.x-FRIEND.x,P.y-FRIEND.y)<1.3)near={t:'제기차기 하기',f:jegiIntro};
 const b=$('act');if(near){if(b.hidden||b.textContent!==near.t){b.textContent=near.t;b.className='go';b.hidden=false}}else b.hidden=true;
 if(done.every(Boolean)&&at(EXIT.x,EXIT.y))finish();
 if(idle>9){idle=0;say(near?'노란 버튼을 눌러요.':done.every(Boolean)?'깃발이 있는 곳을 눌러 가요.':'가고 싶은 길을 눌러요. 반짝이는 화살표를 따라가 봐요.',3500);nudge=4}
 if(nudge>0)nudge-=dt;
}
let nudge=0;

/* 그리기 */
const cv=$('map'),g=cv.getContext('2d');let S,ox,oy,vw,vh;
function size(){const d=Math.min(2,devicePixelRatio||1);vw=innerWidth;vh=innerHeight;cv.width=vw*d;cv.height=vh*d;cv.style.width=vw+'px';cv.style.height=vh+'px';g.setTransform(d,0,0,d,0,0);
 S=Math.round(Math.max(38,Math.min(60,Math.min(vw,vh)/10.5)))}
addEventListener('resize',size);size();
function cam(){const top=76,fw=W*S,fh=H*S;ox=fw<=vw?(vw-fw)/2:Math.max(vw-fw,Math.min(0,vw/2-(P.x+.5)*S));oy=fh<=vh-top?top+(vh-top-fh)/2:Math.max(vh-fh-60,Math.min(top,vh/2-(P.y+.5)*S))}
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
function tile(img,x,y,px,py){const w=img.width/4,h=img.height/4;g.drawImage(img,(x%4)*w,(y%4)*h,w,h,px,py,S+1,S+1)}
function draw(t){
 cam();g.fillStyle='#b99a6a';g.fillRect(0,0,vw,vh);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const px=ox+x*S,py=oy+y*S;
  g.fillStyle=(x+y)%2?'#e3cb9b':'#dfc592';g.fillRect(px,py,S+1,S+1);if(ART.ground)tile(ART.ground,x,y,px,py);
  if(MAP[y][x]==='#'){const roof=y>0&&y<H-1&&x>0&&x<W-1;g.fillStyle=roof?'#55606b':'#8d7b66';g.fillRect(px,py,S+1,S+1);
   g.strokeStyle=ART.roof?'transparent':roof?'#3b434d':'#6c5c4a';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();if(roof){g.moveTo(px+i*S/4,py);g.lineTo(px+i*S/4,py+S)}else{g.moveTo(px,py+i*S/4);g.lineTo(px+S,py+i*S/4)}g.stroke()}
   if(ART.roof){tile(ART.roof,x,y,px,py);if(!roof){g.fillStyle='rgba(40,25,10,.35)';g.fillRect(px,py,S+1,S+1)}}
   if(free(x,y+1)){if(ART.wall)g.drawImage(ART.wall,px,py+S*.5,S+1,S*.5);else{g.fillStyle='#a5825a';g.fillRect(px,py+S*.72,S+1,S*.28)}}}}
 /* 집 창문 */
 HOUSES.forEach((h,i)=>{const [dx,dy]=h.door,px=X(dx+(h.x-dx)),py=Y(h.y);
  const wi=ART[done[i]?'windowlit':'window'];if(wi)g.drawImage(wi,px-S*.45,py-S*.45,S*.9,S*.9);else{g.fillStyle=done[i]?'#ffe27a':'#f3e9cf';g.fillRect(px-S*.34,py-S*.34,S*.68,S*.68);g.strokeStyle='#5a3a22';g.lineWidth=3;g.strokeRect(px-S*.34,py-S*.34,S*.68,S*.68);
  g.beginPath();g.moveTo(px,py-S*.34);g.lineTo(px,py+S*.34);g.moveTo(px-S*.34,py);g.lineTo(px+S*.34,py);g.stroke()}
  if(!done[i]){const b=Math.sin(t/300)*3;el(g,X(dx),Y(dy)+b,S*.2,S*.2,'#fff6df');g.fillStyle='#9b3a22';g.font=`bold ${S*.3}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('…',X(dx),Y(dy)+b-S*.06)}
  else{el(g,X(dx),Y(dy),S*.18,S*.18,'#3f8f4a');g.strokeStyle='#fff';g.beginPath();g.moveTo(X(dx)-S*.09,Y(dy));g.lineTo(X(dx)-S*.02,Y(dy)+S*.07);g.lineTo(X(dx)+S*.1,Y(dy)-S*.07);g.stroke()}});
 /* 장독 */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='h'){if(ART.hide){const h=S*ART.hide.height/ART.hide.width;g.drawImage(ART.hide,ox+x*S,oy+(y+1)*S-h,S,h)}else[[-.2,.08,.22],[.2,.12,.18],[0,-.12,.2]].forEach(([a,b,r])=>{el(g,X(x)+a*S,Y(y)+b*S,r*S,r*S*1.1,'#6b3f26');el(g,X(x)+a*S,Y(y)+b*S-r*S*.8,r*S*.8,r*S*.3,'#8a5636')})}
 /* 깃발 */
 if(ART.flag)g.drawImage(ART.flag,X(EXIT.x)-S*.6,Y(EXIT.y)-S*.8,S*1.2,S*1.2);else{g.fillStyle='#5a3a22';g.fillRect(X(EXIT.x)-2,Y(EXIT.y)-S*.4,4,S*.8);g.fillStyle=done.every(Boolean)?'#e2432a':'#a99';g.beginPath();g.moveTo(X(EXIT.x),Y(EXIT.y)-S*.4);g.lineTo(X(EXIT.x)+S*.4,Y(EXIT.y)-S*.25);g.lineTo(X(EXIT.x),Y(EXIT.y)-S*.08);g.fill()}
 /* 망보기 친구: 순사가 갈 길 */
 if(pal){g.setLineDash([6,8]);g.strokeStyle='#8a1f14';g.lineWidth=3;for(const c of cops){g.beginPath();g.moveTo(X(c.x),Y(c.y));for(let k=0;k<2;k++){const r=c.route[(c.i+k)%c.route.length];g.lineTo(X(r[0]),Y(r[1]))}g.stroke()}g.setLineDash([])}
 /* 순사의 눈길: 담에 막히는 곳까지 */
 for(const c of cops){g.fillStyle=c.seen>0?'rgba(220,40,20,.5)':'rgba(230,90,30,.3)';g.beginPath();g.moveTo(X(c.x),Y(c.y));
  for(let i=0;i<=24;i++){const a=c.dir-HALF+2*HALF*i/24;let r=0;while(r<RANGE&&free(Math.round(c.x+Math.cos(a)*(r+.1)),Math.round(c.y+Math.sin(a)*(r+.1))))r+=.1;g.lineTo(X(c.x+Math.cos(a)*r),Y(c.y+Math.sin(a)*r))}g.fill()}
 if(path.length){const p=path[path.length-1];el(g,X(p[0]),Y(p[1]),S*.14,S*.14,'rgba(90,58,34,.5)')}
 person(g,X(FRIEND.x),Y(FRIEND.y)+S*.45,S*1.2,'friend');
 followers.forEach(f=>walker(g,X(f.x),Y(f.y)+S*.4,S*1.05,'child',f,t));
 if(hidden())g.globalAlpha=.55;walker(g,X(P.x),Y(P.y)+S*.4,S*1.25,'player',P,t);g.globalAlpha=1;
 for(const c of cops){walker(g,X(c.x),Y(c.y)+S*.45,S*1.35,'sunsa',c,t);
  if(c.seen>0){g.fillStyle='#c01c10';g.font=`bold ${S*.8}px sans-serif`;g.textAlign='center';g.fillText('!',X(c.x),Y(c.y)-S*1.1)}}
 /* 안내 화살표: 목표가 화면 밖이면 가장자리에서 방향을 알려 준다 */
 if(state!=='play')return;
 const q=done.every(Boolean)?[EXIT.x,EXIT.y]:!pal?[FRIEND.x,FRIEND.y]:HOUSES[done.indexOf(false)].door;
 const tx=X(q[0]),ty=Y(q[1]),off=tx<0||tx>vw||ty<80||ty>vh;
 g.fillStyle='#ffcf4a';g.strokeStyle='#5a3a22';g.lineWidth=3;
 if(off){const cx=vw/2,cy=vh/2,a=Math.atan2(ty-cy,tx-cx),k=Math.min((vw/2-28)/Math.abs(Math.cos(a)||1e-6),(vh/2-96)/Math.abs(Math.sin(a)||1e-6));
  g.save();g.translate(cx+Math.cos(a)*k,cy+Math.sin(a)*k);g.rotate(a);g.beginPath();g.moveTo(18,0);g.lineTo(-10,-16);g.lineTo(-10,16);g.closePath();g.fill();g.stroke();g.restore()}
 else if(nudge>0||!pal){const ay=ty-S*1.15+Math.sin(t/180)*5;g.beginPath();g.moveTo(tx,ay+S*.3);g.lineTo(tx-S*.28,ay-S*.1);g.lineTo(tx+S*.28,ay-S*.1);g.closePath();g.fill();g.stroke()}
}

/* 입력 */
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;idle=0;const t={x:Math.floor((e.clientX-ox)/S),y:Math.floor((e.clientY-oy)/S)};
 const h=HOUSES.find(h=>h.x===t.x&&h.y===t.y);if(h){t.x=h.door[0];t.y=h.door[1]}
 if(t.x===FRIEND.x&&t.y===FRIEND.y)t.x-=1;
 const from={x:Math.round(P.x),y:Math.round(P.y)};if(t.x===from.x&&t.y===from.y){path=path.length?[path[0]]:[];return}if(!free(t.x,t.y))return;const r=route(from,t);if(r)path=[[from.x,from.y],...r]});
addEventListener('keydown',e=>{keys[e.key]=true;if((e.key===' '||e.key==='Enter')&&state==='play'&&near){e.preventDefault();near.f()}});
addEventListener('keyup',e=>keys[e.key]=false);addEventListener('blur',()=>keys={});
$('act').onclick=()=>{if(near)near.f()};

/* 집 창문 장면 */
function scene(c,i,ok){const n='house'+(i+1)+(ok?'b':''),W_=480,H_=270;
 if(ART[n]){c.drawImage(ART[n],0,0,c.canvas.width,c.canvas.height);return}
 c.setTransform(2,0,0,2,0,0);
 c.fillStyle=ok?'#fbe9b8':'#c9b693';c.fillRect(0,0,W_,H_);c.fillStyle='#8a6a48';c.fillRect(0,205,W_,65);
 c.strokeStyle='#5a3a22';c.lineWidth=10;c.strokeRect(5,5,W_-10,H_-10);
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
 if(J.y>=200&&J.y<=262&&J.v>=0){J.n++;J.v=-330-J.n*8;beep(440+J.n*60,.12);if(J.n>=5){J=null;pal=true;good();open(`<h1>이겼어요!</h1><p>"좋아, 내가 망을 볼게. 붉은 점선이 순사가 갈 길이야."</p><div class="col"><button class="go" id="ok">계속하기</button></div>`);$('ok').onclick=close;return}}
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

function finish(){good();open(`<h1>첫 골목 성공!</h1><canvas id="sc" width="480" height="270"></canvas><p>1923년 5월 1일, 소년들은 서울 거리에서 전단을 나눠 주었어요.<br>어린이를 사람답게 대해 달라는 약속이었지요.</p><div class="col"><button class="go" id="re">다시 해 보기</button></div>`);
 const c=$('sc').getContext('2d');if(ART.march){c.drawImage(ART.march,0,0,480,270)}else{c.fillStyle='#e3cb9b';c.fillRect(0,0,480,270);['player','child','child','child',...(pal?['friend']:[])].forEach((k,i)=>person(c,60+i*90,220,120,k))}
 $('re').onclick=()=>{reset();close()}}

reset();
open(`<h1>1923 비밀 전단 배달부</h1><p>1923년 5월, 첫 어린이날.<br>골목 집집마다 어린이를 위한 약속을 전해요.</p><p><b>순사 여섯 명의 붉은 눈길</b>을 피해요.<br>장독 뒤에 숨을 수 있어요.<br>가고 싶은 길을 누르면 걸어가요.</p><div class="col"><button class="go" id="s">출발하기</button></div>`);
if(ART.title)showTitle();else{const i=new Image();i.onload=showTitle;i.src='art/title.webp'}
function showTitle(){const h=$('card').querySelector('h1');if(h&&$('s')){const i=new Image();i.src='art/title.webp';i.style.cssText='width:100%;border-radius:12px;max-height:28vh;object-fit:cover';h.after(i)}}
$('s').onclick=()=>{beep(660,.1);close();say('먼저 제기 차는 친구에게 가 볼까요?',4000)};
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;update(dt);jegiStep(dt);draw(t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
