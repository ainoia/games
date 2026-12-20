const $=s=>document.querySelector(s),KEY='dongne-explorer-v1';
const FRESH=()=>({name:'',look:{hair:0,hc:0,cl:0,hat:1,bag:0},x:1400,y:1170,stars:{},act:null,frag:false,chest:[],here:null,music:false,sfx:false,seen:{},region:1,dal:{fur:0,sc:0,hat:0,ac:0},frag2:false,frag3:false,frag4:false,sym:[]});
let S=FRESH();

const save=()=>netSave();
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rich=t=>esc(t).replace(/\[\[(.+?)\]\]/g,(m,n)=>sy(n));   // [[은행]] 은 기호 그림으로 바뀝니다.
const bat=(w,a,b)=>w+((w.charCodeAt(w.length-1)-44032)%28?a:b);          // 받침에 따라 은/는, 이/가
const starSvg=f=>`<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.400 4.800 1.700 7.200-6.300-4-6.300 4 1.700-7.200L2 9.600 9 9z" fill="${f?'#f2b51e':'#e4d8ba'}" stroke="#b98a2a"/></svg>`;
const stars=n=>`<span class="st" aria-label="별 ${n}개">${[1,2,3].map(i=>starSvg(i<=n)).join('')}</span>`;
const total=()=>Object.values(S.stars).reduce((a,b)=>a+b,0);
// 기준에서 본 방향을 4방위 말로
const rel=(a,p)=>{const dx=p[0]-a[0],dy=p[1]-a[1],o=[];if(Math.abs(dy)>.35*Math.abs(dx))o.push(dy<0?'북쪽':'남쪽');if(Math.abs(dx)>.35*Math.abs(dy))o.push(dx>0?'동쪽':'서쪽');return o.join('이면서 ')};
let toastT;const toast=t=>{const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',2600)};

/* ---------- 대화와 창 ---------- */
let busy=0,dq=[],dcb=null;const open=(s,d='flex')=>{$(s).style.display=d},close=s=>{$(s).style.display='none'};
const isOpen=s=>$(s).style.display!='none'&&$(s).style.display!='';
const paused=()=>isOpen('#dlg')||isOpen('#modal')||isOpen('#map')||isOpen('#title');
const DAL={n:'달수',look:'otter'};
function say(list,cb){dq=list.slice();dcb=cb;stopJoy();nextLine()}
function nextLine(){if(!dq.length){close('#dlg');const f=dcb;dcb=null;f&&f();return}
  const[w,t,ch]=dq.shift();$('#dlg img').src=face(w==='me'?S.look:w.look);$('#dlg h3').textContent=w==='me'?S.name:w.n;$('#dlg p').innerHTML=rich(t.replaceAll('{이름}',S.name));
  const b=$('#dlg div');b.innerHTML='';$('#dlg').dataset.ch=ch?1:'';(ch||[['다음']]).forEach((c,i)=>{const x=document.createElement('button');x.textContent=c[0];if(i)x.className='sub';x.onclick=e=>{e.stopPropagation();Snd.fx('tap');if(c[1]){dq=[];close('#dlg');dcb=null;c[1]()}else nextLine()};b.append(x)});open('#dlg','block')}
$('#dlg').onclick=()=>{if(!$('#dlg').dataset.ch){Snd.fx('tap');nextLine()}};
function modal(html,cls=''){stopJoy();$('#mc').className='card '+cls;$('#mc').innerHTML=html;open('#modal');$('#mc').scrollTop=0}
const on=(s,f)=>{const e=$('#mc '+s);if(e)e.onclick=()=>{Snd.fx('tap');f()}};
function openMap(extra){stopJoy();Snd.fx('paper');open('#map');$('#mapq').innerHTML=rich(goalText());$('#leg').style.display=RG.id==2?'block':'none';if(RG.id==2)$('#leg').innerHTML=legend();$('#rt').style.display=RG.id==3?'block':'none';rul=[];mapX=extra||{};mapDraw()}
let mapX={};const mapDraw=()=>drawMap($('#map canvas'),{here:(S.here||{})[RG.id],compass:S.frag,blank:S.act&&S.act.id=='stick'?M.stick.set(S.act):null,ruler:rul,...mapX});
const known=n=>S.frag2||BASE.includes(n)&&!!S.seen.leg||S.sym.includes(n),BASE=['시장','우체국','은행','서점','찻집','약국'];
const legend=()=>`<h3>범례</h3>`+Object.keys(SYM).map(n=>`<p>${sy(n,1.8)} ${known(n)?n:'<b>?</b>'}</p>`).join('')+(S.frag2?'':'<small>물음표는 아직 뜻을 모르는 기호예요.</small>');
$('#mapx').onclick=()=>{Snd.fx('paper');close('#map');const f=mapCb;mapCb=null;f&&f()};let mapCb=null;

/* ---------- 미션 ---------- */
const doorOf=id=>bld(id).door,HOUSES=['h1','h2','h3'],ORD=['','첫 번째','두 번째','세 번째'];
const M={
 learn:{t:'배우기: 방위 읽기',who:'달수',goal:a=>['안내판 앞에 서서 안내판을 살펴보세요.','지도에 방위를 채워 보세요.','광장의 북쪽에 있는 건물로 가서 사서 선생님을 만나세요.'][a.step],
  hint:a=>[['안내판은 파란 점과 빨간 길이 그려진 나무판이야.','광장 왼쪽 아래 가까이에 서 있어.','그쪽으로 조금만 걸어가면 "안내판 보기" 버튼이 나와.'],['방위표가 없는 지도에서 어느 쪽이 북쪽인지 생각해 봐.','위쪽이 북쪽이야. 북쪽의 반대는 남쪽이지.','북쪽을 보고 서면 오른쪽이 동쪽, 왼쪽이 서쪽이야.'],['지도를 펴고 광장을 먼저 찾아봐.','방위표가 없을 때는 위쪽이 북쪽이야. 광장에서 위로 올라가 봐.','지도에 동그라미를 쳐 줄게. 길을 따라 화면 위쪽으로 쭉 걸어가자.']][a.step],
  spot:a=>a.step==2?[1400,400]:null},
 letter:{t:'편지 배달',verb:'두드리기',npc:'post',where:'우체국 앞 집배원 아저씨',nv:2,
  intro:a=>[`큰일이네! 편지에 주소 대신 설명만 적혀 있어.`,`"우체국에서 동쪽으로 ${ORD[a.v+2]} 집"이라는구나. 네가 전해 주겠니?`],
  goal:a=>`우체국에서 동쪽으로 ${ORD[a.v+2]} 집의 문을 두드리세요.`,
  hint:a=>['어디서 출발하는지부터 찾아봐. 출발하는 곳은 우체국이야.','지도에서 동쪽은 오른쪽이야. 우체국은 세지 말고, 그 옆집부터 하나씩 세어 봐.','지도에 동그라미를 쳐 줄게. 우체국 바로 옆집이 첫 번째야!'],
  spot:a=>doorOf(HOUSES[a.v+1]),
  door:(a,id)=>{if(id==HOUSES[a.v+1])return win(a,[[{n:'집주인',look:{hair:1,hc:2,cl:4,nobag:1}},'어머, 기다리던 편지야! 설명만 보고 찾아오다니 대단하구나.']]);
   const i=HOUSES.indexOf(id);wrong(a,id=='post'?'여기는 우체국이야. 여기서 출발해서 동쪽에 있는 집을 세어 보자.':i>=0?`여기는 우체국에서 동쪽으로 ${ORD[i+1]} 집이야. 지도에서 다시 세어 볼까?`:`여기는 우체국의 ${rel(PLACE.우체국,[bld(id).x,bld(id).y-40])}이야. 지도에서 우체국의 동쪽을 다시 찾아볼까?`)}},
 cat:{t:'고양이를 찾아라',verb:'찾아보기',npc:'kid',where:'학교 앞 민서',nv:2,
  intro:()=>['우리 고양이 치즈가 없어졌어!','누가 봤는데, 학교의 북쪽에 있는 건물로 갔대. 같이 찾아 줄래?'],
  chain:a=>a.v?['fire','lib','hosp']:['fire','hA','hB'],
  clue:a=>a.v?['학교의 북쪽에 있는 건물','소방서의 동쪽에 있는 건물','광장에서 동쪽으로 가서 냇물을 건너면 있는 큰 건물']:['학교의 북쪽에 있는 건물','소방서의 서쪽에 있는 집','그 집에서 남쪽으로 첫 번째 집'],
  ref:a=>a.v?['학교','소방서','광장']:['학교','소방서',null],
  goal:a=>`치즈를 찾으세요: ${M.cat.clue(a)[a.step]}`,
  hint:a=>{const r=M.cat.ref(a)[a.step],d=[['위쪽','아래쪽'],a.v?['오른쪽','왼쪽']:['왼쪽','오른쪽'],a.v?['오른쪽','왼쪽']:['아래쪽','위쪽']][a.step],w=['북쪽',a.v?'동쪽':'서쪽',a.v?'동쪽':'남쪽'][a.step];return[`지도를 펴고 ${r?r:'방금 찾아간 집'}부터 짚어 봐. 거기가 기준이야.`,`지도에서 ${bat(w,'은','는')} ${d[0]}이야. 손가락으로 ${d[0]}으로 따라가 봐.`,'지도에 동그라미를 쳐 줄게. 그 건물의 문 앞으로 가 보자.']},
  spot:a=>doorOf(M.cat.chain(a)[a.step]),
  door:(a,id)=>{const c=M.cat.chain(a);if(id==c[a.step]){
     if(a.step==2){Snd.fx('cat');catT=performance.now()+9000;catP=[bld(id).door[0]+60,bld(id).door[1]+14];return win(a,[[{n:'치즈',look:{hair:0,hcol:'#e8983e',ccol:'#f0a94e',hat:6,nobag:1}},'야옹! (치즈가 문 뒤에서 나왔어요)'],[{n:'민서',look:NPC.kid.look},'치즈야! 정말 고마워, {이름}!']])}
     a.step++;a.hint=0;save();Snd.fx('ok');const who=a.step==1?{n:'소방관 아저씨',look:{hair:0,hc:1,ccol:'#e0722e',hat:4,nobag:1}}:a.v?NPC_('lib'):{n:'집주인',look:{hair:3,hc:3,cl:3,nobag:1}};
     return say([[who,`노란 고양이? 조금 전에 봤단다.`],[who,a.step==2&&!a.v?'우리 집에서 남쪽으로 첫 번째 집에 가더구나.':`${M.cat.clue(a)[a.step]}(으)로 가더구나.`.replace('집(으)로','집으로').replace('건물(으)로','건물로')]],hud)}
   const r=M.cat.ref(a)[a.step],base=r?PLACE[r]:[bld('hA').x,bld('hA').y-40],nm=r||'아까 그 집';if(r&&bld(id).name==r||!r&&id=='hA')return wrong(a,`여기는 ${bat(nm,'이야','야')}. 여기를 기준으로 방향을 찾아보자.`);
   wrong(a,`여기는 ${nm}의 ${rel(base,[bld(id).x,bld(id).y-40])}이야. 단서를 다시 읽고 지도를 펴 볼까?`)}},
 dig:{t:'꽃밭의 씨앗 상자',npc:'garden',where:'꽃밭 옆 정원사 아주머니',nv:3,
  path:a=>[{s:[0,3],m:[['북',2],['동',3],['남',1]],e:[3,2]},{s:[4,0],m:[['남',2],['서',3],['북',1]],e:[1,1]},{s:[1,0],m:[['동',3],['남',3],['서',2]],e:[2,3]}][a.v],
  txt:a=>M.dig.path(a).m.map(m=>`${m[0]}쪽으로 ${m[1]}칸`).join(', '),
  intro:a=>['꽃밭에 씨앗 상자를 묻어 두었는데 어느 칸인지 모르겠네.',`쪽지에는 "출발 깃발 칸에서 ${M.dig.txt(a)}"이라고 적혀 있어. 그 칸을 파 주겠니?`],
  goal:a=>`꽃밭의 출발 깃발에서 ${M.dig.txt(a)} 간 곳을 파세요.`,
  hint:a=>['먼저 깃발이 꽂힌 칸에 올라서 봐. 깃발 칸은 세지 않아.','이 마을은 화면 위쪽이 북쪽이야. 북쪽은 위, 남쪽은 아래, 동쪽은 오른쪽, 서쪽은 왼쪽!',`함께 세어 보자. 깃발에서 ${M.dig.txt(a)}. 도착할 칸에 빨간 테두리를 쳐 줄게.`],spot:()=>null},
 guide:{t:'할아버지 길 안내',pz:a=>guidePz(a),npc:'grandpa',where:'놀이터 앞 할아버지',nv:2,
  intro:a=>[`얘야, 여기서 ${a.v?'소방서':'병원'}까지 가는 길을 알려 주겠니?`,'나는 다리가 아파서 징검다리는 못 건넌단다. 튼튼한 다리로 가야 해.'],
  goal:a=>`할아버지에게 ${a.v?'소방서':'병원'}까지 가는 길을 방위로 알려 주세요. (놀이터 앞)`,
  hint:a=>a.v?['할아버지가 선 곳과 소방서를 지도에서 먼저 찾아봐.','소방서는 할아버지보다 북쪽이고, 조금 서쪽이야.','북쪽으로 갈림길을 두 번 지나면 도서관 앞이야. 거기서 소방서는 어느 쪽일까?']:['할아버지가 선 곳과 병원을 지도에서 먼저 찾아봐. 냇물을 건너는 곳은 두 군데야.','남쪽에 있는 갈색 다리가 튼튼한 다리야. 먼저 동쪽으로 가서 다리를 건너자.','동쪽으로 다리를 건넌 다음 북쪽으로 올라가면 병원이 가까워. 마지막은 어느 쪽일까?'],spot:()=>null},
 final:{t:'지도 조각을 찾아라',who:'달수',nv:2,
  clues:a=>a.v?[['냇물보다 서쪽',p=>p[0]<sx(p[1])],['학교보다 북쪽',p=>p[1]<940],['소방서보다 서쪽',p=>p[0]<930]]:[['냇물보다 동쪽',p=>p[0]>sx(p[1])],['병원보다 북쪽',p=>p[1]<940],['사과밭보다 서쪽',p=>p[0]<2540]],
  goal:a=>`지도 조각이 숨은 그루터기: ${M.final.clues(a).map(c=>c[0]).join(', ')}`,
  hint:a=>['단서는 세 가지야. 하나씩 지도에서 짚으며 아닌 곳을 지워 가자.',a.v?'냇물의 왼쪽만 남기고, 거기서 학교보다 위쪽만 남겨 봐. 어디가 남았어?':'냇물의 오른쪽만 남기고, 거기서 병원보다 위쪽만 남겨 봐. 어디가 남았어?','지도에 동그라미를 쳐 줄게. 그 근처에서 나무 그루터기를 찾아봐!'],
  spot:a=>STUMPS[a.v?1:0]}
};
addMarket(M);addLake(M);addHill(M);addHunt(M);addNet(M);
const NPC_=k=>({n:NPC[k].n,look:NPC[k].look});
let catT=0,catP=null,holes=[];
function goalText(){const a=S.act,FREE=RG.free;if(a)return M[a.id].goal(a);if(!S.stars[RG.learn]&&S.stars.hunt)return '보물을 찾았어요! 완성 지도와 인증서는 수첩에 있어요.';if(!S.stars[RG.learn])return '탐험을 준비하고 있어요.';const left=FREE.filter(k=>!S.stars[k]);
  if(left.length)return '도움이 필요한 주민을 찾아가세요: '+left.map(k=>M[k].where).join(', ');
  const cn=chestN();if(allFrag()&&!S.stars.hunt&&!left.length)return '힌트 버튼을 눌러 달수와 마지막 보물찾기를 시작하세요.';return S[RG.frag]?(cn<3?`열 수 있는 보물상자가 ${3-cn}개 남았어요.${['',' 동쪽 끝에서 시장 거리로 갈 수 있어요.',' 북쪽 끝에서 호수 공원으로 갈 수 있어요.',' 서쪽 끝에서 바위산으로 갈 수 있어요.',''][RG.id]}`:['','시작 마을을 모두 탐험했어요! 동쪽 끝에서 시장 거리로 가 보세요.','시장 거리를 모두 탐험했어요! 북쪽 끝에서 호수 공원으로 가 보세요.','호수 공원을 모두 탐험했어요! 서쪽 끝에서 바위산으로 가 보세요.','바위산을 모두 탐험했어요! 지도가 완성되었어요.'][RG.id]):'힌트 버튼을 눌러 달수와 이야기하세요.'}
const chestN=()=>S.chest.filter(i=>i>=RG.c0&&i<RG.c0+3).length;
function hud(){$('#goal').innerHTML=rich(goalText());$('#rn').textContent=RG.name;$('#bTape').style.display=RG.id==3||S.frag3?'inline-flex':'none';$('#bBike').style.display=S.frag3?'inline-flex':'none';$('#bZoom').style.display=S.frag4?'inline-flex':'none';$('#sc').innerHTML=`<span class="st">${starSvg(1)}</span> ${total()}`;save()}
function begin(id){S.act={id,v:Math.floor(Math.random()*(M[id].nv||1)),step:0,wrong:0,hint:0};holes=[];hud()}
function wrong(a,t){a.wrong++;Snd.fx('no');save();say([[DAL,t]],hud)}
const score=a=>Math.max(1,3-(a.wrong>0)-(a.wrong>2||!!a.h3));
function win(a,lines){tape=null;const n=score(a),id=a.id,first=!S.stars[id],was=S.stars[id]||0,t0=total();say(lines,()=>{S.stars[id]=Math.max(was,n);S.act=null;Snd.fx('win');hud();
  const un=Object.entries(LOCK).filter(([,v])=>v[0]=='s'&&t0<v[1]&&total()>=v[1]).map(([,v])=>v[2]);
  modal(`<div style="text-align:center"><h2>미션 성공!</h2><p class="j" style="font-size:22px">${M[id].t}</p><p style="font-size:52px;line-height:1.5">${stars(n)}</p><p>${n==3?'지도를 정확하게 읽었어요!':'수첩에서 다시 도전하면 별을 더 모을 수 있어요.'}</p>${un.length?`<p class="mt" style="color:var(--teal)">새 꾸미기를 얻었어요: ${un.join(', ')}</p>`:''}<button class="mt" id="k">계속하기</button></div>`);
  on('#k',()=>{close('#modal');if(id=='hunt')treasureEnd();else if(id==RG.learn&&first)afterLearn();else if(id==RG.final&&first)ending();else if(!S.stars[RG.final]&&RG.free.every(k=>S.stars[k]))startFinal()})})}
function afterLearn(){if(RG.id==4)return say([[DAL,'등고선을 읽으니 어디가 높고 낮은지 다 보이네!'],[DAL,'바위산에도 도움이 필요한 사람이 네 명 있어. 서쪽 절벽은 오를 수 없으니 조심해!']],hud);if(RG.id==3)return say([[NPC_('keeper'),'자와 축척만 있으면 걷지 않고도 거리를 알 수 있지!'],[DAL,'호수 공원에도 도움이 필요한 사람이 네 명 있어. 수첩을 펴 보자!'],[DAL,'줄자는 어디서든 쓸 수 있어. "줄자" 버튼을 누른 곳부터 거리를 재 준대.']],hud);if(RG.id==2)return say([[NPC_('book'),'기호와 범례를 알면 글자가 없는 지도도 읽을 수 있단다.'],[DAL,'시장 거리에도 도움이 필요한 사람이 네 명 있어. 수첩을 보고 골라 찾아가자!']],hud);say([[NPC_('lib'),'마을 사람들이 네 도움을 기다리고 있단다. 누구부터 도울지는 네가 골라 보렴.'],[DAL,'수첩을 열면 주민들이 어디에 있는지 적혀 있어. 머리 위에 느낌표가 있는 사람을 찾아봐!']],hud)}
function startFinal(){if(RG.id==4)return say([[DAL,'드디어 마지막 조각이야! 이번 쪽지에는 높이와 방위가 함께 적혀 있어.'],[DAL,'지도 조각은 산의 돌탑 중 하나에 숨어 있대. 등고선을 읽고 찾아가자!']],()=>begin('final4'));if(RG.id==3)return say([[DAL,'이번 쪽지에는 방향과 지도 위의 길이가 적혀 있어.'],[DAL,'지도 조각은 공원의 바위 밑에 있대. 지도로 짚어 보고, 줄자로 재면서 찾아가자!']],()=>begin('final3'));if(RG.id==2)return say([[DAL,'네 사람을 모두 도왔더니 쪽지를 하나 주셨어.'],[DAL,'그런데 쪽지가 기호로만 적혀 있네? 기호와 방위를 함께 읽어야 해!'],[DAL,'지도 조각은 마을의 항아리 중 하나에 들어 있대. 찾으러 가자!']],()=>begin('final2'));say([[DAL,'{이름}, 대단해! 네 사람을 모두 도왔어.'],[DAL,'주민들이 고맙다며 단서를 하나씩 줬어. 지도 조각은 마을의 나무 그루터기 중 한 곳에 숨어 있대!'],[DAL,'단서 세 개에 모두 맞는 그루터기를 찾아야 해. 지도를 펴고 좁혀 가자!']],()=>begin('final'))}
function ending(){if(RG.id==4)return ending4();if(RG.id==3)return ending3();if(RG.id==2)return ending2();S.frag=true;S.act=null;save();Snd.fx('win');
  modal(`<h2>첫 번째 지도 조각, 방위표를 찾았다!</h2><canvas id="ec" style="width:100%;border-radius:6px;display:block"></canvas><p class="mt">방위표가 있으면 지도를 돌려 놓아도 어느 쪽이 북쪽인지 바로 알 수 있어요.</p><p class="mt"><b style="color:var(--teal)">새 도구: 나침반.</b> 이제 마을에 숨은 보물상자 3개를 열 수 있어요.</p><div class="row c"><button id="k" class="mt">탐험 계속하기</button></div>`);
  drawMap($('#ec'),{compass:true});on('#k',()=>{close('#modal');say([[DAL,'나침반을 쓰면 북쪽과 동쪽의 가운데인 "북동쪽"처럼 여덟 방향을 읽을 수 있어.'],[DAL,'동쪽 끝에 있는 시장 거리로 가는 문도 열렸어. 보물상자를 먼저 찾아도 좋고, 바로 떠나도 좋아!']],hud)})}

function talk(k){const id=GIVE[k],a=S.act,p=NPC_(k);if(k=='chief'||k=='book')return talk2(k,a,p);if(k=='keeper')return talk3(a,p);if(k=='mguide'||k=='spring')return talk4(k,a,p);
  if(k=='lib'){if(a&&a.id=='learn'){if(a.step==2)return win(a,[[p,'어서 오렴! 여기가 광장의 북쪽, 도서관이란다.'],[p,'화면에서 위로 걸어왔지? 이 마을은 화면의 위쪽이 늘 북쪽이야.']]);return say([[p,'먼저 광장의 안내판을 보고 오렴.']])}return say([[p,S.frag?'방위표를 찾았다니 훌륭하구나! 보물상자는 마을 구석구석에 숨어 있단다.':'길을 잃으면 가까운 안내판을 찾아보렴. 네가 있는 곳이 지도에 표시된단다.']])}
  if(!S.stars[RG.learn])return say([[p,'안녕? 지도 읽는 법을 배우면 나를 도와주렴.']]);
  if(a&&a.id==id)return M[id].pz?M[id].pz(a):say([[p,M[id].goal(a)]]);
  if(a)return say([[p,`지금은 다른 일을 하는 중이구나. "${M[a.id].t}"부터 마치고 오렴.`]]);
  if(S.stars[id])return say([[p,'지난번에는 정말 고마웠어. 다시 도전해 볼래?',[['다시 도전',()=>offer(id,p)],['다음에']]]]);offer(id,p)}
function offer(id,p){begin(id);const a=S.act,L=M[id].intro(a);S.act=null;say([[p,L[0]],[p,L[1],[['좋아요!',()=>{S.act=a;hud();if(M[id].pz)M[id].pz(a)}],['다음에 할게요']]]],hud)}
function retry(id){close('#modal');if(id=='hunt')return offerHunt();if(id==RG.final)return begin(id);if(S.act)return toast('지금 하는 미션을 먼저 마쳐 주세요.');const k=M[id].npc;say([[DAL,`${M[id].where}를 다시 찾아가 보자!`]])}

/* 방위 채우기 퍼즐 */
function learnPz(a){const pos={북:[0,-92],남:[0,92],동:[92,0],서:[-92,0]};let pick=null,done=0;const w=['동','서','남','북'].sort(()=>Math.random()-.5);
  modal(`<h2>지도의 방위를 채워 보자</h2><p>방위표가 없는 지도는 <b>위쪽이 북쪽</b>이에요. 글자를 고른 다음, 알맞은 빈칸을 누르세요.</p><div class="slots"><span>광장</span>${Object.entries(pos).map(([k,p])=>`<button data-k="${k}" aria-label="빈칸" style="transform:translate(${p[0]}px,${p[1]}px)"></button>`).join('')}</div><p class="msg"></p><div class="row c">${w.map(k=>`<button class="chip sub" data-c="${k}">${k}</button>`).join('')}</div>`);
  const ms=t=>$('#mc .msg').textContent=t;$('#mc').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{Snd.fx('tap');$('#mc').querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');pick=b});
  $('#mc').querySelectorAll('.slots button').forEach(b=>b.onclick=()=>{if(b.classList.contains('ok'))return;if(!pick)return ms('먼저 아래에서 글자를 고르세요.');
    if(pick.dataset.c==b.dataset.k){b.textContent=b.dataset.k;b.classList.add('ok');pick.remove();pick=null;Snd.fx('ok');ms('');if(++done==4){a.step=2;a.hint=0;save();setTimeout(()=>{close('#modal');say([[DAL,'딱 맞았어! 북쪽을 보고 서면 오른쪽이 동쪽, 왼쪽이 서쪽이야.'],[DAL,'이제 실력을 보여 줘. 광장의 북쪽에 있는 건물에 사서 선생님이 계셔. 만나러 가자!'],[DAL,'아래 "지도" 버튼을 누르면 언제든 지도를 펼칠 수 있어. 안내판을 본 곳만 "현재 위치"로 표시돼.']],hud)},700)}}
    else{a.wrong++;save();Snd.fx('no');b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');ms(`여기는 지도의 ${{북:'위',남:'아래',동:'오른',서:'왼'}[b.dataset.k]}쪽이야. 위쪽이 북쪽이라는 걸 떠올려 봐.`)}})}

/* 할아버지 길 안내 퍼즐 */
const ND={a:[500,500],f:[930,500],b:[1400,500],c:[500,1050],p:[1400,1050],h:[2130,1050],e:[2300,1050],g:[500,1600],q:[1400,1600],r:[2300,1600],n:[2300,500]};
const ED=[['a','f'],['f','b'],['c','p'],['p','h'],['h','e'],['g','q'],['q','r']],EV=[['a','c'],['c','g'],['b','p'],['p','q'],['n','e'],['e','r']];
function go(n,d){for(const[x,y]of d=='동'||d=='서'?ED:EV){if((d=='동'||d=='남')&&x==n)return y;if((d=='서'||d=='북')&&y==n)return x}return null}
function guidePz(a){const goal=a.v?'f':'h',gn=a.v?'소방서':'병원';let cm=[],run=false;
  modal(`<h2>할아버지 길 안내</h2><div class="two"><div><canvas></canvas></div><div><p><b>${gn}</b>까지 가는 길을 차례로 골라 주세요. 할아버지는 <b>다음 갈림길까지</b> 걷고, 징검다리는 건너지 못해요.</p><div class="cmds"></div><div class="dpad"><i></i><button data-d="북">북쪽</button><i></i><button data-d="서">서쪽</button><i></i><button data-d="동">동쪽</button><i></i><button data-d="남">남쪽</button><i></i></div><p class="msg"></p><div class="row"><button class="sub" id="u">지우기</button><button class="red" id="r">출발!</button><button class="sub" id="h">힌트</button><button class="sub" id="x">나가기</button></div></div></div>`,'pz');
  const c=$('#mc canvas'),dr=p=>drawMap(c,{compass:S.frag,dot:p,goal:ND[goal]}),ms=t=>$('#mc .msg').textContent=t,sh=()=>$('#mc .cmds').innerHTML=cm.length?cm.map(d=>`<span>${d}쪽</span>`).join(''):'아직 고른 방향이 없어요.';dr(ND.q);sh();
  $('#mc').querySelectorAll('.dpad button').forEach(b=>b.onclick=()=>{if(run)return;if(cm.length>=6)return ms('여섯 번까지만 고를 수 있어요.');Snd.fx('tap');cm.push(b.dataset.d);ms('');sh()});
  on('#h',()=>{if(run)return;const n=Math.min(a.hint,2);ms(`힌트 ${n+1}/3: ${M.guide.hint(a)[n]}`);a.hint=Math.min(a.hint+1,3);if(n==2)a.h3=true;save()});on('#u',()=>{if(!run){cm.pop();sh()}});on('#x',()=>{if(!run){close('#modal');hud()}});
  on('#r',()=>{if(run)return;if(!cm.length)return ms('방향을 먼저 골라 주세요.');run=true;let n='q',i=0;
    const fail=t=>{run=false;a.wrong++;save();Snd.fx('no');ms(t);cm=[];sh();setTimeout(()=>{if(!run&&c.isConnected)dr(ND.q)},900)};
    const step=()=>{if(!c.isConnected)return;if(n==goal){run=false;close('#modal');return win(a,[[NPC_('grandpa'),`덕분에 ${gn}에 잘 도착했단다. 방위로 길을 알려 주니 참 알기 쉽구나!`]])}
      if(i>=cm.length)return fail(`${bat(gn,'은','는')} 아직 ${rel(ND[n],ND[goal])}에 있어요. 처음부터 다시 골라 봐요.`);
      const d=cm[i++],m=go(n,d);if(!m)return fail(`${i}번째에서 멈췄어요. 그곳에는 ${d}쪽으로 가는 길이 없어요.`);if((n=='p'&&m=='h')||(n=='h'&&m=='p'))return fail('여기는 징검다리예요! 할아버지는 건너지 못해요. 튼튼한 다리를 찾아봐요.');
      const A=ND[n],Z=ND[m],t0=performance.now();n=m;const an=t=>{if(!c.isConnected)return;const k=Math.min(1,(t-t0)/650);dr([A[0]+(Z[0]-A[0])*k,A[1]+(Z[1]-A[1])*k]);k<1?requestAnimationFrame(an):setTimeout(step,120)};requestAnimationFrame(an)};step()})}

/* 보물상자: 여덟 방위 */
const D8=['북','북동','동','남동','남','남서','서','북서'],CQ=[['광장','사과밭'],['광장','꽃밭'],['병원','도서관']],CR=['종이 왕관','토끼 귀','별 가방'];
function chest(i){if(i>8)return chest4(i);if(i>5)return chest3(i);if(i>2)return chest2(i);if(S.chest.includes(i))return toast('이미 연 보물상자예요.');if(!S.frag)return say([[DAL,'보물상자다! 그런데 나침반 모양 자물쇠가 걸려 있어. 지도 조각을 찾은 다음에 다시 오자.']]);
  const[f,t]=CQ[i],P=PLACE[f],Q=PLACE[t],an=D8[Math.round((Math.atan2(Q[0]-P[0],P[1]-Q[1])*4/Math.PI+8))%8];
  modal(`<h2>나침반 자물쇠</h2><p>지도를 보고 답하세요. <b>${bat(t,'은','는')} ${f}의 어느 쪽에 있을까요?</b></p><div class="two mt"><canvas></canvas><div><div class="dial">${D8.map((d,k)=>`<button data-d="${d}" style="transform:translate(${Math.sin(k*Math.PI/4)*104}px,${-Math.cos(k*Math.PI/4)*104}px)">${d}</button>`).join('')}</div><p class="msg"></p><div class="row c"><button class="sub" id="x">나가기</button></div></div></div>`,'pz');
  drawMap($('#mc canvas'),{compass:true});on('#x',()=>close('#modal'));$('#mc').querySelectorAll('.dial button').forEach(b=>b.onclick=()=>{if(b.dataset.d==an){S.chest.push(i);Snd.fx('win');hud();modal(`<div style="text-align:center"><h2>찰칵! 보물상자가 열렸다</h2><p>${bat(t,'은','는')} ${f}의 <b>${an}쪽</b>에 있어요.</p><p class="mt j" style="font-size:24px;color:var(--teal)">새 꾸미기: ${CR[i]}</p><div class="row c"><button class="mt" id="w">바로 꾸미기</button><button class="sub mt" id="k">계속 탐험</button></div></div>`);on('#k',()=>close('#modal'));on('#w',()=>maker(false))}
    else{Snd.fx('no');$('#mc .msg').textContent=`${f}에 손가락을 대고 ${t}까지 선을 그어 봐요. ${b.dataset.d}쪽이 맞을까요?`}})}

/* ---------- 꾸미기 ---------- */
const LOCK={cl5:['s',12,'무지개 옷'],hat4:['s',8,'탐험 헬멧'],hat5:['c',0,'종이 왕관'],hat6:['c',1,'토끼 귀'],bag3:['c',2,'별 가방'],cl6:['s',24,'한복'],hat9:['c',3,'갓'],hat10:['c',4,'꽃 화관'],bag4:['c',5,'보자기 가방'],cl7:['s',36,'노란 비옷'],hat11:['c',6,'오리 모자'],hat12:['c',7,'자전거 헬멧'],bag5:['c',8,'물놀이 튜브'],cl8:['s',48,'황금 옷'],hat13:['c',9,'등산 모자'],hat14:['c',10,'사슴뿔'],bag6:['c',11,'캠핑 배낭'],sc5:['s',10,'무지개 목도리'],ac3:['s',18,'영웅 망토']};
const unlocked=k=>!LOCK[k]||(LOCK[k][0]=='s'?total()>=LOCK[k][1]:S.chest.includes(LOCK[k][1]));
const HATS=['없음','밀짚모자','야구모자','머리띠','탐험 헬멧','종이 왕관','토끼 귀','','','갓','꽃 화관','오리 모자','자전거 헬멧','등산 모자','사슴뿔'];
function maker(first,cb){const L={...S.look},D={...S.dal};let who=0;
  // [제목, 저장 이름, 고를 것, 잠금 이름]
  const T=[[['머리 모양','hair',['짧은 머리','긴 머리','양 갈래','올림머리','비스듬한 앞머리']],['머리 색','hc',HAIRC],['옷','cl',CLOTH],['모자','hat',HATS],['가방','bag',BAGC]],[['털 색','fur',FUR.map(f=>f[0])],['목도리','sc',SCARF],['모자','hat',HATS],['소품','ac',['없음','안경','배낭','망토']]]];
  const KO={rainbow:'무지개',hanbok:'한복',star:'별',bojagi:'보자기',rain:'비옷',tube:'튜브',gold:'황금',camp:'캠핑'};
  modal(`<h2>꾸미기</h2><div class="two"><div class="pv"><img alt="미리 보기"><p class="j" id="pn" style="font-size:20px"></p></div><div><div class="row" id="tabs"><button data-w="0">나의 탐험가</button><button data-w="1">수달 달수</button></div><label id="nl" class="mt" style="display:block"><b>별명</b><input id="nm" maxlength="6" placeholder="6글자까지" autocomplete="off" value="${esc(S.name)}"></label><div class="mt" id="op"></div></div></div><p class="msg"></p><div class="row" style="justify-content:flex-end"><button class="red" id="k">${first?'탐험 시작':'다 꾸몄어요'}</button></div>`,'mk');
  const dr=()=>{const X=who?D:L;$('#nl').style.display=who?'none':'block';$('#pn').textContent=who?'달수':'';$('#mc').querySelectorAll('#tabs button').forEach((b,i)=>b.className=i==who?'':'sub');
    $('#mc .pv img').src=who?svgURI(`<g transform="translate(0 2)">${otter(D)}</g>`,100,125):svgURI(`<g transform="translate(0 4)">${person(L)}</g>`,120,150);
    $('#op').innerHTML=T[who].map(([t,k,o])=>`<b>${t}</b><div class="opt">${o.map((v,i)=>{if(!v)return'';const lk=k+i,u=unlocked(lk),cr=v[0]=='#',w=LOCK[lk];return`<button data-k="${k}" data-i="${i}" class="${X[k]==i?'on ':''}${u?'':'lk '}${cr?'sw':''}" ${u?'':'disabled'} aria-label="${t} ${i+1}" style="${cr?'background:'+v:''}">${cr?'':u?KO[v]||v:`${w[2]}<br>${w[0]=='s'?'별 '+w[1]+'개':'보물상자'}`}</button>`}).join('')}</div>`).join('');
    $('#op').querySelectorAll('button').forEach(b=>b.onclick=()=>{Snd.fx('tap');X[b.dataset.k]=+b.dataset.i;const y=$('#mc').scrollTop;dr();$('#mc').scrollTop=y})};dr();
  $('#mc').querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{Snd.fx('tap');who=+b.dataset.w;dr()});
  on('#k',()=>{const n=$('#nm').value.trim();if(!n){who=0;dr();$('#mc .msg').textContent='별명을 적어 주세요.';$('#nm').focus();return}S.name=n;S.look=L;S.dal=D;save();makeKid();close('#modal');cb&&cb()})}

/* ---------- 이야기 ---------- */
function intro(){const T=['우리 마을에는 오래된 종이 지도가 한 장 있었어요. 길과 건물, 산과 호수가 모두 담긴 지도였지요.','그런데 어느 날 거센 바람이 불어 지도가 찢어지고, 조각들이 마을 곳곳으로 날아가 버렸어요!','지도에는 보물이 묻힌 곳도 그려져 있었대요. 탐험가와 수달 달수는 사라진 조각을 찾아 나섰어요.'];let i=0;
  const sh=()=>{modal(`<canvas width="1200" height="560"></canvas><p class="mt" style="font-size:21px">${T[i]}</p><div class="row mt" style="justify-content:flex-end">${i<2?'<button class="sub" id="x">건너뛰기</button>':''}<button id="k">${i<2?'다음':'출발!'}</button></div>`,'intro');scene($('#mc canvas'),i);on('#k',()=>{Snd.fx('paper');++i<3?sh():fin()});on('#x',fin)};
  const fin=()=>{close('#modal');begin('learn');say([[DAL,'안녕, {이름}! 나는 길잡이 수달 달수야. 첫 번째 조각은 이 시작 마을에 있어.'],[DAL,'화면을 누른 채 밀면 걸을 수 있어. 먼저 광장에 있는 안내판을 보러 가자!']],hud)};sh()}
function scene(c,i){const g=c.getContext('2d');g.fillStyle=['#dfe5b6','#b9cdd3','#f3dcae'][i];g.fillRect(0,0,1200,560);g.shadowColor='rgba(74,52,32,.4)';g.shadowBlur=14;g.shadowOffsetX=6;g.shadowOffsetY=8;
  const pc=[[[0,0],[290,0],[270,90],[310,170],[0,190]],[[290,0],[640,0],[640,200],[470,170],[310,170],[270,90]],[[0,190],[310,170],[300,280],[330,400],[0,400]],[[310,170],[470,170],[640,200],[640,400],[330,400],[300,280]]],off=[[-190,-40,-.25],[150,-60,.22],[-150,70,.16],[180,60,-.18]];
  if(i<2)pc.forEach((p,k)=>{g.save();g.translate(280,80);if(i){g.translate(320+off[k][0],200+off[k][1]);g.rotate(off[k][2]);g.translate(-320,-200)}g.beginPath();p.forEach((q,j)=>j?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle='#fffaf0';g.fill();g.save();g.shadowColor='transparent';g.clip();g.drawImage(mini,0,0,640,400);g.restore();if(i){g.shadowColor='transparent';g.strokeStyle='#fffdf6';g.lineWidth=8;g.stroke()}g.restore()});
  if(i==1){g.shadowColor='transparent';g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';[[60,90,260],[900,60,220],[40,300,190],[930,330,230],[120,490,300]].forEach(([x,y,w])=>{g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+w*.4,y-30,x+w*.7,y+30,x+w,y);g.arc(x+w,y-22,22,1.57,-2.6,true);g.stroke()})}
  if(i==2){g.shadowColor='transparent';g.fillStyle='#c2d08f';g.beginPath();g.ellipse(600,600,760,180,0,0,7);g.fill();const dr=(s,x,y,k)=>s&&g.drawImage(s.c,x-s.ax*k,y-s.ay*k,s.w*k,s.h*k);dr(SP.school,250,440,1);dr(SP.hA,960,440,1.2);dr(SP.tree0,90,470,1.4);dr(SP.tree2,1110,480,1.4);dr(KID[0][0],540,530,2.3);dr(SP.otter,740,530,2.1)}}

/* ---------- 버튼 ---------- */
$('#bMap').onclick=()=>openMap();
$('#bHint').onclick=()=>{const a=S.act;if(!a){const l=RG.free.filter(k=>!S.stars[k]);if(allFrag()&&!S.stars.hunt)return offerHunt();if(!S.stars[RG.final]&&!l.length)return startFinal();return say([[DAL,l.length?`${M[l[0]].where}를 만나러 가면 어때? 지도에서 그곳을 먼저 찾아보자.`:chestN()<3?RG.find:`${RG.name}의 비밀을 모두 풀었어!`]])}
  const h=M[a.id].hint(a),n=Math.min(a.hint,2);a.hint=Math.min(a.hint+1,3);if(n==2)a.h3=true;save();const ls=[[DAL,`힌트 ${n+1}/3\n${h[n]}`]];const sp=M[a.id].spot(a);say(ls,()=>{if(n==2&&sp)openMap({hint:[sp[0],sp[1]-40,150]})})};
$('#bNote').onclick=()=>{const ids=[RG.learn,...RG.free,RG.final,...(allFrag()?['hunt']:[]),...(S.act&&S.act.id=='friend'?['friend']:[])],open_=S.stars[RG.learn];modal(`<h2>탐험 수첩: ${RG.name}</h2><p>이곳에서 모은 별 ${ids.reduce((n,k)=>n+(k!='hunt'&&S.stars[k]||0),0)} / 18개, 보물상자 ${chestN()} / 3개</p><div class="mt">${ids.map(k=>{const m=M[k],cur=S.act&&S.act.id==k,d=S.stars[k],ready=k==RG.learn||k==RG.final?0:open_;return`<div class="q"><div><h3>${m.t}</h3><p>${cur?rich(m.goal(S.act)):d||ready?(m.where?'만날 곳: '+m.where:'달수와 함께'):'아직 열리지 않았어요.'}</p></div>${cur?(k==RG.learn||(k==RG.final&&!d)?'<span>하는 중</span>':'<button class="sub" data-q="1">그만두기</button>'):d?`<div style="text-align:right">${stars(d)}${d<3&&k!=RG.learn&&!S.act?`<br><button class="sub" data-r="${k}">다시 도전</button>`:''}</div>`:''}</div>`}).join('')}</div><div class="row mt" style="justify-content:flex-end">${S.stars.hunt?'<button class="sub" id="bg">완성 지도</button><button class="sub" id="ct">인증서</button>':''}${S.frag?'<button class="sub" id="fr">친구 보물</button>':''}<button class="sub" id="w">꾸미기</button><button id="k">닫기</button></div>`);
  on('#k',()=>close('#modal'));on('#w',()=>maker(false));on('#fr',friendMenu);on('#bg',()=>showBig());on('#ct',()=>showCert());$('#mc').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>retry(b.dataset.r));const q=$('#mc [data-q]');if(q)q.onclick=()=>{if(S.act.id=='hunt')S.hs=S.act;S.act=null;tape=null;hud();close('#modal');toast('미션을 그만두었어요. 언제든 다시 시작할 수 있어요.')}};
const sndBtns=()=>`<button class="sub" id="mu">배경음악 ${S.music?'끄기':'켜기'}</button><button class="sub" id="fx">효과음 ${S.sfx?'끄기':'켜기'}</button>`;
const bindSnd=(re)=>{on('#mu',()=>{S.music=!S.music;Snd.music(S.music);save();re()});on('#fx',()=>{S.sfx=!S.sfx;save();Snd.fx('ok');re()})};
function pause(){modal(`<h2>잠깐 쉬기</h2><p>${saveLine()}</p><div class="row mt"><button id="k">이어서 탐험하기</button>${sndBtns()}</div><div class="row mt"><button class="sub" id="t">다른 번호로 바꾸기</button><a class="btn sub" href="https://ainoia.github.io/games/">배움 놀이터로</a></div>${(RG.id<4||!S.frag4)&&!S.act?'<p class="mt" style="font-size:16px">선생님 시험용: 이 지역을 건너뛸 수 있어요. 완성판에서는 빠집니다.</p><button class="sub" id="sk">'+(RG.id<4?'다음 지역으로 바로 가기':'마지막 보물찾기 바로 시작')+'</button>':''}`);on('#sk',()=>{close('#modal');S[RG.frag]=true;if(RG.id==4){S.frag=S.frag2=S.frag3=true;S.seen.hill=1;hud();return offerHunt()}const t=RG.gates[RG.gates.length-1];travel(t.to,t.at)});on('#k',()=>close('#modal'));on('#t',()=>{close('#modal');title()});bindSnd(pause)}
$('#bPause').onclick=pause;
$('#bFull').onclick=()=>{const d=document,e=d.documentElement;try{const p=d.fullscreenElement||d.webkitFullscreenElement?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e);p&&p.catch&&p.catch(()=>toast('이 기기에서는 전체 화면을 쓸 수 없어요.'))}catch(x){toast('이 기기에서는 전체 화면을 쓸 수 없어요.')}};

/* ---------- 조작 ---------- */
let jp=null,jv=[0,0];const keys={};const cv=$('#cv');
function stopJoy(){jp=null;jv=[0,0];$('#joy i').style.transform='';homeJoy()}
function homeJoy(){$('#joy').style.transform=`translate(100px,${innerHeight-105}px)`}
cv.addEventListener('pointerdown',e=>{if(paused()||jp)return;jp={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(x){}$('#joy').style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
cv.addEventListener('pointermove',e=>{if(!jp||jp.id!=e.pointerId)return;let x=e.clientX-jp.x,y=e.clientY-jp.y,l=Math.hypot(x,y),m=Math.min(l,56);if(l<8){jv=[0,0];return}x/=l;y/=l;const s=Math.min(1,m/42);jv=[x*s,y*s];$('#joy i').style.transform=`translate(${x*m}px,${y*m}px)`});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(jp&&jp.id==e.pointerId)stopJoy()});
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;keys[e.code]=1;if(e.code=='Space'||e.code=='Enter'){if(e.target.tagName=='BUTTON')return;e.preventDefault();if(isOpen('#dlg')&&!$('#dlg').dataset.ch)nextLine();else if(!paused()&&cur)cur.f()}if(e.code=='KeyM'&&!e.repeat){if(isOpen('#map'))$('#mapx').click();else if(!paused())openMap()}});
addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',()=>{for(const k in keys)delete keys[k];stopJoy()});addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- 상호작용 ---------- */
let cur=null;
function cellAt(x,y){const F=FIELD,i=Math.floor((x-F.x)/F.s),j=Math.floor((y-F.y)/F.s);return i>=0&&j>=0&&i<F.c&&j<F.r?[i,j]:null}
function nearest(){const a=S.act,o=[],add=(x,y,t,f,r=78)=>{const d=Math.hypot(S.x-x,S.y-y);if(d<r)o.push([d/r,t,f])};
  BOARDS.forEach(b=>add(b[0],b[1]+22,'안내판 보기',()=>{S.here={...S.here,[RG.id]:[b[0],b[1]+10]};save();if(a&&a.id=='learn'&&a.step==0){mapCb=()=>say([[DAL,'파란 표시가 우리가 있는 곳이야. 그런데 이 지도, 오른쪽 아래가 찢어져서 방위표가 없네?'],[DAL,'괜찮아! 방위표가 없는 지도는 위쪽이 북쪽이라고 약속했거든.']],()=>{a.step=1;hud();learnPz(a)})}else if(a&&a.id=='learn'&&a.step==1)return learnPz(a);openMap()}));
  for(const k in NPC)add(NPC[k].x,NPC[k].y+10,'말 걸기',()=>talk(k),82);
  if(a&&M[a.id].door)BLD.forEach(b=>{if(b.name||RG.id==1)add(b.door[0],b.door[1],M[a.id].verb,()=>M[a.id].door(a,b.id),70)});
  RG.gates.forEach(t=>add(t.x,t.y-30,REG[t.to].name+(t.to<3?'로':'으로')+' 가기',()=>gateGo(t),105));
  if(a&&a.id=='dig'){const c=cellAt(S.x,S.y);if(c)o.push([.5,'여기 파기',()=>{Snd.fx('dig');const p=M.dig.path(a);if(c[0]==p.e[0]&&c[1]==p.e[1])return win(a,[[NPC_('garden'),'찾았구나! 씨앗 상자야. 봄이 오면 마을이 꽃으로 가득할 거야.']]);
    const dx=c[0]-p.s[0],dy=c[1]-p.s[1],t=[];if(dy)t.push(`${dy<0?'북':'남'}쪽으로 ${Math.abs(dy)}칸`);if(dx)t.push(`${dx>0?'동':'서'}쪽으로 ${Math.abs(dx)}칸`);holes.push(c);wrong(a,t.length?`여기는 깃발에서 ${t.join(', ')} 떨어진 곳이야. 깃발로 돌아가 다시 세어 볼까?`:'여기는 깃발이 있는 출발 칸이야. 여기서부터 걸어가 보자.')}])}
  if(RG.id==3)tapeActs(a,o);if(a&&a.id=='alt')RG.flowers.forEach(p=>add(p[0],p[1],'꽃 살펴보기',()=>pick(a,p),72));
  if(a&&a.id=='hunt')huntActs(a,o,add);netActs(a,o,add);
  if(a&&a.id==RG.final)STUMPS.forEach((s,i)=>add(s[0],s[1],'살펴보기',()=>{const cl=M[a.id].clues(a),ok=cl.map(c=>c[1](s));if(ok.every(Boolean))return win(a,[[DAL,RG.id==4?'돌탑 사이에 종이가 있어… 마지막 지도 조각이다!':RG.id==3?'바위 밑에 종이가 있어… 지도 조각이다!':RG.id==2?'항아리 속에 종이가 있어… 지도 조각이다!':'그루터기 속에 종이가 있어… 지도 조각이다!']]);wrong(a,'아무것도 없네. 단서와 견주어 보자.\n'+cl.map((c,k)=>`${c[0]}: ${ok[k]?'맞아':'아니야'}`).join(', '))}));
  CHESTS.forEach((c,j)=>{const i=j+RG.c0;if(!S.chest.includes(i))add(c[0],c[1],'열어 보기',()=>chest(i))});
  o.sort((p,q)=>p[0]-q[0]);return o[0]?{t:o[0][1],f:o[0][2]}:null}
$('#act').onclick=()=>{if(!paused()&&cur){Snd.fx('tap');cur.f()}};

/* ---------- 그리기 ---------- */
const SP={},KID=[[],[]];let rv='side',ground,mini,dir=1,up=false,ph=0,trail=[],ot={x:0,y:0,d:1},VW,VH,DPR,Z;
const g=cv.getContext('2d');
function size(){DPR=Math.min(devicePixelRatio||1,2);VW=innerWidth;VH=innerHeight;cv.width=VW*DPR;cv.height=VH*DPR;Z=Math.max(.62,Math.min(1.7,Math.max(VW/1040,VH/780)));homeJoy();if(isOpen('#map'))mapDraw()}
addEventListener('resize',size);
const RIDE={side:[],front:[],back:[]};
async function makeKid(){for(const v in RIDE)for(const f of(v=='side'?[0,1,2,3]:[0,1]))RIDE[v][f]=await sprite(rider(S.look,v,f,S.dal),170,200,2.5);SP.otter=await sprite(otter(S.dal),100,132);const L={...S.look};for(const b of[0,1])for(const f of[0,1,2])KID[b][f]=await sprite(person(L,!!b,f-1),110,160,2.5)}
async function load(){const J=[];for(const k in ART)J.push(sprite(...ART[k]).then(s=>SP[k]=s));for(const r of Object.values(REG)){r.BLD.forEach(b=>J.push(sprite(b.svg,b.w,b.h+20,3).then(s=>SP[b.id]=s)));for(const k in r.NPC)J.push(sprite(person(r.NPC[k].look),110,150,2.5).then(s=>SP['n'+k]=s))}J.push(loadSym());await Promise.all(J);await makeKid();useRegion(1);mini=document.createElement('canvas');drawMap(mini,{compass:true});setRegion(S.region)}
function setRegion(n){useRegion(n);ground=drawGround()}
function travel(n,at){if(n==1)loadSum();Snd.fx('paper');tape=null;rul=[];party=false;confetti=[];S.region=n;if(S.act&&S.act.id=='hunt')S.act.hint=0;S.x=at[0];S.y=at[1];setRegion(n);ot={x:S.x+(n==1?62:-40),y:S.y+30,d:1};trail=[];hud();if(n==2&&!S.stars.learn2&&!S.act){begin('learn2');say([[DAL,'와, 시장 거리다! 어디에 무엇이 있는지 지도를 펼쳐 볼까?'],[DAL,'어? 지도에 글자가 하나도 없고 작은 그림만 있어. 입구에 계신 상인회장님께 여쭤보자!']],hud)}else if(n==3&&!S.stars.learn3&&!S.act){begin('learn3');say([[DAL,'우아, 넓은 호수다! 여기서는 얼마나 먼지 알아야 길을 잘 고를 수 있겠어.'],[DAL,'그런데 지도의 아래쪽이 찢어져서 거리를 알 수 없네. 공원 지기님께 여쭤보자!']],hud)}else if(n==4&&!S.stars.learn4&&!S.act){begin('learn4');say([[DAL,'우아, 높다! 그런데 종이 지도는 납작한데, 산이 얼마나 높은지 어떻게 나타낼까?'],[DAL,'저기 산 지기님이 계셔. 여쭤보자!']],hud)}else toast(`${RG.name}에 왔어요.`)}
function gateGo(t){if(S.act&&!['hunt','friend'].includes(S.act.id))return say([[DAL,'하던 미션을 마치고 가자. 수첩에서 그만둘 수도 있어.']]);if(t.to>RG.id&&!S[RG.frag])return say([[DAL,'문이 닫혀 있어. 이곳의 지도 조각을 찾아야 열린대!']]);travel(t.to,t.at)}
function put(c,s,x,y,o={}){if(!s)return;c.save();c.translate(x,y+(o.dy||0));if(o.rot)c.rotate(o.rot);const k=o.k||1;c.scale((o.fx||1)*k,k);c.drawImage(s.c,-s.ax,-s.ay,s.w,s.h);c.restore()}
function bubble(c,x,y,t){const d=Math.sin(t/260)*4;c.fillStyle='#fffdf6';c.strokeStyle='#cf5440';c.lineWidth=3;c.beginPath();c.arc(x,y+d,17,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(x-6,y+d+15);c.lineTo(x,y+d+25);c.lineTo(x+6,y+d+15);c.fill();c.fillStyle='#cf5440';c.fillRect(x-2.5,y+d-10,5,12);c.fillRect(x-2.5,y+d+5,5,5)}
function render(c,vw,vh,z,cx,cy,t,play){c.setTransform(1,0,0,1,0,0);c.scale(DPR*z,DPR*z);const w=vw/z,h=vh/z,x0=cx-w/2,y0=cy-h/2;c.fillStyle='#8d7553';c.fillRect(0,0,w,h);c.translate(-x0,-y0);
  c.fillStyle='#fffdf6';c.fillRect(-12,-12,W+24,H+24);const a0=Math.max(0,x0),b0=Math.max(0,y0),a1=Math.min(W,x0+w),b1=Math.min(H,y0+h);c.drawImage(ground,a0,b0,a1-a0,b1-b0,a0,b0,a1-a0,b1-b0);
  const a=S.act;if(play&&a&&a.id=='dig'){const F=FIELD,p=M.dig.path(a);holes.forEach(o=>{c.fillStyle='#6d4a30';c.beginPath();c.ellipse(F.x+(o[0]+.5)*F.s,F.y+(o[1]+.5)*F.s,24,14,0,0,7);c.fill()});const q=cellAt(S.x,S.y);if(q){c.strokeStyle='#fffdf6';c.lineWidth=5;c.strokeRect(F.x+q[0]*F.s+4,F.y+q[1]*F.s+4,F.s-8,F.s-8)}if(a.h3){c.strokeStyle='#e2574c';c.lineWidth=6;c.setLineDash([14,9]);c.strokeRect(F.x+p.e[0]*F.s+5,F.y+p.e[1]*F.s+5,F.s-10,F.s-10);c.setLineDash([])}}
  const L=[],vis=(x,y)=>x>x0-170&&x<x0+w+170&&y>y0-20&&y<y0+h+260,ad=(s,x,y,o)=>{if(vis(x,y))L.push([y,()=>put(c,s,x,y,o)])};
  BLD.forEach(b=>ad(SP[b.id],b.x,b.y));TREES.forEach(q=>ad(SP['tree'+q[2]],q[0],q[1],{rot:Math.sin(t/1400+q[0])*.018}));BOARDS.forEach(b=>ad(SP.board,...b));STUMPS.forEach(b=>ad(SP[RG.hideSp],...b));CHESTS.forEach((b,i)=>ad(SP[S.chest.includes(i+RG.c0)?'chestopen':'chest'],...b));
  if(RG.id==4){RG.flowers.forEach(b=>ad(SP.flower,...b));if(S.stars.gentle)ad(SP.flagpole,830,880)}
  if(play)drawParty(ad,t);if(RG.id==1&&SP.tower)ad(SP.tower,1515,975);
  RG.deco.forEach(v=>ad(SP[v[0]],v[1],v[2]));RG.gates.forEach(v=>ad(SP[RG.id==1?(S.frag?'gopen':'gate'):RG.id==2?(v.to==1?'gback':S.frag2?'glake':'gnext'):RG.id==4?'gback3':v.to==2?'gback2':S.frag3?'gmtopen':'gmt'],v.x,v.y));
  if(play&&a&&a.id=='dig'){const p=M.dig.path(a);ad(SP.flag,FIELD.x+(p.s[0]+.5)*FIELD.s,FIELD.y+(p.s[1]+.5)*FIELD.s+14)}
  for(const k in NPC){const n=NPC[k];ad(SP['n'+k],n.x,n.y,{dy:Math.abs(Math.sin(t/700+n.x))*-2})}
  if(RG.id==1&&catP&&t<catT)ad(SP.cat,...catP,{dy:-Math.abs(Math.sin(t/180))*10});
  if(play&&tape){c.strokeStyle='#4a3426';c.lineWidth=9;c.beginPath();c.moveTo(...tape);c.lineTo(S.x,S.y);c.stroke();c.strokeStyle='#f6cf3c';c.lineWidth=5;c.stroke();c.fillStyle='#e2574c';c.beginPath();c.arc(tape[0],tape[1],10,0,7);c.fill()}
  if(play){const mv=ph>0,f=riding?1:mv?[0,1,2,1][Math.floor(ph*7)%4]:1;L.push([S.y,()=>{if(riding){const n=RIDE[rv].length,q=RIDE[rv][Math.floor(ph*(n>2?11:7))%n];return put(c,q,S.x,S.y,{fx:rv=='side'?dir:1,dy:mv?-Math.abs(Math.sin(ph*9))*1.5:0})}put(c,KID[up?1:0][f],S.x,S.y,{fx:dir,dy:mv?-Math.abs(Math.sin(ph*11))*4:0,rot:mv?Math.sin(ph*11)*.035:0})}]);if(!riding)L.push([ot.y,()=>put(c,SP.otter,ot.x,ot.y,{k:.9,fx:ot.d,dy:mv?-Math.abs(Math.sin(ph*12+1))*6:0})])}
  L.sort((p,q)=>p[0]-q[0]).forEach(l=>l[1]());
  if(play&&tape){const t=Math.round(Math.hypot(S.x-tape[0],S.y-tape[1])/20)*10+'m';c.font="700 30px Jua,'Noto Sans KR','Noto Sans CJK KR',sans-serif";c.textAlign='center';const w=c.measureText(t).width+30;c.fillStyle='#4a3426';c.beginPath();c.rect(S.x-w/2,S.y-190,w,44);c.fill();c.fillStyle='#f6d868';c.fillText(t,S.x,S.y-157)}
  if(play){for(const k in NPC){const n=NPC[k];if(!vis(n.x,n.y))continue;const m=GIVE[k],show=m?(a?a.id==m&&!!M[m].pz:S.stars[RG.learn]&&!S.stars[m]):a&&(k=='lib'?a.id=='learn'&&a.step==2:k=='chief'?a.id=='learn2'&&a.step<2:k=='keeper'?a.id=='learn3'&&a.step<2:k=='mguide'?a.id=='learn4'&&a.step<2:k=='spring'&&a.id=='learn4'&&a.step==2);if(show)bubble(c,n.x,n.y-140,t)}}
}
let cliffT=0,zoomOut=false,ZZ=0,last=0,stepT=0,saveT=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!ground)return;
  if(isOpen('#title')){const c=$('#title canvas'),w=innerWidth,h=innerHeight;if(c.width!=w*DPR||c.height!=h*DPR){c.width=w*DPR;c.height=h*DPR}render(c.getContext('2d'),w,h,Math.max(.75,w/1300),1250+Math.sin(t/9000)*420,900+Math.cos(t/11000)*260,t,false);return}
  if(!paused()){let x=jv[0]+(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),y=jv[1]+(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}
    if(l>.08){const v=(riding?450:265)*(RG.id==4?Math.max(.55,Math.min(1,land(S.x,S.y).gap/260)):1)*dt,nx=S.x+x*v,ny=S.y+y*v;const ok=blocked(S.x,S.y);if(ok||!blocked(nx,S.y))S.x=Math.max(25,Math.min(W-25,nx));if(ok||!blocked(S.x,ny))S.y=Math.max(51,Math.min(H-15,ny));if(!ok&&RG.id==4&&cliff(S.x+x*16,S.y+y*16)&&t>cliffT){cliffT=t+4000;toast('너무 가팔라서 오를 수 없어요!')}if(Math.abs(x)>.15)dir=x<0?-1:1;rv=Math.abs(y)>Math.abs(x)*1.2?(y<0?'back':'front'):'side';up=y<-.45&&Math.abs(y)>Math.abs(x);ph+=dt;stepT+=dt;if(stepT>.3){stepT=0;Snd.fx('step')}
      const q=trail[trail.length-1];if(!q||Math.hypot(q[0]-S.x,q[1]-S.y)>6)trail.push([S.x,S.y]);if(trail.length>13){const p=trail.shift();if(Math.abs(p[0]-ot.x)>1)ot.d=p[0]<ot.x?1:-1;ot.x=p[0];ot.y=p[1]}}else ph=0;
    if((saveT+=dt)>3){saveT=0;save()}
    const n=nearest();cur=n;const tl=tape?'줄자 끄기':'줄자';if($('#bTape').textContent!=tl)$('#bTape').textContent=tl;const b=$('#act');if(n){if(b.textContent!=n.t)b.textContent=n.t;b.style.display='inline-flex'}else b.style.display='none'}
  const zt=zoomOut?Math.max(VW/2500,VH/1900,.3):Z;ZZ=ZZ?ZZ+(zt-ZZ)*Math.min(1,dt*7):zt;const w=VW/ZZ,h=VH/ZZ,m=90,cx=w>W+2*m?W/2:Math.max(w/2-m,Math.min(W-w/2+m,S.x)),cy=h>H+2*m?H/2:Math.max(h/2-m,Math.min(H-h/2+m,S.y-40));render(g,VW,VH,ZZ,cx,cy,t,true);drawConfetti(g,dt)}

/* ---------- 시작 ---------- */
function start(){close('#title');ot={x:S.x+62,y:S.y+6,d:1};trail=[];hud();if(S.music)Snd.music(true)}
function title(){if(S.num){netSave();push(true)}netTitle()}
size();requestAnimationFrame(frame);load().then(title);addEventListener('pagehide',save);
/* 줄자와 자전거 */
$('#bTape').onclick=()=>{if(paused())return;Snd.fx('tap');if(tape){tape=null;return toast('줄자를 껐어요. 다시 누르면 새로 재요.')}const p=Object.entries(PLACE).find(([n])=>atP(n));tape=p?p[1].slice():[S.x,S.y];toast(p?`${p[0]} 발판에서 줄자를 시작했어요.`:'여기서부터 거리를 재요.')};
$('#bZoom').onclick=()=>{if(paused())return;Snd.fx('tap');zoomOut=!zoomOut;$('#bZoom').textContent=zoomOut?'가까이':'망원경'};
$('#bBike').onclick=()=>{if(paused())return;Snd.fx('tap');riding=!riding;if(!riding){trail=[];ot={x:S.x-46*dir,y:S.y+4,d:dir}}$('#bBike').textContent=riding?'내리기':'자전거'};
rulerOn($('#map canvas'),()=>rul,v=>{rul=v;mapDraw()});
