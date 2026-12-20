// 3단계 호수 공원: 축척과 거리 미션
let tape=null,rul=[],riding=false;
const DV={동:[1,0],서:[-1,0],남:[0,1],북:[0,-1]};
// 캔버스에서 두 곳을 눌러 지도 자를 놓습니다. 장소 점 가까이를 누르면 점에 딱 붙습니다.
function rulerOn(cv,get,set){cv.style.touchAction='none';cv.onpointerdown=e=>{if(RG.id!=3&&!S.frag3)return;const b=cv.getBoundingClientRect(),k=W/b.width;let p=[(e.clientX-b.left)*k,(e.clientY-b.top)*k];const near=Object.values(PLACE).concat(RG.id==3?[[1800,400]]:[],[[S.x,S.y]]).map(q=>[Math.hypot(q[0]-p[0],q[1]-p[1]),q]).sort((x,y)=>x[0]-y[0])[0];if(near[0]<Math.max(110,26*k))p=near[1].slice();const r=get();Snd.fx('tap');set(r.length==1&&Math.hypot(r[0][0]-p[0],r[0][1]-p[1])>40?[r[0],p]:[p])}}
const atP=(n,r=50)=>Math.hypot(S.x-PLACE[n][0],S.y-PLACE[n][1])<r;
const tapeFrom=n=>tape&&Math.hypot(tape[0]-PLACE[n][0],tape[1]-PLACE[n][1])<12;
// 기준 장소에서 얼마나 떨어졌는지 말로
function away(n){const p=PLACE[n],dx=Math.round((S.x-p[0])/20)*10,dy=Math.round((S.y-p[1])/20)*10,o=[];if(Math.abs(dx)>=30)o.push(`${dx>0?'동':'서'}쪽으로 ${Math.abs(dx)}m쯤`);if(Math.abs(dy)>=30)o.push(`${dy>0?'남':'북'}쪽으로 ${Math.abs(dy)}m쯤`);return o.length?`${n}에서 ${o.join(', ')} 떨어진 곳`:`${n} 바로 앞`}
function addLake(M){
 M.learn3={t:'배우기: 축척과 거리',who:'달수',
  goal:a=>['공원 입구의 공원 지기님과 이야기하세요.','지도에서 매표소와 정자 사이의 길이를 자로 재세요. (공원 지기님)','매표소의 노란 발판에서 "줄자"를 누르고, 정자의 노란 발판까지 걸어가세요.'][a.step],
  hint:a=>a.step<2?['초록 옷을 입은 공원 지기님은 들어온 문 가까이에 계셔.','문에서 북쪽으로 조금만 걸어가 봐.','머리 위에 느낌표가 있는 분께 말을 걸어 봐.']:['노란 발판은 건물 가까운 길 위에 있어. 매표소는 호수의 서쪽에 있으니 그 발판부터 찾자.','발판 위에 서서 오른쪽의 "줄자" 버튼을 눌러. 그다음 길을 따라 북쪽으로 걸어가면 돼.','지도에 동그라미를 쳐 줄게. 정자 발판에 올라서면 "거리 읽기" 버튼이 나와.'],
  spot:a=>a.step==2?[400,440]:null};
 M.measure={t:'거리 표지판 만들기',npc:'sign',where:'식물원 앞 안내원 누나',nv:2,pz:a=>measurePz(a),
  qs:a=>[[['정자','식물원',4],['꽃시계','매점',4],['야외 무대','오리배 선착장',7]],[['식물원','자전거 대여소',6],['매표소','야외 무대',3],['오리배 선착장','매점',3]]][a.v],
  intro:()=>['손님들이 길을 물을 때 쓸 거리 표지판을 만들고 있어.','지도에서 길이를 재고, 실제로는 몇 m인지 알려 줄래? 1cm가 100m야.'],
  goal:()=>'지도에서 길이를 재어 실제 거리를 구하세요. (안내원 누나)',hint:()=>['먼저 지도에서 두 장소의 빨간 점을 차례로 눌러 자를 놓아 봐.','자의 0이 첫 번째 점에 맞춰져 있어. 두 번째 점이 있는 눈금의 숫자를 읽으면 돼.','1cm가 100m니까, 2cm는 100m가 두 번, 3cm는 세 번이야.'],spot:()=>null};
 const TP=[['식물원','서',2],['매점','북',3],['야외 무대','동',4]];
 M.tape={t:'탐정의 줄자',npc:'det',where:'자전거 대여소 앞 꼬마 탐정',nv:3,set:a=>TP[a.v],
  intro:a=>['사라진 오리배 열쇠가 어디에 묻혔는지 알아냈어!',`지도에서 ${TP[a.v][0]}의 ${TP[a.v][1]}쪽으로 ${TP[a.v][2]}cm 떨어진 곳이야. 줄자로 재어서 파 줄래?`],
  goal:a=>`${TP[a.v][0]}에서 ${TP[a.v][1]}쪽으로, 지도에서 ${TP[a.v][2]}cm인 곳을 파세요. 발판에서 "줄자"를 누르고 실제 거리만큼 걸어가세요.`,
  hint:a=>{const[n,d,c]=TP[a.v];return[`지도에서 ${c}cm면 실제로는 몇 m일까? 1cm가 100m라는 걸 떠올려 봐.`,`100m가 ${c}번이니까 ${c*100}m야. ${n}의 노란 발판에서 "줄자"를 누르고 출발하자.`,`지도에 동그라미를 쳐 줄게. 줄자가 ${c*100}m가 될 때까지 ${d}쪽으로 걸어가서 파 보자.`]},
  spot:a=>{const p=M.tape.tgt(a);return[p[0],p[1]+40]},tgt:a=>{const[n,d,c]=TP[a.v],p=PLACE[n];return[p[0]+DV[d][0]*c*200,p[1]+DV[d][1]*c*200]}};
 const ST=[[['정자',400,'식물원','동'],['자전거 대여소',200,'꽃시계','남'],['오리배 선착장',300,'매점','동']],[['매점',400,'꽃시계','북'],['오리배 선착장',700,'야외 무대','서'],['식물원',600,'자전거 대여소','동']]];
 M.stamp={t:'거리 도장 찍기',npc:'ranger',where:'매점 근처 도장 아저씨',nv:2,verb:'도장 찍기',
  intro:()=>['호수 공원 도장 여행에 온 걸 환영한다!','도장 찍을 곳은 방향과 거리로만 알려 주지. 지도에서 재어 보고 세 곳을 찾아가렴.'],
  goal:a=>`${ST[a.v][a.step][0]}에서 ${ST[a.v][a.step][3]}쪽으로 ${ST[a.v][a.step][1]}m 떨어진 곳의 발판에서 도장을 찍으세요. (${a.step}/3)`,
  hint:a=>{const[n,m,,d]=ST[a.v][a.step];return[`실제 거리 ${m}m는 지도에서 몇 cm일까? 100m가 1cm야.`,`${m}m는 지도에서 ${m/100}cm야. 지도를 펴고 ${n}에 자의 0을 맞춘 다음, ${d}쪽에 있는 장소의 점을 눌러 봐.`,'지도에 동그라미를 쳐 줄게. 그곳의 노란 발판에 올라서서 도장을 찍자.']},
  spot:a=>{const p=PLACE[ST[a.v][a.step][2]];return[p[0],p[1]+40]},
  door:(a,id)=>{const[n,m,t,w]=ST[a.v][a.step],h=nameOf(id);if(h==t){tape=null;if(a.step==2)return win(a,[[NPC_('ranger'),'도장 세 개를 모두 모았구나! 거리 읽기 박사로 인정한다!']]);a.step++;a.hint=0;save();Snd.fx('ok');return say([[DAL,`쾅! ${t} 도장을 찍었어. ${n}에서 ${w}쪽으로 정말 ${m}m였네.`],[DAL,'다음 도장을 찾아가자!']],hud)}
   wrong(a,h==n?`여기는 ${n}, 거리를 재기 시작하는 곳이야. 여기서 ${w}쪽으로 ${m}m 떨어진 곳을 찾아보자.`:rel(PLACE[n],PLACE[h])!=w+'쪽'?`여기는 ${h}. ${n}의 ${rel(PLACE[n],PLACE[h])}이야. 우리는 ${w}쪽으로 가야 해.`:`여기는 ${h}. ${w}쪽은 맞지만, 지도에서 ${n}부터 재면 ${m/100}cm가 아니야. 자로 다시 재어 볼까?`)}};
 M.short={t:'가장 짧은 길',npc:'tour',where:'야외 무대 앞 여행객 아주머니',nv:2,pz:a=>shortPz(a),
  set:a=>[{f:'식물원',t:'오리배 선착장',r:[[[6,2],[12,2],[12,8],[9,8]],[[6,2],[9,2],[9,8]],[[6,2],[2,2],[2,8],[9,8]]],an:1,m:900},{f:'꽃시계',t:'오리배 선착장',r:[[[12,4],[12,2],[9,2],[9,8]],[[12,4],[12,2],[2,2],[2,8],[9,8]],[[12,4],[12,8],[9,8]]],an:2,m:700}][a.v],
  intro:a=>[`짐이 무거워서 ${M.short.set(a).f}에서 ${M.short.set(a).t}까지 가장 짧은 길로 가고 싶어요.`,'길이 세 가지나 있는데, 어느 길이 가장 짧은지 알려 줄래요?'],
  goal:()=>'세 가지 길의 거리를 견주어 가장 짧은 길을 찾으세요. (여행객 아주머니)',hint:()=>['길이 꺾인 곳마다 나누어서 자로 재어 봐.','나누어 잰 길이를 모두 더하면 그 길의 길이가 돼.','세 길의 길이를 종이에 적어 놓고 견주어 보자. 가장 작은 수가 가장 짧은 길이야.'],spot:()=>null};
 const FN=[['야외 무대','동',4,'북',1],['정자','동',2,'남',1]];
 M.final3={t:'바위 밑의 지도 조각',who:'달수',nv:2,
  clues:a=>{const[n,d,c,e,f]=FN[a.v],p=PLACE[n];return[[`${d}쪽으로 ${c}cm`,q=>Math.abs((q[0]-p[0])*DV[d][0]-c*200)<30],[`${e}쪽으로 ${f}cm`,q=>Math.abs((q[1]-p[1])*DV[e][1]-f*200)<30]]},
  goal:a=>{const[n,d,c,e,f]=FN[a.v];return`${n}에서 지도로 ${d}쪽으로 ${c}cm, 그다음 ${e}쪽으로 ${f}cm 간 곳의 바위를 살펴보세요.`},
  hint:a=>{const[n,d,c,e,f]=FN[a.v];return['지도를 펴고 출발하는 곳에 자를 놓아 봐. 어디쯤인지 먼저 짚어 보자.',`실제로는 ${d}쪽으로 ${c*100}m, 그다음 ${e}쪽으로 ${f*100}m야. ${n} 발판에서 줄자를 시작하자.`,`지도에 동그라미를 쳐 줄게. ${c*100}m를 걸은 다음, 줄자를 끄고 그 자리에서 다시 켠 뒤 ${e}쪽으로 ${f*100}m를 재면 정확해.`]},
  spot:a=>REG[3].HIDE[a.v?1:0]};
}
function talk3(a,p){if(a&&a.id=='learn3'&&a.step==0)return say([[p,'어서 오렴! 지도는 실제 땅을 아주 작게 줄여서 그린 그림이란다.'],[p,'실제 거리를 얼마나 줄였는지 나타낸 것을 축척이라고 해. 그런데 축척이 적힌 조각이 날아가 버렸지 뭐냐.'],[p,'괜찮다! 지도에서 잰 길이와 실제로 잰 거리를 견주면 축척을 알아낼 수 있어. 먼저 지도부터 재어 보자.']],()=>{a.step=1;hud();cmPz(a)});
 if(a&&a.id=='learn3'&&a.step==1)return cmPz(a);if(a&&a.id=='learn3')return say([[p,'매표소 발판에서 줄자를 시작해서, 정자 발판까지 걸어가 보렴.']]);
 say([[p,'이 지도에서는 1cm가 실제 100m란다. 다른 지도는 다를 수 있으니 축척을 꼭 확인하렴.']])}
