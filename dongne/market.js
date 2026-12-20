// 2단계 시장 거리: 기호와 범례 미션
const GIVE={post:'letter',kid:'cat',garden:'dig',grandpa:'guide',granny:'errand',maker:'survey',paint:'stick',jiu:'design',sign:'measure',det:'tape',ranger:'stamp',tour:'short',bot:'alt',hiker:'gentle',forest:'order',artist:'color'};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nameOf=id=>BLD.find(b=>b.id==id).name,doorN=n=>BLD.find(b=>b.name==n).door;
function addMarket(M){
 M.learn2={t:'배우기: 기호와 범례',who:'달수',
  goal:a=>a.step==0?'시장 거리 입구의 상인회장님과 이야기하세요.':a.step==1?'상인회장님과 함께 범례를 채우세요.':'지도에서 [[서점]] 기호를 찾아, 그곳에 있는 사람을 만나세요.',
  hint:a=>a.step<2?['붉은 옷을 입은 상인회장님은 시장 거리 입구 가까이에 계셔.','우리가 들어온 문의 동쪽을 살펴봐.','머리 위에 느낌표가 있는 분이야. 가까이 가서 말을 걸어 봐.']:['지도를 펴고 오른쪽의 범례에서 [[서점]] 기호의 뜻을 먼저 읽어 봐.','[[서점]] 이 기호는 책 모양이니까 서점이야. 지도의 북쪽에서 같은 기호를 찾아봐.','지도에 동그라미를 쳐 줄게. 안내판으로 현재 위치를 확인하고 가 보자.'],
  spot:a=>a.step==2?PLACE.서점:null};
 M.errand={t:'기호 심부름',npc:'granny',where:'시장 앞 떡집 할머니',nv:3,verb:'들어가기',
  list:a=>[['은행','약국','찻집'],['우체국','서점','은행'],['찻집','우체국','약국']][a.v],
  intro:()=>['떡을 배달해야 하는데 가게를 비울 수가 없구나.','갈 곳을 기호로 적어 두었단다. 적힌 차례대로 다녀와 주겠니?'],
  goal:a=>'차례대로 떡을 배달하세요: '+M.errand.list(a).map((n,i)=>i<a.step?'(배달 끝)':`[[${n}]]`).join(' → '),
  hint:a=>{const n=M.errand.list(a)[a.step];return[`지금 찾을 기호는 [[${n}]] 이거야. 먼저 지도의 범례에서 뜻을 찾아봐.`,`[[${n}]] 이 기호의 뜻은 ${bat(n,'이야','야')}. 이제 지도에서 같은 기호가 어디에 있는지 찾아봐.`,'지도에 동그라미를 쳐 줄게. 건물 문 앞까지 가서 "들어가기"를 누르면 돼.']},
  spot:a=>PLACE[M.errand.list(a)[a.step]],
  door:(a,id)=>{const L=M.errand.list(a),n=nameOf(id);if(n==L[a.step]){const w={n:n+' 직원',look:{hair:[0,1,2,3,4][id.length%5],hc:1,ccol:'#4f86b0',nobag:1}};if(a.step==2)return win(a,[[w,'떡이 왔구나! 고맙다고 전해 주렴.'],[NPC_('granny'),'기호만 보고 세 곳을 다 찾아가다니, 정말 야무지구나!']]);a.step++;a.hint=0;save();Snd.fx('ok');return say([[w,'떡 배달이구나, 고마워!'],[DAL,`다음에 갈 곳은 [[${L[a.step]}]] 이 기호야. 지도를 펴 보자!`]],hud)}
   wrong(a,`여기는 ${bat(n,'이야','야')}. ${n}의 기호는 [[${n}]] 이 그림인데, 쪽지에는 [[${L[a.step]}]] 이 그림이 있어. 범례를 다시 볼까?`)}};
 M.survey={t:'모르는 기호 조사',npc:'maker',where:'우체국 근처 지도 제작자',nv:2,verb:'조사하기',
  list:a=>[['논','박물관','버스 정류장'],['밭','주차장','과수원']][a.v],
  intro:()=>['범례가 찢어져서 뜻을 알 수 없는 기호가 있단다.','지도에서 그 기호가 있는 곳에 직접 가서, 무엇인지 알아 와 주겠니?'],
  goal:a=>`지도에서 [[${M.survey.list(a)[a.step]}]] 기호가 있는 곳에 가서 무엇인지 조사하세요. (${a.step}/3)`,
  hint:a=>{const n=M.survey.list(a)[a.step];return[`지도를 펴고 [[${n}]] 이것과 똑같은 기호를 찾아봐.`,'기호 가까이에 있는 길과 다른 기호를 기억해 두면 찾아가기 쉬워. 안내판에서 현재 위치도 확인해 봐.','지도에 동그라미를 쳐 줄게. 그곳의 건물이나 팻말 앞에서 "조사하기"를 눌러 봐.']},
  spot:a=>PLACE[M.survey.list(a)[a.step]],
  door:(a,id)=>{const L=M.survey.list(a),n=nameOf(id);if(n==L[a.step]){if(!S.sym.includes(n))S.sym.push(n);if(a.step==2)return win(a,[[DAL,`알아냈다! [[${n}]] 이 기호의 뜻은 ${bat(n,'이야','야')}.`],[NPC_('maker'),'훌륭해! 네가 알아 온 세 가지를 범례에 적어 두었단다.']]);a.step++;a.hint=0;save();Snd.fx('ok');return say([[DAL,`알아냈다! [[${n}]] 이 기호의 뜻은 ${bat(n,'이야','야')}. 범례에 적어 둘게.`],[DAL,`다음에 조사할 기호는 [[${L[a.step]}]] 이거야.`]],hud)}
   wrong(a,`여기는 ${bat(n,'이야','야')}. 지도에는 [[${n}]] 이렇게 그려져 있어. 우리가 찾는 기호는 [[${L[a.step]}]] 이거야.`)}};
 M.stick={t:'지워진 기호 붙이기',npc:'paint',where:'박물관 동쪽의 화가 누나',nv:2,pz:a=>stickPz(a),
  set:a=>[['은행','찻집','시장','약국'],['서점','우체국','은행','약국']][a.v],
  intro:()=>['지도에 물감을 쏟아서 기호 네 개가 지워져 버렸어!','번호가 적힌 자리에 무엇이 있는지 보고, 알맞은 기호를 붙여 줄래? 모르면 직접 가서 보고 와도 돼.'],
  goal:()=>'지도의 1~4번 자리에 무엇이 있는지 확인하고, 화가 누나에게 돌아가 기호를 붙이세요.',
  hint:()=>['지도를 펴면 번호가 적힌 자리가 보여. 아는 곳부터 떠올려 봐.','기억나지 않는 자리는 직접 가서 간판을 읽고, 범례에서 같은 이름을 찾아봐.','1번부터 차례로 가 보자. 번호 가까이에 있는 다른 기호를 길잡이로 삼으면 쉬워.'],spot:()=>null};
 M.design={t:'새 기호 만들기',npc:'jiu',where:'약국 동남쪽의 지우',pz:a=>designPz(a),
  intro:()=>['마을에 새로 생긴 곳이 있는데, 아직 기호가 없어.','지도에 넣을 기호로 어떤 그림이 좋을지 같이 골라 줄래?'],
  goal:()=>'지우와 함께 새 기호 세 개를 정하세요.',hint:()=>['지도는 작으니까 기호도 작게 그려야 해.','누가 봐도 뜻이 떠오르면서, 빨리 그릴 수 있는 그림이 좋아.','너무 자세한 그림과 뜻이 다른 그림을 지우면 하나가 남아!'],spot:()=>null};
 M.final2={t:'기호 쪽지의 비밀',who:'달수',nv:2,
  clues:a=>a.v?[['[[우체국]]보다 남쪽',p=>p[1]>940],['[[약국]]보다 동쪽',p=>p[0]>800],['[[버스 정류장]]보다 서쪽',p=>p[0]<1625]]:[['[[서점]]보다 동쪽',p=>p[0]>800],['[[은행]]보다 북쪽',p=>p[1]<900],['[[박물관]]보다 서쪽',p=>p[0]<1625]],
  goal:a=>'지도 조각이 든 항아리: '+M.final2.clues(a).map(c=>c[0]).join(', '),
  hint:a=>['단서마다 기호의 뜻을 먼저 읽고, 지도에서 그 자리를 짚어 봐.',a.v?'우체국의 아래쪽만 남기고, 약국과 버스 정류장 사이만 남겨 봐. 어디가 남았어?':'은행의 위쪽만 남기고, 서점과 박물관 사이만 남겨 봐. 어디가 남았어?','지도에 동그라미를 쳐 줄게. 그 근처에서 항아리를 찾아봐!'],
  spot:a=>REG[2].HIDE[a.v?4:1]};
}
function talk2(k,a,p){
 if(k=='chief'){if(a&&a.id=='learn2'&&a.step<2)return say([[p,'어서 오렴! 글자가 없는 지도를 보고 놀랐지?'],[p,'건물이나 땅의 모습을 간단한 그림으로 약속해 나타낸 것을 기호라고 한단다.'],[p,'그리고 기호의 뜻을 한곳에 모아 적은 것이 범례야. 찢어진 범례를 함께 채워 볼까?']],()=>{a.step=1;hud();legendPz(a)});
  return say([[p,'지도를 볼 때는 범례부터 읽으렴. 지도마다 기호가 조금씩 다를 수 있거든.']])}
 if(a&&a.id=='learn2'&&a.step==2)return win(a,[[p,'어서 와! [[서점]] 기호를 보고 찾아왔구나.']]);
 say([[p,a&&a.id=='learn2'?'입구에 계신 상인회장님을 먼저 만나고 오렴.':'책에도 지도에도 약속이 있지. 기호는 여러 사람이 함께 쓰는 약속이란다.']])}
