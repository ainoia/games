"use strict";
const $=id=>document.getElementById(id);
const CH=[
['시작의 마을','각도 이해','각의 꼭짓점과 두 변이 벌어진 정도를 이해해요.'],
['회전의 숲','각의 크기 비교','변의 길이가 달라도 벌어진 정도로 크기를 비교해요.'],
['측정의 광산','각도 재기','각도기의 중심과 밑금을 맞춰 정확히 재요.'],
['두 갈래 협곡','예각과 둔각','예각·직각·둔각을 구별해 협곡의 문을 열어요.'],
['바람의 고원','어림과 측정','눈으로 각도를 어림한 뒤 각도기로 확인해요.'],
['기계의 공방','각도의 합과 차','두 회전 각도를 더하고 빼서 장치를 움직여요.'],
['삼각의 산맥','삼각형 세 각의 합','삼각형 세 각의 크기의 합이 180°임을 알아봐요.'],
['사각의 성채','사각형 네 각의 합','사각형 네 각의 크기의 합이 360°임을 알아봐요.']
];
const ST=[];
function stage(ch,n,title,type,desc,target,hints,extra={}){ST.push({id:ch+'-'+n,ch,n,title,type,desc,target,hints,...extra})}
stage(1,1,'멈춰버린 풍차','rotate','풍차 날개가 직각(90°)이 되도록 회전시켜 보세요.',90,['두 막대가 만나는 꼭짓점을 보세요.','주황색 회전 버튼을 누르거나 끝점을 움직여 보세요.','90°(ㄱ자 모양)에 맞추세요.']);
stage(1,2,'마을의 회전문','rotate','주민들이 지나갈 수 있도록 회전문을 60° 열어 주세요.',60,['벌어진 정도가 60°가 되면 돼요.','30°보다 넓고 90°보다 좁아요.','60°에 맞추세요.']);
stage(1,3,'건축가의 시험','choice','각의 크기를 결정하는 것은 무엇일까요?',1,['막대가 길어도 벌어진 정도가 같은 각이 있어요.','각은 벌어진 정도를 뜻해요.','두 변이 벌어진 정도입니다.'],{options:['변의 길이','두 변이 벌어진 정도','막대의 두께','막대의 색깔'],visual:'same'});
stage(2,1,'나무다리 복구','choice','40°, 75°, 55° 중 가장 큰 각은?',2,['두 변의 벌어진 정도를 비교해 보세요.','가장 많이 벌어진 각을 찾으세요.','75°가 가장 커요.'],{options:['40°','55°','75°','모두 같다'],visual:'compare'});
stage(2,2,'숲속 회전문','choice','각의 크기가 작은 순서대로 바르게 나열한 것은?',0,['가장 작은 각 30°부터 시작해요.','다음은 60°, 마지막은 90°예요.','30° - 60° - 90°를 고르세요.'],{options:['30° - 60° - 90°','90° - 60° - 30°','60° - 30° - 90°','30° - 90° - 60°'],visual:'order'});
stage(2,3,'숲의 수호자','rotate','수호자의 문을 120°로 크게 열어 주세요.',120,['직각(90°)보다 더 벌어진 각이에요.','100°, 110°, 120°로 돌려 보세요.','120°에 맞추세요.']);
stage(3,1,'고장 난 측정기','measure','각도기를 사용해 이 각의 크기를 재어 입력하세요.',50,['각도기 버튼을 눌러 보세요.','중심을 꼭짓점에 맞추고 0° 눈금에서 시작하세요.','50°를 가리킵니다.']);
stage(3,2,'광산 문 수리','measure','광산 문의 벌어진 각도를 각도기로 측정하세요.',110,['90°보다 큰 각이에요.','한 변과 일치하는 0° 눈금부터 읽어요.','110°입니다.']);
stage(3,3,'정밀 건축 시험','measure','정밀 지지대의 각도를 측정해 입력해 주세요.',70,['각도기를 켜서 눈금을 읽어 보세요.','60°와 80° 사이의 눈금이에요.','70°입니다.']);
stage(4,1,'예각의 문','choice','0°보다 크고 90°보다 작은 각은 무엇일까요?',0,['직각보다 작은 각이에요.','90°보다 크면 둔각이에요.','예각입니다.'],{options:['예각','직각','둔각','평각'],visual:'acute'});
stage(4,2,'다리의 기울기','choice','125°는 어떤 각일까요?',2,['90°보다 큰지 작은지 비교해 보세요.','90°보다 크고 180°보다 작아요.','둔각입니다.'],{options:['예각','직각','둔각','영각'],visual:'obtuse'});
stage(4,3,'협곡 탈출','rotate','예각 경사로(45°)를 만들어 협곡을 탈출하세요.',45,['직각(90°)의 절반이에요.','45°가 될 때까지 회전시켜 보세요.','40°와 50° 사이, 45°에 맞추세요.']);
stage(5,1,'풍차 날개 복구','rotate','각도 숫자를 보지 않고 70°에 가깝게 어림해 보세요!',70,['직각보다 조금 덜 벌어진 각이에요.','먼저 눈으로 어림해 보세요.','70° 근처로 조절하세요.'],{hide:true});
stage(5,2,'바람 포탑','rotate','목표 각도 135°를 어림해 바람 장치 방향을 맞춰 보세요.',135,['90°와 180°의 딱 중간이에요.','둔각 모양으로 크게 벌려 보세요.','135° 근처로 맞추세요.'],{hide:true});
stage(5,3,'바람의 시험','measure','먼저 어림값을 적은 뒤 각도기로 실제 각도를 재어 입력하세요.',80,['직각보다 조금 작은 예각이에요.','어림 후 각도기로 눈금을 읽어 보세요.','80°입니다.'],{estimate:true});
stage(6,1,'연속 회전 장치','input','첫 번째 기어가 40°, 두 번째 기어가 같은 방향으로 30° 회전했습니다. 합은 몇 도일까요?',70,['같은 방향이므로 두 각을 더해요.','40 + 30을 계산해 보세요.','70°입니다.'],{calc:[40,30]});
stage(6,2,'방향 조절 기계','input','기어가 90° 회전했다가 반대 방향으로 35° 돌아왔습니다. 남은 각도는 몇 도일까요?',55,['반대 방향이므로 두 각을 빼요.','90 - 35를 계산해 보세요.','55°입니다.'],{calc:[90,-35]});
stage(6,3,'기계 장치 완성','input','60°와 70°를 더하면 몇 도가 될까요?',130,['60 + 70을 계산하세요.','100°를 넘는 둔각이에요.','130°입니다.'],{calc:[60,70]});
stage(7,1,'삼각형 다리','input','삼각형의 세 각 60°, 70°, 50°를 모두 더하면 몇 도일까요?',180,['60 + 70 + 50을 계산해 보세요.','60 + 70 = 130이에요.','180°입니다.'],{poly:[60,70,50]});
stage(7,2,'무너진 전망대','input','삼각형의 두 각이 80°, 40°일 때 나머지 한 각은 몇 도일까요?',60,['삼각형 세 각의 합은 180°예요.','80 + 40 = 120입니다.','180 - 120 = 60°입니다.'],{poly:[80,40,60],missing:2});
stage(7,3,'산맥의 대건축','input','삼각형의 두 각이 45°, 45°일 때 나머지 한 각은 몇 도일까요?',90,['세 각의 합은 180°예요.','45 + 45 = 90이에요.','180 - 90 = 90°입니다.'],{poly:[45,45,90],missing:2});
stage(8,1,'성벽 복구','input','사각형의 네 각 90° + 90° + 90° + 90°의 합은 몇 도일까요?',360,['90이 4개 있어요.','90 × 4를 계산해 보세요.','360°입니다.'],{poly:[90,90,90,90]});
stage(8,2,'왕궁의 비밀','input','사각형의 세 각이 80°, 90°, 90°일 때 나머지 한 각은 몇 도일까요?',100,['사각형 네 각의 합은 360°예요.','80 + 90 + 90 = 260이에요.','360 - 260 = 100°입니다.'],{poly:[80,90,90,100],missing:3});
stage(8,3,'각도 수정 복원','input','사각형의 세 각이 60°, 90°, 90°일 때 마지막 수정 각도는 몇 도일까요?',120,['60 + 90 + 90 = 240이에요.','360 - 240을 계산하세요.','120°입니다. 왕국 복원 완료!'],{poly:[60,90,90,120],missing:3});
const buildings=[['house','일반 주택',10,5,0],['tree','초록 나무',5,0,0],['windmill','풍차',20,10,0],['bridge','나무 다리',15,15,0],['castle','작은 성',25,25,1],['crystal','각도 수정',0,20,2]];
const KEY='angle_kingdom_v3_save';
const initial=()=>({unlockedCh:1,cleared:{},resources:{wood:40,stone:25,crystal:2},placed:{1:'house',6:'tree',9:'windmill'},bestChallenge:0});
let save=initial();try{let s=JSON.parse(localStorage.getItem(KEY));if(s){save={...initial(),...s,resources:{...initial().resources,...s.resources}}}}catch{}
let current='home',selected=1,muted=false,ac,toastTimer;
try{muted=localStorage.getItem('angle_kingdom_muted')==='1'}catch{}
const music=$('bgm');
let musicRequested=false,musicPending=false;
// Mobile browsers require a user interaction before playing sound.
function playMusic(){
  if(window.__baeumBgmEnabled&&!window.__baeumBgmEnabled())return;
  if(muted||document.hidden||!music||!music.paused||musicPending)return;
  musicPending=true;
  try{music.volume=.78;Promise.resolve(music.play()).catch(()=>{}).finally(()=>{musicPending=false})}catch{musicPending=false}
}
function syncSoundButton(){
  $('sound').textContent=muted?'🔇':'🔊';
  $('sound').setAttribute('aria-label',muted?'게임 소리 켜기':'게임 소리 끄기');
  $('sound').setAttribute('aria-pressed',String(muted));
}
function tone(f=520,d=.06){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});let o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.07,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}}
function success(){tone(523,.1);setTimeout(()=>tone(659,.12),100);setTimeout(()=>tone(784,.18),200)}
function mute(){
  muted=!muted;
  try{localStorage.setItem('angle_kingdom_muted',muted?'1':'0')}catch{}
  syncSoundButton();
  if(muted){music?.pause()}else{musicRequested=true;playMusic()}
}
function unlockMusic(e){
  if(e.target?.closest?.('#sound'))return;
  musicRequested=true;playMusic();
}
document.addEventListener('click',unlockMusic,true);
document.addEventListener('keydown',unlockMusic,true);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)music?.pause();
  else if(musicRequested)playMusic();
});
syncSoundButton();
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2300)}
function fullscreen(){const doc=document.documentElement;try{if(document.fullscreenElement){document.exitFullscreen?.()}else if(doc.requestFullscreen){doc.requestFullscreen().catch(()=>toast('이 브라우저는 전체화면을 지원하지 않아요.'))}else toast('가로 화면으로 돌려 더 넓게 즐겨 보세요.')}catch{toast('전체화면을 사용할 수 없어요.')}}
function count(){return Object.keys(save.cleared).length}
function stars(){return Object.values(save.cleared).reduce((a,b)=>a+(b.stars||0),0)}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}update()}
function update(){['wood','stone','crystal'].forEach(k=>$(k).textContent=save.resources[k]);$('stars').textContent=stars();$('best').textContent=save.bestChallenge;$('home-progress').style.width=(100*count()/24)+'%';$('home-progress-text').textContent=count()+' / 24 스테이지 완료'}
function go(id){if(!$ (id))return;tone();if(id==='map'&&current!=='map'){const next=nextCampaignStage();if(next&&(current==='home'||!ST.some(st=>st.ch===selected&&!save.cleared[st.id])))selected=next.ch;}if(current==='free'&&id!=='free')Free.stop();if(current==='challenge'&&id!=='challenge')Challenge.stop();current=id;document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===id));document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('active',b.dataset.nav===id));if(id==='map')map();if(id==='builder')Builder.render();if(id==='codex')codex();if(id==='puzzle')requestAnimationFrame(()=>Puzzle.draw());if(id==='free')requestAnimationFrame(()=>Free.draw());update()}
const bg=i=>`background-image:url(assets/region-${i}.webp);background-position:center`;
function nextCampaignStage(){return ST.find(s=>s.ch<=save.unlockedCh&&!save.cleared[s.id])||null}
function map(){
 const overallNext=nextCampaignStage(),first=count()===0;
 $('map-count').textContent=`${save.unlockedCh}/8 지역 · ${count()}/24 완료`;
 $('map-instruction').textContent=overallNext?'노란색으로 강조된 임무를 눌러 도전해 보세요!':'모든 임무를 완료했어요! 원하는 지역을 다시 도전할 수 있어요.';
 $('map-grid').innerHTML=CH.map((c,i)=>{
  const ch=i+1,lock=ch>save.unlockedCh,star=ST.filter(s=>s.ch===ch).reduce((a,s)=>a+(save.cleared[s.id]?.stars||0),0);
  return `<button type="button" class="region-card ${selected===ch?'selected':''} ${lock?'locked':''}" aria-pressed="${selected===ch}" onclick="selectRegion(${ch})"><div class="region-art" style="${bg(i)}"></div><span class="region-number">${ch}</span>${lock?'<span class="region-lock">🔒 잠김</span>':''}<div class="region-info"><b>${c[0]}</b><small>${c[1]}</small><span class="region-stars">★ ${star}/9</span>${overallNext?.ch===ch?'<span class="region-next-chip">'+(first?'첫 도전 지역':'다음 추천 지역')+'</span>':''}</div></button>`
 }).join('');
 const c=CH[selected-1],locked=selected>save.unlockedCh,stages=ST.filter(s=>s.ch===selected),recommended=locked?null:stages.find(s=>!save.cleared[s.id]);
 const guide=recommended?`<div class="map-start-guide" role="status"><i class="asset boy" aria-hidden="true"></i><div><strong>${first&&recommended.id==='1-1'?'여기서 시작해요!':'다음 임무에 도전해요!'}</strong><p>아래에 노란색으로 빛나는 임무를 눌러 주세요.</p></div></div>`:
 `<div class="map-start-guide neutral" role="status"><div><strong>${locked?'아직 잠긴 지역이에요.':'이 지역의 임무를 모두 완료했어요!'}</strong><p>${locked?'앞 지역의 임무를 완료하면 열려요.':'완료한 임무도 언제든 다시 도전할 수 있어요.'}</p></div></div>${overallNext&&overallNext.ch!==selected?`<button type="button" class="btn gold wide map-return-next" onclick="selectRegion(${overallNext.ch})">다음 추천 임무 보기</button>`:''}`;
 const stageList=stages.map(s=>{
  const done=!!save.cleared[s.id],isNext=recommended?.id===s.id;
  const label=locked?'잠김':isNext?(first&&s.id==='1-1'?'시작하기':'도전하기'):done?'다시하기':'도전';
  return `<button type="button" class="stage-btn ${isNext?'stage-recommended':''} ${done?'stage-completed':''}" ${locked?'disabled':''} onclick="Puzzle.start('${s.id}')"><span class="stage-name">${s.id} ${s.title}</span><span class="stage-meta"><span class="stage-stars" aria-label="별 ${save.cleared[s.id]?.stars||0}개">${'★'.repeat(save.cleared[s.id]?.stars||0)+'☆'.repeat(3-(save.cleared[s.id]?.stars||0))}</span><span class="stage-action">${label}</span></span></button>`
 }).join('');
 $('map-side').innerHTML=`<div class="map-region-heading"><h2>${c[0]}</h2><p>${c[2]}</p></div>${guide}<div class="stage-list" aria-label="건설 임무">${stageList}</div><div class="region-art map-detail-art" style="${bg(selected-1)}" aria-hidden="true"></div>`
}
function selectRegion(ch){tone();selected=ch;map();if(matchMedia('(max-width:760px) and (orientation:portrait)').matches){$('map-side').scrollIntoView({block:'start',behavior:'auto'})}}
function codex(){$('codex-grid').innerHTML=CH.map((c,i)=>`<article class="codex-card"><div class="region-art" style="${bg(i)}"></div><div><h3>${i+1}. ${c[0]}</h3><b>${c[1]}</b><p>${c[2]}</p><span class="region-stars">완료 ${ST.filter(s=>s.ch===i+1&&save.cleared[s.id]).length}/3</span></div></article>`).join('')}
function teacher(){$('teacher-summary').innerHTML=`완료한 스테이지: <b>${count()} / 24</b><br>획득한 별: <b>${stars()} / 72</b><br>해금된 지역: <b>${save.unlockedCh} / 8</b><br>타임 챌린지 최고 점수: <b>${save.bestChallenge}점</b>`;$('teacher-modal').showModal()}
function closeDialog(id){$(id).close()}
function unlockAll(){save.unlockedCh=8;save.resources={wood:200,stone:150,crystal:15};persist();closeDialog('teacher-modal');if(current==='map')map();if(current==='builder')Builder.render();toast('모든 지역과 건설 자원을 해금했어요!')}
function resetAll(){if(!confirm('학습 기록과 왕국을 모두 초기화할까요?'))return;save=initial();selected=1;persist();closeDialog('teacher-modal');go('home');toast('초기화되었어요.')}
const rad=d=>d*Math.PI/180,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function canvas(id){const el=$(id),r=el.getBoundingClientRect(),w=r.width,h=r.height;if(w<2||h<2)return null;const d=Math.min(2,devicePixelRatio||1);if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}const c=el.getContext('2d');c.setTransform(d,0,0,d,0,0);return {c,w,h}}
function round(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function workbench(c,w,h){let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#fff5d9');g.addColorStop(1,'#ebd2a4');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#ba986b30';c.lineWidth=1;for(let x=0;x<w;x+=27){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=27){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.strokeStyle='#9a673c55';c.lineWidth=2;c.strokeRect(7,7,w-14,h-14)}
function line(c,x,y,X,Y,color,width){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
// Draw a circular travel path with a tangent arrowhead at its actual endpoint.
function arcArrow(c,x,y,r,start,end,color,width=5){
  const direction=Math.sign(end-start);
  if(!direction||r<=0)return;
  const head=Math.min(Math.max(10,width*2.7),r*Math.abs(end-start)*.55);
  const tipX=x+r*Math.cos(end),tipY=y+r*Math.sin(end);
  const dx=-Math.sin(end)*direction,dy=Math.cos(end)*direction;
  const bx=tipX-dx*head,by=tipY-dy*head,half=head*.48;
  // Shorten the stroke beneath the arrowhead so the tip remains crisp.
  const shaftEnd=end-direction*(head*.58/r);
  c.save();c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';
  c.beginPath();c.arc(x,y,r,start,shaftEnd,direction<0);c.stroke();
  c.fillStyle=color;c.beginPath();c.moveTo(tipX,tipY);
  c.lineTo(bx-dy*half,by+dx*half);c.lineTo(bx+dy*half,by-dx*half);
  c.closePath();c.fill();c.restore();
}
function textAt(c,s,x,y,size=16,color='#5a3d23'){c.fillStyle=color;c.font='bold '+size+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
function beam(c,x,y,X,Y,color='#d99b4d',width=16){c.save();c.shadowColor='#653b2350';c.shadowBlur=4;c.shadowOffsetY=4;line(c,x,y,X,Y,'#754524',width+5);c.restore();line(c,x,y,X,Y,color,width);line(c,x,y-2,X,Y-2,'#fff3bd80',Math.max(2,width/5))}
function joint(c,x,y,r=9){c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle='#ca953e';c.fill();c.lineWidth=2;c.strokeStyle='#815b2b';c.stroke();c.beginPath();c.arc(x,y,r/3,0,2*Math.PI);c.fillStyle='#644b2a';c.fill()}
function angleDrawing(c,x,y,L,a,{label='',base=L,col='#62a85c',thin=false}={}){let R=Math.min(L*.45,48),theta=-rad(a);c.beginPath();c.moveTo(x,y);c.arc(x,y,R,0,theta,true);c.closePath();c.fillStyle='#e8b53065';c.fill();c.strokeStyle='#b77f29';c.lineWidth=1.5;c.stroke();beam(c,x,y,x+base,y,'#d39a56',thin?8:15);beam(c,x,y,x+Math.cos(theta)*L,y+Math.sin(theta)*L,col,thin?8:15);joint(c,x,y,thin?5:9);if(label)textAt(c,label,x+Math.cos(theta/2)*(R+20),y+Math.sin(theta/2)*(R+20),15)}
// Clear dual scale and true ray centerlines: the student still reads the angle.
function protractor(c,p,model=null,aligned=false){
 c.save();c.translate(p.x,p.y);c.rotate(rad(p.rot));const r=p.r;
 const face=()=>{c.beginPath();c.arc(0,0,r,Math.PI,2*Math.PI);c.lineTo(-r,0);c.closePath()};
 face();c.fillStyle=model?.polygon?'#f9fcfac4':'#f9fcfaed';c.fill();
 const large=r>=190,medium=r>=135,major=large?20:medium?16:13,mid=large?12:9,minor=large?6:4;
 const outerFont=large?15:medium?12:10,innerFont=large?13:medium?11:9;
 const outerGap=major+(large?14:11),innerGap=outerGap+outerFont+innerFont*.7+5;
 // Show the center of each actual wooden ray through the translucent face.
 if(model){
  const rot=rad(p.rot),dx=model.x-p.x,dy=model.y-p.y;
  const x=dx*Math.cos(rot)+dy*Math.sin(rot),y=-dx*Math.sin(rot)+dy*Math.cos(rot);
  const drawRay=(angle,color)=>{const t=rad(angle-p.rot),L=r*2+Math.hypot(x,y)+20,X=x+Math.cos(t)*L,Y=y+Math.sin(t)*L;
   line(c,x,y,X,Y,'#ffffffd9',5);line(c,x,y,X,Y,color,2.6)};
  c.save();face();c.clip();drawRay(model.startRay??model.base,'#2470a0');drawRay(model.endRay??(model.base-model.a),'#c82b24');c.restore();
 }
 // Thin 1-degree marks, taller 5-degree marks and heavy 10-degree marks.
 face();c.strokeStyle='#254e67';c.lineWidth=2.25;c.stroke();
 for(let a=0;a<=180;a++){
  const t=-rad(a),d=a%10===0?major:a%5===0?mid:minor;
  line(c,Math.cos(t)*(r-d),Math.sin(t)*(r-d),Math.cos(t)*r,Math.sin(t)*r,a%10===0?'#173e57':'#55727f',a%10===0?2:a%5===0?1.25:.7);
 }
 // White outlines keep the scale numbers legible even when the red ray crosses them.
 function scaleLabel(n,t,gap,size,col){
  const x=Math.cos(t)*(r-gap),y=Math.sin(t)*(r-gap)-((n===0||n===180)?8:0);
  c.save();c.translate(x,y);if(model?.polygon)c.rotate(-rad(p.rot));
  c.font='bold '+size+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='#f9fcfa';c.strokeText(String(n),0,0);
  c.fillStyle=col;c.fillText(String(n),0,0);c.restore();
 }
 for(let a=0;a<=180;a+=10){
  const t=-rad(a);scaleLabel(a,t,outerGap,outerFont,'#173e57');
  if(large||a%20===0)scaleLabel(180-a,t,innerGap,innerFont,'#a34b27');
 }
 line(c,-r,0,r,0,'#315c73',1.6);
 if(model&&aligned){
  // Extend a narrow red index across the rim at the genuine geometric crossing;
  // no number is highlighted or printed as the answer.
  const t=rad((model.endRay??(model.base-model.a))-p.rot);
  if(model.a>=0&&model.a<=180){
   line(c,Math.cos(t)*(r-6),Math.sin(t)*(r-6),Math.cos(t)*(r+9),Math.sin(t)*(r+9),'#fff',5);
   line(c,Math.cos(t)*(r-6),Math.sin(t)*(r-6),Math.cos(t)*(r+9),Math.sin(t)*(r+9),'#c82b24',2.7);
  }
 }
 c.beginPath();c.arc(0,0,4.5,0,Math.PI*2);c.fillStyle='#d04f39';c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();c.restore()
}
function polygon(c,w,h,s){let a=s.poly,n=a.length,pts=[];
if(n===3){let L=1, A=rad(a[0]),B=rad(a[1]),C=rad(a[2]),m=Math.sin(B)/Math.sin(C);pts=[[0,0],[L,0],[m*Math.cos(A),-m*Math.sin(A)]]}
else{let f=rad(a[0]),v=0.7;pts=[[0,0],[1,0],[1,-v],[v/Math.tan(f),-v]]}
let xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);let k=Math.min((w-120)/(xmax-xmin),(h-115)/(ymax-ymin));pts=pts.map(([x,y])=>[w/2+(x-(xmin+xmax)/2)*k,h/2+(y-(ymin+ymax)/2)*k]);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle='#f9e1a5';c.fill();pts.forEach(([x,y],i)=>{let [X,Y]=pts[(i+1)%n];beam(c,x,y,X,Y,'#d6a15c',15);joint(c,x,y,8)});let mx=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n;pts.forEach(([x,y],i)=>{let dx=mx-x,dy=my-y,d=Math.hypot(dx,dy);textAt(c,i===s.missing?'?°':a[i]+'°',x+dx/d*35,y+dy/d*35,17,'#583817')})}
const Puzzle={s:null,a:30,attempts:0,hints:0,choice:null,pOn:false,p:null,drag:null,estimate:null,done:false,
start(id){let s=ST.find(x=>x.id===id);if(!s||s.ch>save.unlockedCh)return;this.s=s;selected=s.ch;this.a=s.type==='measure'?s.target:30;this.attempts=0;this.hints=0;this.choice=null;this.pOn=s.type==='measure'&&!s.estimate;this.p=null;this.estimate=null;this.done=false;this.drag=null;$('puzzle-title').textContent=s.id+' '+s.title;$('mission-title').textContent=s.title;$('mission-desc').textContent=s.desc;$('guide-avatar').className='asset '+(s.ch>=7?'wizard':s.ch===3||s.ch===5?'girl':'boy');$('guide-name').textContent=s.ch>=7?'마법사 할아버지':s.ch===3||s.ch===5?'각도 안내자 하나':'건축가 루미';$('hint').hidden=true;$('rotate').hidden=s.type!=='rotate';$('angle-badge').hidden=s.type!=='rotate'||s.hide;$('protractor-btn').hidden=!['rotate','measure'].includes(s.type);$('check').disabled=false;$('check').textContent='완료 / 확인';$('mission-scene').style.backgroundImage='url(assets/region-'+(s.ch-1)+'.webp)';this.panel();go('puzzle');this.badge()},
panel(){const s=this.s;if(s.type==='choice')$('controls').innerHTML=s.options.map((o,i)=>`<button class="choice-btn" onclick="Puzzle.pick(${i})">${o}</button>`).join('');else if(s.type==='rotate')$('controls').innerHTML='<p class="hint">나무 막대의 끝을 드래그하거나 회전 버튼을 눌러 각도를 조절하세요.</p>';else if(s.estimate&&this.estimate===null){$('controls').innerHTML='<label>어림한 각도 (°)<input class="answer-input" id="estimate-input" type="number" inputmode="numeric" min="1" max="180" placeholder="어림값"></label><button class="btn cream wide" style="margin-top:10px" onclick="Puzzle.recordEstimate()">어림값 기록</button>'}else $('controls').innerHTML=(s.estimate?`<p class="hint">나의 어림값: ${this.estimate}°</p>`:'')+'<label>정답 각도 (°)<input class="answer-input" id="answer" type="number" inputmode="numeric" min="0" max="360" placeholder="각도를 입력하세요"></label>';},
recordEstimate(){let t=$('estimate-input')?.value,v=Number(t);if(!t||v<=0||v>180){toast('1°부터 180° 사이의 어림값을 적어 주세요.');return}this.estimate=v;this.pOn=true;this.panel();this.badge();this.draw()},
pick(i){tone();this.choice=i;document.querySelectorAll('.choice-btn').forEach((b,j)=>b.classList.toggle('selected',i===j))},
toggle(){if(this.s.estimate&&this.estimate===null){toast('먼저 눈으로 어림한 값을 기록하세요.');return}this.pOn=!this.pOn;this.badge();this.draw()},
hint(){let s=this.s;if(!s)return;let i=Math.min(this.hints,2);this.hints=Math.min(this.hints+1,3);$('hint').hidden=false;$('hint').textContent='힌트 '+(i+1)+': '+s.hints[i]},
badge(){$('angle-badge').textContent=this.a+'°';$('protractor-btn').textContent=this.pOn?'각도기 숨기기':'각도기'},
rotate(d){if(this.s.type!=='rotate'||this.done)return;this.a=clamp(this.a+d,0,180);tone();this.badge();this.draw()},
geometry(w,h){return {x:w*.5,y:h*.72,L:Math.min(w*.38,h*.5)}},
draw(){let res=canvas('pc'),s=this.s;if(!res||!s)return;let {c,w,h}=res;workbench(c,w,h);let {x,y,L}=this.geometry(w,h);if(s.poly){polygon(c,w,h,s)}
else if(s.visual){let data=s.visual==='same'?[[55,.7,'A'],[55,1,'B']]:s.visual==='compare'?[[40,1,'40°'],[75,.73,'75°'],[55,.86,'55°']]:s.visual==='order'?[[30,1,'30°'],[60,1,'60°'],[90,1,'90°']]:s.visual==='acute'?[[45,1,'직각보다 작은 각']]:[[125,1,'125°']];let gap=w/(data.length+1);data.forEach(([a,f,l],i)=>{let xx=gap*(i+1)-(data.length>1?gap*.23:0),ll=Math.min(gap*.62,h*.42)*f;angleDrawing(c,xx,y,ll,a,{base:ll,col:['#5da88a','#e5ab37','#d47d55'][i%3],thin:data.length>1});textAt(c,l,xx+ll*.22,y+28,14)})}
else if(s.calc){
  const [a,b]=s.calc,rr=Math.min(w*.35,h*.48),t1=rad(-a),theta=rad(-a-b);
  const firstR=Math.min(rr*.45,48),stroke=clamp(rr*.045,3.5,5.5);
  angleDrawing(c,x,y,rr,a,{col:'#5c9e78'});
  // First turn: from the horizontal baseline to the green beam.
  arcArrow(c,x,y,firstR,0,t1,'#28724c',stroke*.78);
  textAt(c,a+'°',x+Math.cos(t1/2)*(firstR+19),y+Math.sin(t1/2)*(firstR+19),15,'#286746');
  // Second turn: add counterclockwise, or subtract clockwise.
  arcArrow(c,x,y,rr*.72,t1,theta,'#bc572c',stroke);
  textAt(c,Math.abs(b)+'°',x+Math.cos((theta+t1)/2)*rr*.88,y+Math.sin((theta+t1)/2)*rr*.88,16,'#a24e24');
  textAt(c,b>0?'같은 방향으로 더 회전':'반대 방향으로 되돌리기',w/2,h*.87,15)
}
else{angleDrawing(c,x,y,L,s.type==='measure'?s.target:this.a,{col:'#d9ae42'});if(s.type==='rotate'){let tx=x+Math.cos(-rad(this.a))*L,ty=y+Math.sin(-rad(this.a))*L;c.beginPath();c.arc(tx,ty,11,0,7);c.fillStyle='#e48f38';c.fill();c.lineWidth=2;c.strokeStyle='#804922';c.stroke()}if(this.pOn){if(!this.p)this.p={x:s.type==='measure'?x-35:x,y:s.type==='measure'?y+20:y,rot:0,r:Math.min(w*.4,h*.46,165),anchorX:x,anchorY:y};if(this.p.anchorX!==x||this.p.anchorY!==y){this.p.x=clamp(this.p.x+x-this.p.anchorX,0,w);this.p.y=clamp(this.p.y+y-this.p.anchorY,0,h);this.p.anchorX=x;this.p.anchorY=y}this.p.r=Math.min(w*.4,h*.46,165);protractor(c,this.p);if(s.type==='measure')textAt(c,'각도기 몸체를 잡아 중심을 맞추세요',w/2,Math.min(h-14,y+38),Math.min(13,w/25))}}
},
check(){let s=this.s;if(this.done)return;let correct=false;if(s.type==='rotate')correct=Math.abs(this.a-s.target)<=(s.hide?10:0);else if(s.type==='choice'){if(this.choice===null){toast('답을 선택해 주세요.');return}correct=this.choice===s.target}else{let val=$('answer')?.value;if(val===undefined||val===''){toast(s.estimate&&this.estimate===null?'먼저 어림값을 기록하세요.':'각도를 입력해 주세요.');return}correct=Number(val)===s.target}
this.attempts++;if(!correct){tone(220,.15);toast('조금 아쉬워요. 각도와 힌트를 다시 확인해 보세요!');return}
this.done=true;success();let n=this.hints===0&&this.attempts===1?3:this.hints<=1?2:1,prev=save.cleared[s.id]?.stars||0;save.cleared[s.id]={stars:Math.max(prev,n),attempts:this.attempts,hints:this.hints};let wood=10,stone=6,crystal=s.n===3?1:0;save.resources.wood+=wood;save.resources.stone+=stone;save.resources.crystal+=crystal;if(s.ch>=save.unlockedCh&&save.unlockedCh<8)save.unlockedCh=s.ch+1;persist();$('clear-stars').textContent='★'.repeat(n)+'☆'.repeat(3-n);$('clear-msg').textContent=s.title+' 미션을 완료했어요!'+(s.hide?' 실제 각도 '+this.a+'° (목표 '+s.target+'°).':s.estimate?' 어림값 '+this.estimate+'°, 측정값 '+s.target+'° (차이 '+Math.abs(this.estimate-s.target)+'°).':'');$('clear-reward').textContent='나무 +10 · 돌 +6'+(crystal?' · 수정 +1':'');$('clear-modal').showModal();},
next(){closeDialog('clear-modal');let i=ST.indexOf(this.s);if(i<ST.length-1)this.start(ST[i+1].id);else go('map')}
};
function point(e,el){let r=el.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height}}
// The entire visible semicircle (including its curved rim and straight base)
// is a drag target. CSS-pixel coordinates match the canvas drawing geometry.
function hitProtractor(pt,pro,padding=8){
  const angle=rad(pro.rot||0),dx=pt.x-pro.x,dy=pt.y-pro.y;
  const x=dx*Math.cos(angle)+dy*Math.sin(angle);
  const y=-dx*Math.sin(angle)+dy*Math.cos(angle);
  return y<=padding && Math.hypot(x,y)<=pro.r+padding;
}
const Builder={sel:'house',remove:false,toggle(){this.remove=!this.remove;this.render()},select(id){tone();this.sel=id;this.remove=false;this.render()},render(){$('remove-btn').textContent=this.remove?'철거 중 · 취소':'철거 모드';$('builder-grid').innerHTML=Array.from({length:18},(_,i)=>`<button aria-label="${i+1}번 땅" class="plot ${save.placed[i]?'':'empty'}" onclick="Builder.tap(${i})">${save.placed[i]?'<i class="asset '+save.placed[i]+'"></i>':''}</button>`).join('');$('building-list').innerHTML=buildings.map(([id,name,w,s,c])=>`<button class="building-item ${this.sel===id&&!this.remove?'selected':''}" onclick="Builder.select('${id}')"><i class="asset ${id}"></i><span><b>${name}</b><small>나무 ${w} · 돌 ${s}${c?' · 수정 '+c:''}</small></span></button>`).join('')},tap(i){if(this.remove){delete save.placed[i];persist();this.render();return}if(save.placed[i]){toast('빈 땅에 설치하거나 먼저 철거하세요.');return}let b=buildings.find(b=>b[0]===this.sel);let [id,name,w,s,c]=b,r=save.resources;if(r.wood<w||r.stone<s||r.crystal<c){toast('자원이 부족해요. 건설 임무를 해결해 보세요.');return}r.wood-=w;r.stone-=s;r.crystal-=c;save.placed[i]=id;success();persist();this.render()}};
const Free={parts:[{id:1,type:'gear',x:.28,y:.42,a:0},{id:2,type:'rod',x:.57,y:.48,a:30}],id:1,nextId:3,drag:false,playing:false,raf:0,add(type){let id=this.nextId++;this.parts.push({id,type,x:.4+Math.random()*.22,y:.34+Math.random()*.25,a:0});this.id=id;tone();this.draw()},rotate(d){let p=this.parts.find(p=>p.id===this.id);if(p){p.a=(p.a+d+360)%360;tone();this.draw()}},delete(){this.parts=this.parts.filter(p=>p.id!==this.id);this.id=null;this.draw()},clear(){this.parts=[];this.id=null;this.draw()},toggle(){this.playing=!this.playing;$('play').textContent=this.playing?'일시 정지':'▶ 작동';if(this.playing)this.loop()},stop(){this.playing=false;cancelAnimationFrame(this.raf);$('play').textContent='▶ 작동'},loop(){if(!this.playing)return;this.parts.forEach(p=>{if(p.type==='gear')p.a=(p.a+1.3)%360});this.draw();this.raf=requestAnimationFrame(()=>this.loop())},draw(){let res=canvas('fc');if(!res)return;let {c,w,h}=res;workbench(c,w,h);this.parts.forEach(p=>{c.save();c.translate(p.x*w,p.y*h);c.rotate(rad(p.a));let selected=p.id===this.id;c.shadowColor='#71462350';c.shadowBlur=5;c.shadowOffsetY=3;c.strokeStyle='#795126';c.lineWidth=3;if(p.type==='rod'){round(c,-51,-10,102,20,7);c.fillStyle='#d69b54';c.fill();c.stroke();line(c,-42,-4,42,-4,'#f6ce8d',3)}else if(p.type==='gear'){c.beginPath();for(let i=0;i<48;i++){let a=i*Math.PI*2/48,r=i%4<2?31:25;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle='#d3a145';c.fill();c.stroke();joint(c,0,0,9)}else if(p.type==='tri'){c.beginPath();c.moveTo(0,-34);c.lineTo(-36,26);c.lineTo(36,26);c.closePath();c.fillStyle='#6eaf63';c.fill();c.stroke()}else{round(c,-28,-28,56,56,5);c.fillStyle='#e3b74d';c.fill();c.stroke()}c.restore();if(selected){c.save();c.strokeStyle='#287eb0';c.lineWidth=2;c.setLineDash([5,4]);c.strokeRect(p.x*w-58,p.y*h-45,116,90);c.restore();textAt(c,p.a+'°',p.x*w,p.y*h+58,14,'#23668c')}})}};
const questions=[['35°는 어떤 각일까요?',['예각','직각','둔각','평각'],0],['90°는 어떤 각일까요?',['예각','직각','둔각','영각'],1],['120°는 어떤 각일까요?',['예각','직각','둔각','평각'],2],['40° + 50° = ?',['80°','90°','100°','110°'],1],['150° - 60° = ?',['80°','90°','100°','70°'],1],['삼각형 세 각의 합은?',['90°','180°','270°','360°'],1],['사각형 네 각의 합은?',['180°','270°','360°','400°'],2]];
const Challenge={timer:null,score:0,cur:null,end:0,start(){this.stop();this.score=0;this.end=Date.now()+60000;$('score').textContent=0;$('time').textContent=60;$('challenge-start').hidden=true;this.next();this.timer=setInterval(()=>{let t=Math.max(0,Math.ceil((this.end-Date.now())/1000));$('time').textContent=t;if(t===0)this.finish()},150)},next(){let pool=questions.filter(q=>q!==this.cur);this.cur=pool[Math.floor(Math.random()*pool.length)];$('question').textContent=this.cur[0];$('options').innerHTML=this.cur[1].map((o,i)=>`<button class="btn cream" onclick="Challenge.pick(${i})">${o}</button>`).join('')},pick(i){if(!this.cur||!this.timer)return;if(Date.now()>=this.end){this.finish();return}if(i===this.cur[2]){this.score+=10;success()}else tone(220,.12);$('score').textContent=this.score;this.next()},finish(){clearInterval(this.timer);this.timer=null;save.bestChallenge=Math.max(save.bestChallenge,this.score);persist();$('question').textContent='도전 완료! '+this.score+'점';$('options').innerHTML='';$('challenge-start').hidden=false;this.cur=null},stop(){clearInterval(this.timer);this.timer=null;this.cur=null;$('challenge-start').hidden=false;$('options').innerHTML='';$('question').textContent='준비됐나요?';$('time').textContent=60}};
new ResizeObserver(()=>{if(current==='puzzle')Puzzle.draw();if(current==='free')Free.draw()}).observe($('app'));
update();

window.__baeumPlayOwnMusic=playMusic;