// 지도와 자가 있는 퍼즐 공통 틀
function rulerCard(title,body,opt={}){let r=[];modal(`<h2>${title}</h2><div class="two"><div><canvas></canvas><p style="font-size:15px;color:var(--teal)">지도에서 두 곳을 차례로 누르면 자가 놓여요.</p></div><div>${body}<p class="msg"></p><div class="row c"><button class="sub" id="x">나가기</button></div></div></div>`,'pz');const c=$('#mc canvas'),dr=()=>drawMap(c,{compass:true,ruler:r,...opt});dr();rulerOn(c,()=>r,v=>{r=v;dr()});on('#x',()=>{close('#modal');hud()});return{dr,opt,ms:t=>$('#mc .msg').textContent=t,reset:()=>{r=[];dr()}}}
const numBox=(u)=>`<div class="num"><button class="sub" id="m" aria-label="줄이기">−</button><b id="nv">0${u}</b><button class="sub" id="p" aria-label="늘리기">+</button></div><div class="row c"><button class="red" id="r">확인</button></div>`;
function bindNum(u,st,f){let v=0;const s=()=>$('#nv').textContent=v+u;on('#m',()=>{v=Math.max(0,v-st);s()});on('#p',()=>{v=Math.min(st*20,v+st);s()});on('#r',()=>f(v))}
function cmPz(a){const k=rulerCard('지도에서 길이를 재어 보자','<p><b>매표소</b>와 <b>정자</b>의 빨간 점을 차례로 누르세요. 두 점 사이는 지도에서 몇 cm일까요?</p>'+numBox('cm'));bindNum('cm',1,v=>{if(v!=3){a.wrong++;save();Snd.fx('no');return k.ms('매표소 점에 0이 오도록 자를 놓고, 정자 점이 있는 눈금을 읽어 봐요.')}a.step=2;a.hint=0;save();Snd.fx('ok');close('#modal');say([[NPC_('keeper'),'맞아, 지도에서는 3cm구나. 그럼 실제로는 얼마나 멀까?'],[NPC_('keeper'),'줄자를 빌려주마. 매표소의 노란 발판에 서서 "줄자"를 누르고, 정자의 노란 발판까지 걸어가 보렴.']],hud)})}
function scalePz(a){modal(`<h2>축척을 알아내자</h2><p style="font-size:21px">지도에서 잰 길이는 <b>3cm</b>, 실제로 잰 거리는 <b>300m</b>예요.</p><p class="mt" style="font-size:21px">그렇다면 이 지도에서 <b>1cm</b>는 실제로 몇 m일까요?</p>${numBox('m')}<p class="msg"></p>`);bindNum('m',50,v=>{if(v!=100){a.wrong++;save();Snd.fx('no');$('#mc .msg').textContent='3cm가 300m예요. 300m를 똑같이 셋으로 나누면 얼마일까요?';return}close('#modal');win(a,[[DAL,'1cm가 100m! 우리가 지도의 축척을 알아냈어!'],[DAL,'이제 지도에서 길이를 재기만 하면 실제 거리를 알 수 있겠다.']])})}
function measurePz(a){const q=M.measure.qs(a);const sh=()=>{const[f,t,c]=q[a.step],k=rulerCard(`거리 표지판 만들기 (${a.step+1}/3)`,`<p><b>${f}</b>에서 <b>${t}</b>까지 실제 거리는 몇 m일까요?</p><p style="font-size:16px">이 지도의 축척: 1cm가 100m</p>`+numBox('m'));bindNum('m',100,v=>{if(v!=c*100){a.wrong++;save();Snd.fx('no');return k.ms(v==c?'지도에서 잰 길이는 맞아요. 실제 거리로 바꾸어 볼까요?':`${f} 점과 ${t} 점에 자를 놓고 눈금을 읽은 다음, 1cm를 100m로 바꾸어 봐요.`)}Snd.fx('ok');a.step++;save();if(a.step<3)return sh();close('#modal');win(a,[[NPC_('sign'),'표지판 완성! 이제 손님들이 얼마나 걸어야 하는지 바로 알 수 있겠어.']])})};sh()}
function shortPz(a){const s=M.short.set(a),N=['가','나','다'];let i=0;const k=rulerCard('가장 짧은 길 찾기',a.step?`<p><b>${N[s.an]} 길</b>이 가장 짧아요! 이 길의 실제 거리는 모두 몇 m일까요?</p><p style="font-size:16px">이 지도의 축척: 1cm가 100m</p>`+numBox('m'):`<p><b>${s.f}</b>에서 <b>${s.t}</b>까지 가는 세 길을 눌러 보고, 자로 재어 견주어 보세요.</p><div class="row c mt">${N.map((n,j)=>`<button class="sub" data-r="${j}">${n} 길</button>`).join('')}</div><div class="row c mt"><button class="red" id="ok"></button></div>`,{route:s.r[a.step?s.an:0]});
 if(a.step)return bindNum('m',100,v=>{if(v!=s.m){a.wrong++;save();Snd.fx('no');return k.ms('꺾인 곳마다 나누어 재고, 나온 길이를 모두 더해 봐요.')}close('#modal');win(a,[[NPC_('tour'),'덕분에 짧은 길로 편하게 가겠어요. 정말 고마워요!']])});
 const sel=j=>{i=j;k.opt.route=s.r[j];$('#mc').querySelectorAll('[data-r]').forEach((b,n)=>b.style.boxShadow=n==j?'0 0 0 5px #8a3fb0':'');$('#ok').textContent=`${N[j]} 길이 가장 짧아요`;k.dr()};sel(0);$('#mc').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{Snd.fx('tap');sel(+b.dataset.r)});
 on('#ok',()=>{if(i!=s.an){a.wrong++;save();Snd.fx('no');return k.ms('더 짧은 길이 있어요. 길마다 꺾인 곳을 나누어 재고 더해 볼까요?')}Snd.fx('ok');a.step=1;save();shortPz(a)})}