/* 범례 채우기: 기호와 뜻 짝짓기 */
function legendPz(a){let pk=null,n=0;modal(`<h2>범례를 채워 보자</h2><p>기호를 고른 다음, 알맞은 뜻을 누르세요.</p><div class="mt2 mt">${shuffle(BASE).map(x=>`<button class="sub" data-s="${x}" aria-label="기호">${sy(x,2.6)}</button>`).join('')}</div><p class="msg"></p><div class="mt2">${shuffle(BASE).map(x=>`<button data-w="${x}">${x}</button>`).join('')}</div>`);
 const q=s=>$('#mc').querySelectorAll(s),ms=t=>$('#mc .msg').textContent=t;
 q('[data-s]').forEach(b=>b.onclick=()=>{Snd.fx('tap');q('[data-s]').forEach(x=>x.classList.remove('on'));b.classList.add('on');pk=b;ms('')});
 q('[data-w]').forEach(b=>b.onclick=()=>{if(!pk)return ms('먼저 위에서 기호를 고르세요.');if(pk.dataset.s==b.dataset.w){b.innerHTML=sy(b.dataset.w,1.6)+b.dataset.w;b.disabled=true;b.className='ok';b.style.opacity=1;pk.style.visibility='hidden';pk=null;Snd.fx('ok');if(++n==6){a.step=2;a.hint=0;S.seen.leg=1;save();setTimeout(()=>{close('#modal');say([[NPC_('chief'),'완벽해! 이제 지도를 펼치면 오른쪽에 범례가 보일 거야.'],[NPC_('chief'),'연습 삼아 [[서점]] 기호가 있는 곳에 다녀오렴. 어디인지는 범례와 지도를 보고 찾는 거야.'],[DAL,'물음표가 붙은 기호는 아직 뜻을 몰라. 탐험하면서 하나씩 알아내자!']],hud)},700)}}
  else{a.wrong++;save();Snd.fx('no');ms(`그림을 다시 보자. ${bat(b.dataset.w,'을','를')} 나타내려면 어떤 모양이 어울릴까?`)}})}
