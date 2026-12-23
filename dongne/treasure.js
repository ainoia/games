// 마을 전체 보물찾기와 엔딩
const CLASS_NAME=window.__baeumClassName||'4학년 3반';                       // 완성 지도와 인증서에 새길 이름
let party=false,confetti=[];
const allFrag=()=>S.frag&&S.frag2&&S.frag3&&S.frag4;
const HW=['처음 마을의','둥근 땅','한가운데를','파라!'];
// 바위산 → 호수 공원 → 시장 거리 → 시작 마을 차례. [단서 글, 맞는지] 묶음이 두 벌씩 있습니다.
const HUNT=[
 {r:4,o:'돌탑',c:[[['높이가 400m와 500m 사이',p=>land(...p).n==4],['정상보다 남쪽',p=>p[1]>870]],[['높이가 100m보다 낮은 곳',p=>land(...p).n==0],['전망대보다 남동쪽',p=>p[0]>2385&&p[1]>690]]],
  h:[['지도에서 400이라고 적힌 등고선과 500이라고 적힌 등고선을 찾아봐.','두 선 사이는 정상 둘레의 좁은 띠야. 그 띠에서 정상의 아래쪽을 살펴보자.'],['등고선을 하나도 넘지 않은 낮은 땅이야. 먼저 전망대를 찾아봐.','전망대가 있는 언덕에서 남쪽으로 내려온 다음, 동쪽을 살펴보자.']]},
 {r:3,o:'바위',c:[[['식물원에서 서쪽으로 100m',p=>Math.abs(p[0]-1000)<30],['거기서 남쪽으로 100m',p=>Math.abs(p[1]-600)<30]],[['야외 무대에서 동쪽으로 300m',p=>Math.abs(p[0]-1000)<30],['거기서 북쪽으로 100m',p=>Math.abs(p[1]-1400)<30]]],
  h:[['실제 거리 100m는 지도에서 1cm야. 지도에 자를 놓아 어디쯤인지 짚어 보자.','식물원의 노란 발판에서 줄자를 켜고, 서쪽으로 100m 간 다음 남쪽으로 100m를 가면 돼.'],['실제 거리 100m는 지도에서 1cm야. 300m는 몇 cm일까?','야외 무대의 노란 발판에서 줄자를 켜고, 동쪽으로 300m 간 다음 북쪽으로 100m를 가면 돼.']]},
 {r:2,o:'항아리',c:[[['[[은행]]보다 남쪽',p=>p[1]>940],['[[주차장]]보다 동쪽',p=>p[0]>2420]],[['[[찻집]]보다 북쪽',p=>p[1]<900],['[[우체국]]보다 서쪽',p=>p[0]<800]]],
  h:[['범례에서 두 기호의 뜻을 먼저 읽어 봐.','은행의 아래쪽, 주차장의 오른쪽이 겹치는 곳이야. 지도의 동쪽 끝을 살펴보자.'],['범례에서 두 기호의 뜻을 먼저 읽어 봐.','찻집의 위쪽, 우체국의 왼쪽이 겹치는 곳이야. 지도의 북서쪽을 살펴보자.']]},
 {r:1,o:'그루터기',c:[[['광장의 남동쪽',p=>p[0]>1400&&p[1]>1050],['냇물보다 동쪽',p=>p[0]>sx(p[1])]],[['광장의 남서쪽',p=>p[0]<1400&&p[1]>1050],['꽃밭보다 서쪽',p=>p[0]<825]]],
  h:[['남동쪽은 남쪽과 동쪽의 가운데야. 지도에서 광장을 짚고 오른쪽 아래를 봐.','냇물을 건너서 아래쪽으로 내려가 보자. 남쪽의 튼튼한 다리로 건너면 가까워.'],['남서쪽은 남쪽과 서쪽의 가운데야. 지도에서 광장을 짚고 왼쪽 아래를 봐.','꽃밭을 지나서 서쪽으로 더 가 보자.']]}];
