/* 알록달록 공룡 마을: 공룡 퍼즐
   그림은 art/<공룡 이름>.webp(1200 x 896), 고르는 화면의 작은 그림은 art/<공룡 이름>-s.webp(360 x 269).
   그림을 더하려면 두 파일을 넣고 PICS에 이름을 더한다. */
const PICS=['trex','trice','brachio','stego','ankylo','spino','para','raptor'],AR=1200/896,CUTS={4:[2,2],6:[3,2],9:[3,3],12:[4,3]};
let pz=null,won={};try{won=JSON.parse(localStorage.getItem('dino-puzzle')||'{}')||{}}catch(e){}
const keepWon=()=>{try{localStorage.setItem('dino-puzzle',JSON.stringify(won))}catch(e){}};
const starSvg=`<svg width="34" height="34" viewBox="-17 -17 34 34"><path d="${Array.from({length:10},(_,i)=>{const a=i*PI/5-PI/2,q=i%2?6.5:13;return(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}).join('')}Z" fill="#ffd21f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></svg>`;

/* ---------- 그림 고르고 조각 수 고르기 ---------- */
function pcards(){const P=$('#ppick');P.innerHTML=PICS.map(k=>`<button class="card pic" data-id="${k}" aria-label="${byId(k).name} 퍼즐"><img src="art/${k}-s.webp" alt="" draggable="false">${won[k]?starSvg:''}</button>`).join('')}
$('#ppick').onclick=e=>{const b=e.target.closest('.card');if(!b)return;audio();S.pop();askCut(b.dataset.id)};
let cutFor=null;
function askCut(k){cutFor=k;idle=0;$('#cutpic').hidden=false;$('#cuttop').hidden=true;$('#cutpic').src=`art/${k}-s.webp`;$('#cutrow').innerHTML=Object.entries(CUTS).map(([n,[c,r]])=>{let l='';for(let i=1;i<c;i++)l+=`M${i*48/c} 0V36`;for(let i=1;i<r;i++)l+=`M0 ${i*36/r}H48`;
    return`<button class="big" data-n="${n}" aria-label="${n}조각"><svg viewBox="-2 -2 52 40"><rect width="48" height="36" rx="5" fill="${{4:'#8fd13a',6:'#ffd21f',9:'#ff9a4a',12:'#ff7fb0'}[n]}" stroke="${INK}" stroke-width="3"/><path d="${l}" stroke="${INK}" stroke-width="2.6"/></svg><span>${n}</span></button>`}).join('');$('#cut').hidden=false;
  pic(`art/${k}.webp`)/* 미리 받아 둔다 */}
$('#cut').onclick=e=>{const b=e.target.closest('[data-n]');if(b){audio();S.yay();cutFor==='memo'?startMemo(+b.dataset.n):startPuzzle(cutFor,+b.dataset.n)}else if(!e.target.closest('#cutbox')||e.target.closest('#cutx')){$('#cut').hidden=true;S.pop()}};

/* ---------- 조각 만들기 ---------- */
async function startPuzzle(id,n){const[cols,rows]=CUTS[n],P=pz={id,n,cols,rows,img:null,ps:[],t:0,done:0,drag:null,seed:[]};$('#cut').hidden=true;
  /* 이웃한 조각의 볼록과 오목이 맞물리게 변마다 방향을 한 번만 정한다 */
  const sg=()=>Math.random()<.5?1:-1,hz=Array.from({length:rows+1},()=>Array.from({length:cols},sg)),vt=Array.from({length:rows},()=>Array.from({length:cols+1},sg));
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)P.ps.push({c,r,e:[r?hz[r][c]:0,c<cols-1?vt[r][c+1]:0,r<rows-1?-hz[r+1][c]:0,c?-vt[r][c]:0],in:false,x:0,y:0,s:1});
  const o=P.ps.map((_,i)=>i);do{for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}}while(o.every((v,i)=>v===i));P.ps.forEach((p,i)=>p.slot=o[i]);
  go('puzzle');const im=await pic(`art/${id}.webp`);if(pz!==P)return;if(!im){go('ppick');return}P.img=im;layPuzzle()}
function edge(c,x0,y0,x1,y1,k,h){if(!k){c.lineTo(x1,y1);return}const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=uy*k,ny=-ux*k,p=(a,b)=>[x0+ux*(L/2+a*h)+nx*b*h,y0+uy*(L/2+a*h)+ny*b*h];
  c.lineTo(...p(-.42,0));c.bezierCurveTo(...p(-.2,-.02),...p(-.3,.22),...p(-.48,.42));c.bezierCurveTo(...p(-.72,.95),...p(.72,.95),...p(.48,.42));c.bezierCurveTo(...p(.3,.22),...p(.2,-.02),...p(.42,0));c.lineTo(x1,y1)}