// 걸어 다니며 쓰는 줄자
function tapeActs(a,o){if(!a)return;if(a.id=='learn3'&&a.step==2&&atP('정자',60))o.push([.3,'거리 읽기',()=>{if(!tapeFrom('매표소'))return say([[DAL,'줄자를 매표소 발판에서 시작해야 해. 줄자를 끄고, 매표소의 노란 발판에 서서 다시 켜 보자.']]);tape=null;Snd.fx('ok');say([[DAL,'줄자에 300m라고 나왔어! 지도에서는 3cm였지?']],()=>scalePz(a))}]);
 if(a.id=='tape'&&tape&&Math.hypot(S.x-tape[0],S.y-tape[1])>60)o.push([.5,'여기 파기',()=>{const n=M.tape.set(a)[0],t=M.tape.tgt(a);Snd.fx('dig');if(!tapeFrom(n))return say([[DAL,`줄자를 ${n}의 노란 발판에서 시작해야 해. 줄자를 끄고, 그 발판에 서서 다시 켜 보자.`]]);if(Math.hypot(S.x-t[0],S.y-t[1])<50){tape=null;return win(a,[[NPC_('det'),'열쇠다! 정확한 거리에 있었어. 너도 탐정이 될 수 있겠는걸?']])}wrong(a,`여기는 ${away(n)}이야. 지도의 길이를 실제 거리로 바꾸어 다시 재어 볼까?`)}])}