const hv=a=>(a.v>>Math.min(a.step,3))&1,huntSpot=a=>REG[HUNT[a.step].r].HIDE.find(p=>HUNT[a.step].c[hv(a)].every(c=>c[1](p)));
function addHunt(M){
 M.hunt={t:'마지막 보물찾기',who:'달수',nv:16,
  goal:a=>a.step<4?`${REG[HUNT[a.step].r].name}의 ${HUNT[a.step].o}를 찾으세요: ${HUNT[a.step].c[hv(a)].map(c=>c[0]).join(', ')}`.replace('돌탑를','돌탑을'):`쪽지를 이어 읽고 보물을 찾으세요: “${HW.join(' ')}”`,
  hint:a=>a.step<4?[...(RG.id==HUNT[a.step].r?[HUNT[a.step].h[hv(a)][0]]:[`이번 단서는 ${REG[HUNT[a.step].r].name}에 있어. ${RG.id>HUNT[a.step].r?'들어왔던 문으로 되돌아가자. 자전거를 타면 빨라!':'문을 지나 그곳으로 가자.'}`]),HUNT[a.step].h[hv(a)][1],RG.id==HUNT[a.step].r?'지도에 동그라미를 쳐 줄게. 그 근처를 찾아보자!':`먼저 ${bat(REG[HUNT[a.step].r].name,'으로','로')} 가야 해. 도착하면 동그라미를 쳐 줄게.`.replace('마을으로','마을로')]
   :['우리가 맨 처음 탐험한 마을은 어디였지?','시작 마을에서 길이 사방으로 만나는 둥근 땅은 어디일까?','지도에 동그라미를 쳐 줄게. 광장 한가운데에 서면 "보물 파기" 버튼이 나와.'],
  spot:a=>a.step<4?(RG.id==HUNT[a.step].r?huntSpot(a):null):RG.id==1?[1400,1090]:null};
}
function offerHunt(){say([[DAL,'완성된 지도의 뒷면에 글씨가 있어. "네 마을을 거슬러 지나는 자, 보물을 얻으리라."'],[DAL,'바위산에서 시작해서 처음 마을까지 되돌아가며 단서를 찾는 거야. 지금 시작할까?',[['시작하자!',()=>{if(S.hs){S.act=S.hs;S.hs=null}else begin('hunt');hud();say([[DAL,'네 가지를 모두 써야 해. 방위, 기호와 범례, 축척, 등고선!'],[DAL,`첫 단서는 ${REG[HUNT[S.act.step]?.r||1].name}에 있어. 지도를 펴 보자.`]],hud)}],['다른 것부터 할래']]]],hud)}
function huntActs(a,o,add){
 if(a.step<4&&RG.id==HUNT[a.step].r)STUMPS.forEach(s=>add(s[0],s[1],'살펴보기',()=>{const c=HUNT[a.step].c[hv(a)],ok=c.map(k=>k[1](s));if(!ok.every(Boolean))return wrong(a,'아무것도 없네. 단서와 견주어 보자.\n'+c.map((k,i)=>`${k[0]}: ${ok[i]?'맞아':'아니야'}`).join(', '));
   const n=a.step++;a.hint=0;tape=null;save();Snd.fx('win');say([[DAL,`찾았다! 쪽지에 적힌 말은 “${HW[n]}” …뒤가 더 있나 봐.`.replace('파라!” …뒤가 더 있나 봐.','파라!” 이게 마지막이야!')],[DAL,a.step<4?`다음 단서는 ${REG[HUNT[a.step].r].name}에 있대. 왔던 길을 되돌아가자!`:`쪽지 네 장을 이으면 “${HW.join(' ')}” …어디를 말하는 걸까?`]],hud)}));
 if(a.step==4&&RG.id==1&&Math.hypot(S.x-1400,S.y-1060)<75)o.push([.2,'보물 파기',()=>{Snd.fx('dig');party=true;boom();win(a,[[DAL,'상자다! {이름}, 우리가 보물을 찾았어!'],[NPC_('lib'),'축하한다! 네가 도와준 마을 사람들이 모두 모였단다.'],[{n:'산 지기님',look:REG[4].NPC.mguide.look},'네 마을을 모두 지나 온 탐험가만 열 수 있는 상자란다. 어서 열어 보렴!']])}])}