function outline(c,p,w,h,o=0){const t=Math.min(w,h)*.3;c.beginPath();c.moveTo(o,o);edge(c,o,o,o+w,o,p.e[0],t);edge(c,o+w,o,o+w,o+h,p.e[1],t);edge(c,o+w,o+h,o,o+h,p.e[2],t);edge(c,o,o+h,o,o,p.e[3],t);c.closePath()}
function layPuzzle(){const P=pz;if(!P)return;const land=W>H,top=80,pad=14;let bw,bh,T;
  if(land){bh=Math.min(H-top-pad-4,(W-pad*3)*.62/AR);bw=bh*AR;const y=top+(H-top-pad-bh)/2;P.b=[pad+4,y,bw,bh];T=[pad*2+8+bw,top,W-bw-pad*3-8,H-top-pad]}
  else{bw=Math.min(W-pad*2-8,(H-top)*.52*AR);bh=bw/AR;P.b=[(W-bw)/2,top+4,bw,bh];T=[pad,top+bh+pad+10,W-pad*2,H-top-bh-pad*2-10]}
  const pw=bw/P.cols,ph=bh/P.rows,m=Math.min(pw,ph)*.3,fw=pw+m*1.5,fh=ph+m*1.5;let best=0;
  /* 보고 맞출 작은 원래 그림: 조각 자리의 위나 왼쪽 가운데, 조각이 더 크게 놓이는 쪽에 둔다 */
  const vw=clamp(bw*.36,112,230),vh=vw/AR;
  for(const[t,v]of[[[T[0],T[1]+vh+20,T[2],T[3]-vh-20],[T[0]+(T[2]-vw)/2,T[1]+7,vw,vh]],[[T[0]+vw+22,T[1],T[2]-vw-22,T[3]],[T[0]+7,T[1]+(T[3]-vh)/2,vw,vh]]])
    for(let c=1;c<=P.n;c++){const r=Math.ceil(P.n/c),s=Math.min(1,(t[2]-12)/c/fw,(t[3]-12)/r/fh);if(s>best+.001){best=s;P.tc=c;P.tr=r;P.tray=t;P.view=v}}
  Object.assign(P,{pw,ph,m,ts:best});
  if(P.img)for(const p of P.ps){const c=p.im=mk((pw+m*2+8)*DP,(ph+m*2+8)*DP),x=c.getContext('2d');x.scale(DP,DP);x.translate(m+4,m+4);x.lineJoin='round';x.save();outline(x,p,pw,ph);x.clip();x.drawImage(P.img,-p.c*pw,-p.r*ph,bw,bh);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=7;outline(x,p,pw,ph);x.stroke();x.restore();x.strokeStyle=INK;x.lineWidth=3;outline(x,p,pw,ph);x.stroke()}
  for(const p of P.ps){if(p===P.drag?.p)continue;if(p.in){[p.x,p.y]=home(p);p.s=1}else{[p.x,p.y]=nest(p);p.s=P.ts}}}
/* x, y는 조각 몸통의 가운데 */
const home=p=>[pz.b[0]+(p.c+.5)*pz.pw,pz.b[1]+(p.r+.5)*pz.ph],nest=p=>{const T=pz.tray,cw=T[2]/pz.tc,ch=T[3]/pz.tr;return[T[0]+(p.slot%pz.tc+.5)*cw,T[1]+(Math.floor(p.slot/pz.tc)+.5)*ch]};
function drawPiece(p,sh){const P=pz,w=P.pw+P.m*2+8,h=P.ph+P.m*2+8;g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);g.rotate(p.rot||0);if(sh){g.fillStyle='rgba(58,42,34,.28)';g.translate(6,9);outline(g,p,P.pw,P.ph,0);g.restore();g.save();g.translate(p.x+7,p.y+10);g.scale(p.s,p.s);g.translate(-P.pw/2,-P.ph/2);outline(g,p,P.pw,P.ph);g.fill();g.restore();g.save();g.translate(p.x,p.y);g.scale(p.s,p.s)}g.drawImage(p.im,-w/2,-h/2,w,h);g.restore()}
function drawPuzzle(dt){const P=pz;backdrop();if(!P)return;P.t+=dt;const[x,y,w,h]=P.b,T=P.tray,rr=(a,b,c,d,r)=>{g.beginPath();g.roundRect(a,b,c,d,r)};
  if(!P.done){g.fillStyle='rgba(255,255,255,.55)';rr(T[0],T[1],T[2],T[3],24);g.fill();
    if(P.img){const[a,b,c,d]=P.view;g.fillStyle=INK;rr(a-6,b-6,c+12,d+15,15);g.fill();g.fillStyle='#fffdf7';rr(a-3,b-3,c+6,d+6,12);g.fill();g.save();rr(a,b,c,d,9);g.clip();g.drawImage(P.img,a,b,c,d);g.restore()}}
  let k=1,wob=0,ox=0,oy=0;if(P.done){/* 다 맞추면 그림이 가운데로 커진다 */const t=Math.min(1,P.done/.7),e=t*t*(3-2*t),s=Math.min((W-36)/w,(H-top0()-112)/h);k=1+(s-1)*e;ox=(W/2-x-w/2)*e;oy=((H-top0()-112)/2+top0()-y-h/2)*e;wob=P.done>.7&&P.done<2.6?Math.sin(P.done*9)*.018*(2.6-P.done):0;P.done+=dt}
  g.save();g.translate(x+w/2+ox,y+h/2+oy);g.scale(k,k);g.rotate(wob);g.translate(-x-w/2,-y-h/2);
  g.fillStyle=INK;rr(x-7,y-2,w+14,h+15,20);g.fill();rr(x-7,y-7,w+14,h+14,20);g.fill();g.fillStyle='#fffdf7';rr(x-3,y-3,w+6,h+6,16);g.fill();
  if(P.img){if(P.done>.5){g.save();rr(x,y,w,h,12);g.clip();g.drawImage(P.img,x,y,w,h);g.restore()}
    else{/* 빈 자리는 선만 보인다. 그림도, 틀렸을 때의 힌트도 없다 */
      g.strokeStyle='rgba(58,42,34,.35)';g.lineWidth=2.5;g.setLineDash([7,7]);for(const p of P.ps)if(!p.in){g.save();g.translate(x+p.c*P.pw,y+p.r*P.ph);outline(g,p,P.pw,P.ph);g.stroke();g.restore()}g.setLineDash([]);
      P.ps.filter(p=>p.in).forEach(p=>drawPiece(p))}}
  g.restore();
  if(P.img&&!P.done){const f=1-Math.exp(-dt*14);for(const p of P.ps){if(p.in||P.drag&&P.drag.p===p)continue;const[a,b]=nest(p);p.x+=(a-p.x)*f;p.y+=(b-p.y)*f;p.s+=(P.ts-p.s)*f;drawPiece(p)}
    if(P.drag){const p=P.drag.p;p.s+=(1.04-p.s)*f;drawPiece(p,true)}}
  if(P.done>1.1&&$('#after').hidden)$('#after').hidden=false;drawBits(g,dt)}