/* 지워진 기호 붙이기 */
function stickPz(a){const set=M.stick.set(a),all=shuffle([...set,...BASE.filter(n=>!set.includes(n))]);a.put=a.put||[null,null,null,null];let sel=a.put.findIndex(x=>!x);if(sel<0)sel=0;
 modal(`<h2>지워진 기호 붙이기</h2><div class="two"><div><canvas></canvas></div><div><p>번호를 고르고 알맞은 기호를 누르세요. 잘 모르겠으면 나가서 직접 보고 오세요.</p><div class="cmds" id="nums"></div><div class="mt2" style="grid-template-columns:repeat(3,1fr)">${all.map(n=>`<button class="sub" data-s="${n}" aria-label="기호">${sy(n,2.3)}</button>`).join('')}</div><p class="msg"></p><div class="row"><button class="red" id="r">확인</button><button class="sub" id="x">가서 보고 오기</button></div></div></div>`,'pz');
 const dr=()=>{drawMap($('#mc canvas'),{compass:true,blank:set,put:a.put});$('#nums').innerHTML=[0,1,2,3].map(i=>`<button class="sub" data-n="${i}" style="min-height:48px;padding:4px 12px;${i==sel?'box-shadow:0 0 0 4px #cf5440':''}">${i+1}번 ${a.put[i]?sy(a.put[i],1.3):''}</button>`).join('');$('#nums').querySelectorAll('button').forEach(b=>b.onclick=()=>{sel=+b.dataset.n;dr()})},ms=t=>$('#mc .msg').textContent=t;dr();
 $('#mc').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{Snd.fx('paper');const n=b.dataset.s,o=a.put.indexOf(n);if(o>=0)a.put[o]=null;a.put[sel]=n;const e=a.put.findIndex(x=>!x);if(e>=0)sel=e;ms('');save();dr()});
 on('#x',()=>{close('#modal');hud()});on('#r',()=>{if(a.put.some(x=>!x))return ms('네 자리를 모두 채워 주세요.');const bad=set.map((n,i)=>a.put[i]==n?0:i+1).filter(Boolean);if(!bad.length){close('#modal');return win(a,[[NPC_('paint'),'우와, 지도가 원래대로 돌아왔어! 이제 누구나 읽을 수 있겠다.']])}a.wrong++;bad.forEach(i=>a.put[i-1]=null);sel=bad[0]-1;save();Snd.fx('no');dr();ms(`${bad.join('번, ')}번 자리는 달라요. 직접 가서 간판을 보고 올까요?`)})}