function ending3(){S.frag3=true;S.act=null;save();Snd.fx('win');modal(`<h2>세 번째 지도 조각, 축척을 찾았다!</h2><canvas id="ec" style="width:100%;max-width:560px;margin:auto;border-radius:6px;display:block"></canvas><p class="mt">축척은 실제 거리를 지도에서 얼마나 줄였는지 나타내요. 지도 아래의 막대자를 보면 실제 거리를 바로 어림할 수 있어요.</p><p class="mt"><b style="color:var(--teal)">새 도구: 자전거.</b> 버튼을 누르면 어느 지역에서나 빠르게 달릴 수 있어요. 호수 공원의 보물상자 3개도 열 수 있어요.</p><div class="row c"><button id="k" class="mt">탐험 계속하기</button></div>`);drawMap($('#ec'),{compass:true});
 on('#k',()=>{close('#modal');say([[DAL,'이제 지도 조각은 하나만 남았어. 마지막 조각은 바위산에 있대!'],[DAL,'서쪽 끝의 문이 열렸어. 자전거를 타고 보물상자를 찾아도 좋고, 바로 떠나도 좋아!']],hud)})}
const CQ3=[['식물원에서 자전거 대여소를 지나 꽃시계까지 가면 모두 몇 m일까요?',['800m','600m','400m','1000m'],'800m','꺾인 곳에서 나누어 재고 더해 봐요.'],['다른 지도는 1cm가 실제 200m를 나타내요. 그 지도에서 3cm는 실제로 몇 m일까요?',['600m','300m','200m','500m'],'600m','1cm마다 200m씩이에요. 200m가 세 번이면 얼마일까요?'],['같은 크기의 종이에 그린 두 지도가 있어요. (가)는 1cm가 100m, (나)는 1cm가 500m예요. 우리 공원의 작은 길까지 더 자세히 보여 주는 지도는 어느 것일까요?',['(가) 지도','(나) 지도','두 지도가 똑같다'],'(가) 지도','1cm에 더 좁은 땅을 담을수록 자세하게 그릴 수 있어요.']],CR3=['오리 모자','자전거 헬멧','물놀이 튜브'];
function chest3(i){if(!S.frag3)return say([[DAL,'줄자 모양 자물쇠가 걸려 있어. 이곳의 지도 조각을 찾은 다음에 다시 오자.']]);const[q,o,an,h]=CQ3[i-6],k=rulerCard('줄자 자물쇠',`<p><b>${q}</b></p><div class="mt2 mt" style="grid-template-columns:1fr 1fr">${shuffle(o).map(n=>`<button class="sub" data-a="${n}">${n}</button>`).join('')}</div>`);
 $('#mc').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a!=an){Snd.fx('no');return k.ms(h)}S.chest.push(i);Snd.fx('win');hud();modal(`<div style="text-align:center"><h2>찰칵! 보물상자가 열렸다</h2><p>정답은 <b>${an}</b></p><p class="mt j" style="font-size:24px;color:var(--teal)">새 꾸미기: ${CR3[i-6]}</p><div class="row c"><button class="mt" id="w">바로 꾸미기</button><button class="sub mt" id="k">계속 탐험</button></div></div>`);on('#k',()=>close('#modal'));on('#w',()=>maker(false))})}