const boom=()=>{confetti=Array.from({length:130},()=>({x:1400+(Math.random()-.5)*160,y:1010,vx:(Math.random()-.5)*520,vy:-260-Math.random()*520,c:CLOTH[Math.floor(Math.random()*5)],r:Math.random()*6}))};
function drawParty(ad,t){if(!party||RG.id!=1)return;ad(SP.chestopen,1400,1030,{k:1.3});let i=0;for(const r of Object.values(REG))for(const k in r.NPC){if(r.id==1)continue;const a=i++/16*6.283+.2;ad(SP['n'+k],1400+Math.cos(a)*235,1070+Math.sin(a)*165,{dy:-Math.abs(Math.sin(t/190+i))*9})}}
function drawConfetti(c,dt){if(!confetti.length)return;confetti=confetti.filter(p=>p.y<1400);for(const p of confetti){p.vy+=620*dt;p.vx*=.985;p.vy=Math.min(p.vy,190);p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*5;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;c.fillRect(-6,-4,12,8);c.restore()}}
/* 완성 지도: 네 지역을 한 장에 */
let bigMap=null;
function makeBig(){
 // 실제 이동 방향 그대로: 시작 마을 -동쪽-> 시장 거리 -북쪽-> 호수 공원 -서쪽-> 바위산
 const keep=RG.id,cw=1000,ch=750,X=2060,c=document.createElement('canvas');c.width=2540;c.height=1560;const g=c.getContext('2d'),F=s=>`${s}px Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif`,T=(t,x,y,s,f='#4a3426',a='center')=>{g.font=F(s);g.fillStyle=f;g.textAlign=a;g.fillText(t,x,y)};
 g.fillStyle='#8d7553';g.fillRect(0,0,c.width,c.height);g.fillStyle='#f4ebcf';g.fillRect(14,14,c.width-28,c.height-28);
 const P=[[4,0,0],[3,1,0],[1,0,1],[2,1,1]];
 for(const[n,x,y]of P){useRegion(n);const m=document.createElement('canvas');drawMap(m,{whole:true,lines:true,col:true,ruler:[]});g.drawImage(m,30+x*cw,30+y*ch,cw,ch)}useRegion(keep);
 g.strokeStyle='rgba(160,120,70,.55)';g.lineWidth=3;g.setLineDash([16,12]);g.beginPath();g.moveTo(30+cw,30);g.lineTo(30+cw,30+2*ch);g.moveTo(30,30+ch);g.lineTo(30+2*cw,30+ch);g.stroke();g.setLineDash([]);g.strokeStyle='#8a6a40';g.lineWidth=6;g.strokeRect(30,30,2*cw,2*ch);
 for(const[n,x,y]of P){const t=REG[n].name;g.font=F(44);const w=g.measureText(t).width+34;g.fillStyle='#cf5440';g.fillRect(44+x*cw,44+y*ch,w,60);T(t,44+x*cw+17,90+y*ch,44,'#fffaf0','left')}
 const m=X+225;T(`${CLASS_NAME} 탐험대`,m,90,46);T('우리 동네',m,190,94,'#cf5440');T('지도',m,290,94,'#cf5440');
 g.strokeStyle='#4a3426';g.fillStyle='#cf5440';g.lineWidth=7;g.beginPath();g.moveTo(m,462);g.lineTo(m,385);g.moveTo(m-58,425);g.lineTo(m+58,425);g.stroke();g.beginPath();g.moveTo(m,352);g.lineTo(m-18,392);g.lineTo(m+18,392);g.fill();T('북',m,344,32);T('남',m,496,32);T('서',m-82,437,32);T('동',m+82,437,32);
 const box=(y,h,t)=>{g.strokeStyle='#c9ae7c';g.lineWidth=4;g.strokeRect(X+10,y,430,h);T(t,m,y+42,34)};
 box(520,520,'범례');Object.keys(SYM).forEach((n,i)=>{const x=X+(i%2?235:28),y=580+Math.floor(i/2)*75;g.drawImage(SYI[n],x,y,52,52);T(n.replace('버스 정류장','정류장'),x+62,y+38,30,'#4a3426','left')});
 const u=200*cw/W;box(1058,140,'축척');for(let i=0;i<4;i++){g.fillStyle=i%2?'#fffdf6':'#4a3426';g.fillRect(m-2*u+i*u,1150,u,16);g.strokeStyle='#4a3426';g.lineWidth=3;g.strokeRect(m-2*u+i*u,1150,u,16)}[0,200,400].forEach((v,i)=>T(v+(i==2?'m':''),m+(i-1)*2*u,1140,26));
 box(1216,314,'땅의 높이');for(let i=5;i>=0;i--){const y=1274+(5-i)*41;g.fillStyle=HC[i];g.fillRect(X+60,y,120,33);g.strokeStyle='#a0562c';g.lineWidth=2;g.strokeRect(X+60,y,120,33);T(i?`${i*100}m 이상`:'100m 미만',X+205,y+28,28,'#4a3426','left')}
 return bigMap=c}
function showBig(next){const b=makeBig();modal(`<h2>보물은 완성된 우리 동네 지도!</h2><div class="scroll" style="overflow:auto;touch-action:pan-x pan-y;max-height:72vh;border-radius:6px"><canvas id="bc" style="display:block;width:100%"></canvas></div><p class="mt">흩어졌던 네 조각이 모여 하나의 지도가 되었어요. 방위표, 기호와 범례, 축척, 등고선을 모두 찾아보세요.</p><div class="row c mt"><button class="sub" id="z">크게 보기</button><button id="k">${next?'인증서 받기':'닫기'}</button></div>`);$('#mc').style.width='min(1180px,100%,calc((100vh - 290px)*1.63 + 48px))';const c=$('#bc');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);let big=false;
 const shut=()=>{$('#mc').style.width='';close('#modal');next&&next()};on('#k',shut);on('#z',()=>{big=!big;c.style.width=big?'240%':'100%';$('#z').textContent=big?'작게 보기':'크게 보기'})}