/* 새 기호 만들기 */
const S2={
 우물:[rc(-13,0,26,15,'#9aa3a8',2,`stroke="${IK}" stroke-width="3"`)+ln('M-12 0V-14M12 0V-14M-17 -13L0 -20L17 -13',IK,3)+ln('M0 -14V-4','#2f72b0',3),rc(-22,-22,44,44,'#bfe0ea')+rc(-22,6,44,16,'#8dbb5a')+`<g transform="translate(-4 4) scale(.6)">${rc(-13,0,26,15,'#9aa3a8')+ln('M-12 0V-14M12 0V-14M-17 -13L0 -20L17 -13M-12 4H12M-12 9H12M-5 0V15M5 0V15',IK,2)}</g>`+`<g transform="translate(13 16) scale(.22)">${person({hair:2,cl:2})}</g><g transform="translate(-16 18) scale(.2)">${tree(0)}</g>`+el(14,-14,5,5,'#f6c945')+ln('M-18 -15q4 -4 8 0M-6 -17q4 -4 8 0','#fff',2),SYM.은행],
 쉼터:[ln('M-17 1H17M-17 -8H17M-12 1V13M12 1V13','#8a5b2a',4.500),rc(-22,-22,44,44,'#d7ead0')+`<g transform="translate(-13 14) scale(.3)">${tree(0)}</g><g transform="translate(14 14) scale(.3)">${tree(1)}</g><g transform="translate(0 16) scale(.24)">${person({hair:1,cl:3})}</g>`+ln('M-9 10H9M-9 14H9M-7 14V19M7 14V19','#8a5b2a',1.5)+el(-4,-16,2,2,'#e9604f')+el(5,-13,2,2,'#f2c230')+el(16,-17,3,3,'#f6c945'),SYM.우체국],
 '자전거 빌리는 곳':[ln('M-11 6a7.500 7.500 0 1 0 .1 0M11 6a7.500 7.500 0 1 0 .1 0M-11 12L-4 -4H6L11 12M-4 -4L1 12L6 -4M-7 -8H-1M6 -4L4 -11H10',IK,2.600),rc(-22,-22,44,44,'#e7e0cf')+[-12,2,14].map((x,i)=>`<g transform="translate(${x} ${i*5-3}) scale(.45)">${ln('M-11 6a7.500 7.500 0 1 0 .1 0M11 6a7.500 7.500 0 1 0 .1 0M-11 12L-4 -4H6L11 12M-4 -4L1 12L6 -4',['#e9604f','#2f72b0','#3aa17a'][i],3)}</g>`).join('')+`<g transform="translate(-13 20) scale(.22)">${person({hair:0,cl:1})}</g>`+rc(-18,-20,36,8,'#3aa17a')+ln('M-14 -16H14','#fff',1.500),SYM.찻집]};