const top0=()=>72;

/* ---------- 조각 옮기기 ---------- */
function pzDown(e){const P=pz;if(!P||!P.img||P.done||P.drag)return;const x=e.clientX,y=e.clientY;let b=null,m=1e9;
  for(const p of P.ps)if(!p.in){const a=Math.max(P.pw*p.s/2,26)+14,c=Math.max(P.ph*p.s/2,26)+14,d=Math.hypot((x-p.x)/a,(y-p.y)/c);if(Math.abs(x-p.x)<a&&Math.abs(y-p.y)<c&&d<m){m=d;b=p}}
  if(b){P.used=true;P.drag={p:b,id:e.pointerId,dx:(b.x-x)*.6,dy:(b.y-y)*.6-(e.pointerType==='touch'?18:0)};pzMove(e);S.pop()}}
function pzMove(e){const D=pz&&pz.drag;if(!D||D.id!==e.pointerId)return;D.p.x=clamp(e.clientX+D.dx,0,W);D.p.y=clamp(e.clientY+D.dy,0,H)}
function pzUp(e){const P=pz,D=P&&P.drag;if(!D||D.id!==e.pointerId)return;P.drag=null;const p=D.p,[a,b]=home(p),dx=Math.abs(p.x-a)/P.pw,dy=Math.abs(p.y-b)/P.ph;
  if(dx<.42&&dy<.42){p.in=true;p.x=a;p.y=b;p.s=1;S.done();burst(a,b,12,{v:160,k:'star',c:'#ffd21f'});if(P.ps.every(q=>q.in))win()}
  else{const[bx,by,bw,bh]=P.b;if(p.x>bx&&p.x<bx+bw&&p.y>by&&p.y<by+bh)tone(300,220,0,.18,.07)}}
function win(){const P=pz,D=byId(P.id);P.done=.001;P.drag=null;won[P.id]=Math.max(won[P.id]||0,P.n);keepWon();setTimeout(()=>{S.yay();burst(W/2,H*.4,50,{v:560})},350);setTimeout(()=>{if(pz===P)S.roar(D)},1300)}
$('#acolor').onclick=()=>{audio();S.pop();const D=byId(pz.id);pz=null;openColor(D)};
$('#anext').onclick=()=>{audio();S.pop();const i=PICS.indexOf(pz.id),L=PICS.slice(i+1).concat(PICS.slice(0,i+1)),k=L.find(q=>!won[q])||L[0],n=pz.n;startPuzzle(k,n)};
/* 아직 한 번도 안 만졌을 때만 손이 끄는 법을 보여 준다. 판 가운데로만 가서 제자리는 알려 주지 않는다 */
function pzHint(){const P=pz;if(!P||!P.img||P.used||P.done||idle<2.5)return null;const p=P.ps.find(p=>p.slot===0),[a,b]=nest(p),B=P.b,t=clamp((now*.55)%1.35,0,1),e=t*t*(3-2*t);return[a+(B[0]+B[2]/2-a)*e,b+(B[1]+B[3]/2-b)*e]}
pcards();