const rank=()=>total()>=63?'전설의 탐험가':total()>=45?'뛰어난 탐험가':'용감한 탐험가';
function showCert(next){const save_=!/claude/.test(location.host)&&location.protocol!='about:';modal(`<canvas id="cc" width="1400" height="980" style="display:block;width:100%;border-radius:6px"></canvas><div class="row c mt">${save_?'<button class="sub" id="dl">그림으로 저장</button>':''}<button id="k">${next?'탐험 계속하기':'닫기'}</button></div>`);$('#mc').style.width='min(900px,100%,calc((100vh - 130px)*1.43))';
 const c=$('#cc'),g=c.getContext('2d'),F=s=>`${s}px Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif`,T=(t,x,y,s,f='#4a3426',a='center')=>{g.font=F(s);g.fillStyle=f;g.textAlign=a;g.fillText(t,x,y)};g.fillStyle='#fffaf0';g.fillRect(0,0,1400,980);g.save();g.globalAlpha=.1;makeBig();g.drawImage(bigMap,30,30,2000,1500,0,0,1400,980);g.restore();
 g.strokeStyle='#cf5440';g.lineWidth=16;g.strokeRect(34,34,1332,912);g.strokeStyle='#c9ae7c';g.lineWidth=5;g.strokeRect(56,56,1288,868);T('탐험가 인증서',700,190,104,'#cf5440');T(CLASS_NAME,860,290,44);T(S.name,860,385,86);T(`위 어린이는 ${bat(rank(),'으로','로')}서 지도를 읽고`,860,460,36);T('네 마을의 사라진 지도 조각을 모두 찾았기에',860,508,36);T('이 인증서를 줍니다.',860,556,36);
 const dr=(s,x,y,k)=>s&&g.drawImage(s.c,x-s.ax*k,y-s.ay*k,s.w*k,s.h*k);dr(KID[0][1],270,590,2.500);dr(SP.otter,440,595,1.900);
 const L=[['방위',()=>{g.strokeStyle='#4a3426';g.lineWidth=7;g.beginPath();g.moveTo(0,38);g.lineTo(0,-20);g.moveTo(-34,8);g.lineTo(34,8);g.stroke();g.fillStyle='#cf5440';g.beginPath();g.moveTo(0,-46);g.lineTo(-16,-14);g.lineTo(16,-14);g.fill()}],['기호와 범례',()=>g.drawImage(SYI.서점,-42,-42,84,84)],['축척',()=>{g.fillStyle='#f2c230';g.fillRect(-52,-20,104,42);g.strokeStyle='#4a3426';g.lineWidth=5;g.strokeRect(-52,-20,104,42);g.beginPath();for(let i=-2;i<=2;i++){g.moveTo(i*21,-20);g.lineTo(i*21,i%2?-8:2)}g.stroke()}],['땅의 높낮이',()=>[[50,38,1],[37,27,2],[24,17,4],[11,8,5]].forEach((e,i)=>{g.beginPath();g.ellipse(-i*7,0,e[0],e[1],0,0,7);g.fillStyle=HC[e[2]];g.fill();g.strokeStyle='#a0562c';g.lineWidth=3;g.stroke()})]];
 L.forEach(([n,f],i)=>{const x=250+i*300;g.fillStyle='#f4ebcf';g.strokeStyle='#c9ae7c';g.lineWidth=4;g.fillRect(x-125,640,250,160);g.strokeRect(x-125,640,250,160);g.save();g.translate(x,700);f();g.restore();T(n,x,782,32)});
 const d=new Date();T(`모은 별 ${total()}개   보물상자 ${S.chest.length}개`,110,880,36,'#2f857c','left');T(`${S.doneAt||`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`}   우리 동네 탐험대`,1290,880,36,'#4a3426','right');
 on('#k',()=>{$('#mc').style.width='';close('#modal');next&&next()});on('#dl',()=>{const a=document.createElement('a');a.download=`탐험가 인증서 ${S.name}.png`;a.href=c.toDataURL('image/png');a.click()})}
function treasureEnd(){const d=new Date();S.doneAt=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`;save();boom();showBig(()=>showCert(()=>say([[DAL,'처음에는 위쪽이 북쪽이라는 것만 알았는데, 이제는 어떤 지도든 읽을 수 있겠어!'],[DAL,'우리 진짜 동네의 지도도 펼쳐 볼까? 거기에도 네 가지가 모두 숨어 있을 거야.'],[DAL,'완성 지도와 인증서는 수첩에서 언제든 다시 볼 수 있어. 정말 멋진 탐험이었어, {이름}!']],hud)))}