function designPz(a){const ks=Object.keys(S2);let i=a.step;const sh=()=>{const k=ks[i],o=shuffle([0,1,2]);modal(`<h2>${bat(k,'을','를')} 나타낼 기호는? (${i+1}/3)</h2><p>작은 지도 위에서도 잘 보이고, 누구나 뜻을 떠올릴 수 있는 그림을 고르세요.</p><div class="big mt">${o.map(x=>`<button data-o="${x}" aria-label="그림 ${x+1}"><svg viewBox="-24 -24 48 48">${S2[k][x]}</svg></button>`).join('')}</div><p class="msg"></p><div class="row c"><span>지도 위 크기로 보면</span>${o.map(x=>`<svg viewBox="-24 -24 48 48" width="26" height="26">${S2[k][x]}</svg>`).join('')}</div>`);
  $('#mc').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const x=+b.dataset.o;if(x){a.wrong++;save();Snd.fx('no');$('#mc .msg').textContent=x==1?'멋진 그림이지만 너무 자세해요. 작게 그리면 무엇인지 알아보기 어려워요.':`이 그림을 보고 ${bat(k,'을','를')} 떠올릴 수 있을까요? 이미 다른 뜻으로 쓰는 기호이기도 해요.`;return}
   Snd.fx('ok');a.step=++i;save();if(i<3)return sh();close('#modal');win(a,[[NPC_('jiu'),'정했다! 간단하고, 뜻이 바로 떠오르고, 다른 기호와 헷갈리지 않는 그림이야.'],[DAL,'기호는 지도를 보는 사람들이 함께 쓰는 약속이라서 그래!']])})};sh()}
function ending2(){S.frag2=true;S.act=null;save();Snd.fx('win');modal(`<h2>두 번째 지도 조각, 범례를 찾았다!</h2><div class="mt2 mt">${Object.keys(SYM).map(n=>`<div style="text-align:center;font-size:15px;line-height:1.7">${sy(n,2.800)}<br>${n}</div>`).join('')}</div><p class="mt">범례를 보면 기호의 뜻을 모두 알 수 있어요. 지도마다 기호가 조금씩 다를 수 있으니, 지도를 볼 때는 범례부터 읽어요.</p><p class="mt"><b style="color:var(--teal)">새 도구: 기호 수첩.</b> 이제 시장 거리의 보물상자 3개를 열 수 있어요.</p><div class="row c"><button id="k" class="mt">탐험 계속하기</button></div>`);
 on('#k',()=>{close('#modal');say([[DAL,'보물상자는 범례 없이 기호만 보고 푸는 문제야. 자신 있지?'],[DAL,'북쪽 끝에 있는 호수 공원의 문도 열렸어. 언제든 떠나도 좋아!']],hud)})}
/* 보물상자: 범례 없이 읽기 */
const CQ2=[['이 마을 지도에서 논을 나타내는 기호는 무엇일까요?',['논','밭','과수원','박물관'],'논',1],['[[찻집]]에서 동쪽으로 가면 처음 만나는 기호의 뜻은 무엇일까요?',['우체국','서점','은행','시장'],'우체국',0],['[[서점]]에서 남쪽으로 내려가면 두 번째로 만나는 기호의 뜻은 무엇일까요?',['약국','우체국','논','버스 정류장'],'약국',0]],CR2=['갓','꽃 화관','보자기 가방'];
function chest2(i){if(!S.frag2)return say([[DAL,'기호 자물쇠가 걸려 있어. 이곳의 지도 조각을 찾은 다음에 다시 오자.']]);const[q,o,an,im]=CQ2[i-3];
 modal(`<h2>기호 자물쇠</h2><p>범례 없이 지도만 보고 답하세요. <b>${rich(q)}</b></p><div class="two mt"><canvas></canvas><div><div class="mt2" style="grid-template-columns:repeat(2,1fr)">${shuffle(o).map(n=>`<button class="sub" data-a="${n}">${im?sy(n,2.600):n}</button>`).join('')}</div><p class="msg"></p><div class="row c"><button class="sub" id="x">나가기</button></div></div></div>`,'pz');drawMap($('#mc canvas'),{compass:true});on('#x',()=>close('#modal'));
 $('#mc').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a!=an){Snd.fx('no');$('#mc .msg').textContent=im?`이 기호는 ${bat(b.dataset.a,'이에요','예요')}. 어디에서 조사했는지 떠올려 봐요.`:'지도에서 출발하는 기호를 손가락으로 짚고, 방향을 따라가 봐요.';return}S.chest.push(i);Snd.fx('win');hud();modal(`<div style="text-align:center"><h2>찰칵! 보물상자가 열렸다</h2><p>정답은 <b>${an}</b> ${sy(an)}</p><p class="mt j" style="font-size:24px;color:var(--teal)">새 꾸미기: ${CR2[i-3]}</p><div class="row c"><button class="mt" id="w">바로 꾸미기</button><button class="sub mt" id="k">계속 탐험</button></div></div>`);on('#k',()=>close('#modal'));on('#w',()=>maker(false))})}
