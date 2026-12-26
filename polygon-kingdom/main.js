/* 다각형 왕국: 화면과 놀이 */
(function(){
  var G=GEO,SH=G.SH,A=ART,D=document,$=function(i){return D.getElementById(i)},SAVE='polygon-kingdom-1',NS='http://www.w3.org/2000/svg';
  /* 처음에 보이는 방향: 뾰족한 쪽이 위 */
  var UP={tri:180,trap:180,pen:180,rpen:180};function upR(s){return UP[s]||0}
  function newK(){return{t:[{s:'hex',r:0,x:0,y:0,k:1,v:0}],left:15,res:0,lv:0,tray:[{s:'sq',r:0},{s:'tri',r:180},{s:'rh',r:0}],ord:[],oc:0,gar:[],n:0}}
  /* 번호마다 따로 저장한다. 번호를 고르지 않으면 예전 자리(번호 없음)를 쓴다 */
  var NUM='',S=null;try{NUM=localStorage.getItem('polygon-kingdom-num')||''}catch(e){}
  function key(){return SAVE+(NUM?'-n'+NUM:'')}
  function load(){S=null;try{S=JSON.parse(localStorage.getItem(key()))}catch(e){}if(!S||!S.k)S={k:newK()};/* 나타나는 때(a)는 게임을 켠 뒤의 시간이라 다시 열면 지운다. 남아 있으면 건물이 한참 안 보인다 */[S.k.t,S.k.gar].forEach(function(L){(L||[]).forEach(function(t){delete t.a})});
    [['star',{}],['art',{}],['seen',{}],['st',{}],['fnd',{}],['lr',{}],['ex',{}],['works',[]],['free',[]],['xp',0]].forEach(function(d){if(S[d[0]]==null)S[d[0]]=d[1]});var K=S.k;K.sp=K.sp||[];K.ch=K.ch||{swap:0,lamp:0}}
  load();
  function save(){try{localStorage.setItem(key(),JSON.stringify(S))}catch(e){}}

  function done(i){return!!(S.st[i]&&S.st[i].d)}
  function hasStar(ch){return PUZ.some(function(q){return q.ch===ch&&S.star[q.id]})}
  function openS(i){return i===1||S.all||done(i-1)||done(i)||(i===5&&hasStar(6))||(i===6&&hasStar(7))}
  function found(s,i){if(!S.fnd[s])S.fnd[s]=i}
  /* 경험치 50마다 왕국 타일 3개 */
  function addXp(n){var a=Math.floor(S.xp/50);S.xp+=n;var b=Math.floor(S.xp/50)-a;if(b>0)S.k.left+=b*3;return b*3}
  /* ---------- 소리 ---------- */
  var ac=null;function snd(f,t,d,type,v){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+(t||0);o.type=type||'triangle';o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.16,n+.01);g.gain.exponentialRampToValueAtTime(.001,n+(d||.18));o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+(d||.18)+.02)}catch(e){}}
  var FX={pick:function(){snd(420,0,.08)},turn:function(){snd(520,0,.06,'square',.05)},put:function(m){snd(196,0,.12,'triangle',.3);for(var i=0;i<(m||1);i++)snd(523*Math.pow(1.122,i*2),.05+i*.07,.16)},bad:function(){snd(180,0,.16,'square',.07);snd(140,.1,.2,'square',.07)},star:function(i){snd([659,784,1047][i||0],0,.35,'triangle',.22)},gar:function(){[784,988,1175].forEach(function(f,i){snd(f,.12+i*.08,.3,'sine',.14)})},up:function(){[523,659,784,1047].forEach(function(f,i){snd(f,i*.11,.35,'triangle',.2)})}};

  /* ---------- 화면 바탕 ---------- */
  var bg=$('bg'),fx=$('fx'),c=bg.getContext('2d'),f=fx.getContext('2d'),WW=0,HH=0,DPR=1,scr='title',now=0;
  var cam={x:0,y:0,z:70},goal=null,free=false,parts=[],pops=[];
  function svg(d,w,x){return'<svg viewBox="0 0 24 24" width="'+(w||28)+'" height="'+(w||28)+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/>'+(x||'')+'</svg>'}
  function star(on,w){return'<svg viewBox="0 0 24 24" width="'+(w||24)+'" height="'+(w||24)+'" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.5 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="'+(on?'#f8c33a':'#fff')+'" stroke="#43294a" stroke-width="2" stroke-linejoin="round"/></svg>'}
  var BACK=svg('M15 5l-7 7 7 7');$('back').innerHTML=BACK;D.querySelector('[data-home]').innerHTML=BACK;
  $('rot').innerHTML=svg('M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5',38)+'돌리기';$('undo').innerHTML=svg('M8 5L4 9l4 4M4 9h10a5 5 0 0 1 0 10H9',26)+'되돌리기';$('undo').style.fontSize='14px';
  $('bDex').innerHTML=svg('M4 5.5c3-1.4 5.500-1 8 .8 2.500-1.800 5-2.200 8-.8V19c-3-1.200-5.500-1-8 .8-2.500-1.800-5-2-8-.8zM12 6.300v13.500',26)+'도감';$('bHint').innerHTML=svg('M9 18h6M10 21h4M8.500 15c-2-1.400-3-3.200-3-5.500a6.500 6.500 0 0 1 13 0c0 2.300-1 4.100-3 5.500z',26)+'힌트';$('bFit').innerHTML=svg('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',26)+'한눈에';

  function size(){DPR=Math.min(2,window.devicePixelRatio||1);WW=innerWidth;HH=innerHeight;[bg,fx].forEach(function(q){q.width=WW*DPR;q.height=HH*DPR});if(scr==='map')drawMap();if(scr==='stg'&&Q&&Q.size)Q.size();if(scr==='puz'||scr==='king'){tray();fit(true)}if(scr==='title')titleCam()}
  function area(){var tr=$('tray').getBoundingClientRect(),t=62,pt=WW<HH;return{l:pt?14:84,r:WW-(pt?14:108),t:t+(scr==='king'&&pt?70:6),b:(tr.top||HH)-(pt&&scr==='puz'?150:16)}}
  function fit(jump){if(scr!=='king'&&scr!=='puz')return;var a=area(),b=scr==='puz'&&Z.free?(WW<HH?[-2.4,-3,2.4,3]:[-4,-2.6,4,2.6]):G.box(scr==='puz'?Z.T:S.k.t),m=scr==='king'?1.5:.15,w=b[2]-b[0]+m*2,h=b[3]-b[1]+m*2,z=Math.min((a.r-a.l)/w,(a.b-a.t)/h);z=scr==='puz'?Math.min(z,130):Math.max(30,Math.min(z,84));
    goal={x:(b[0]+b[2])/2,y:(b[1]+b[3])/2,z:z,cx:(a.l+a.r)/2,cy:(a.t+a.b)/2};if(jump){cam=Object.assign({},goal);goal=null}free=false}
  function sx(x){return(x-cam.x)*cam.z+cam.cx}function sy(y){return(y-cam.y)*cam.z+cam.cy}
  function wx(x){return(x-cam.cx)/cam.z+cam.x}function wy(y){return(y-cam.cy)/cam.z+cam.y}
  function burst(x,y,n,col,sp){for(var i=0;i<n;i++){var a=Math.random()*7,v=(sp||3)*(0.4+Math.random());parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:1,c:col||['#f8c33a','#e2574c','#5fb0e8','#8fcf74','#f3a3c4'][i%5],r:3+Math.random()*4,q:Math.random()*6})}}
  function say(x,y,t,col){pops.push({x:x,y:y,t:t,c:col||'#fff',a:now})}

  /* 양피지 지도 무늬 */
  var paper=null;function parchment(){if(!paper){paper=D.createElement('canvas');paper.width=paper.height=420;var q=paper.getContext('2d'),r=A.rng(33);q.fillStyle='#ead9b0';q.fillRect(0,0,420,420);q.strokeStyle='#d2bb86';q.lineWidth=2.4;q.lineCap=q.lineJoin='round';
      function at(x,y,fn){q.save();q.translate(x,y);fn();q.restore()}
      [[70,90],[290,60],[180,250],[350,300],[60,340]].forEach(function(p,i){at(p[0],p[1],function(){q.beginPath();if(i%2===0){q.moveTo(-30,18);q.lineTo(-8,-18);q.lineTo(8,8);q.lineTo(20,-8);q.lineTo(38,18);q.moveTo(-8,-18);q.lineTo(-4,2)}else for(var j=0;j<3;j++){q.moveTo(j*20-22,14);q.lineTo(j*20-22,2);q.arc(j*20-22,-6,8,Math.PI/2,Math.PI*2.5)}q.stroke()})});
      for(var i=0;i<26;i++){var x=r()*400+10,y=r()*400+10;q.beginPath();q.moveTo(x,y);q.lineTo(x+4,y-6);q.lineTo(x+8,y);q.stroke()}}
    return paper}
  function backPaper(){if(scr==='title'&&A.IM.home){c.setTransform(DPR,0,0,DPR,0,0);var pt=WW<HH;if(pt){c.fillStyle='#8fc7ea';c.fillRect(0,0,WW,HH);c.save();c.translate(0,HH*.06);A.bg(c,'home',WW,HH,.765,.5);c.restore()}else A.bg(c,'home',WW,HH,.5,.45);return}
    if(A.IM.grass){var u=cam.z/80,g=c.createPattern(A.IM.grass,'repeat');g.setTransform(new DOMMatrix([u,0,0,u,cam.cx-cam.x*cam.z,cam.cy-cam.y*cam.z]));c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=g;c.fillRect(0,0,WW,HH);return}
    var z=cam.z/70,p=c.createPattern(parchment(),'repeat');p.setTransform(new DOMMatrix([z,0,0,z,cam.cx-cam.x*cam.z,cam.cy-cam.y*cam.z]));c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=p;c.fillRect(0,0,WW,HH)}
  function world(q){q.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(cam.cx-cam.x*cam.z),DPR*(cam.cy-cam.y*cam.z))}
  function ease(t){return t<0?0:t>1?1:1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2)}

  /* 왕국 그리기 */
  function drawK(K){var L=K.t.slice().sort(function(a,b){return a.y-b.y}),vis=L.filter(function(t){var x=sx(t.x),y=sy(t.y),m=cam.z*2.4;return x>-m&&x<WW+m&&y>-m&&y<HH+m});
    world(c);c.save();c.globalAlpha=.16;c.fillStyle='#43294a';vis.forEach(function(t){A.P(c,G.verts(t).map(function(p){return[p[0]+.1,p[1]+.24]}));c.fill()});c.restore();
    vis.forEach(function(t){A.tileBase(c,t,cam.z);if(t.dg)lampLines(c,t)});
    if(K===S.k&&drag&&drag.on){var F=KB.free;c.lineCap='round';F.forEach(function(s){c.beginPath();c.moveTo(s.a[0],s.a[1]);c.lineTo(s.b[0],s.b[1]);c.lineWidth=.07;c.strokeStyle='rgba(255,255,255,'+(.55+.3*Math.sin(now*5))+')';c.stroke()})}
    if(K===S.k&&lamp)lampDots();
    K.gar.forEach(function(g,i){var a=g.a?ease((now-g.a)*2.2):1;A.garden(c,g[0],g[1],cam.z,i,a)});
    vis.forEach(function(t){var a=t.a!=null?(now-t.a)*2.4:1;if(a<0)return;A.building(c,t,cam.z,now,a<1?Math.max(.01,ease(a)):null)})}

  /* ---------- 자동으로 지은 왕국(첫 화면) ---------- */
  function auto(n,seed,list){var r=A.rng(seed),K={t:[{s:'hex',r:0,x:0,y:0,k:3,v:0}],gar:[]},B=board(K.t);
    for(var i=0;i<n;i++){var s=list[Math.floor(r()*list.length)],best=null,bs=-1e9;B.free.forEach(function(g){SH[s].u.forEach(function(u,j){if(SH[s].reg&&j)return;var t=G.attach(s,j,g),sc=-Math.hypot(t.x*.8,t.y)*.9+r()*.3;if(!B.ok(t))return;sc+=B.touch(t).length*1.3+B.full(t).length*1.5;if(sc>bs){bs=sc;best=t}})});
      if(best){best.v=Math.floor(r()*4);best.k=1;K.gar=K.gar.concat(B.full(best));K.t.push(best);B.add(best);B.grow(best)}}
    return K}
  /* 놓인 타일들의 이웃과 빈 변 */
  function board(T){var B={T:[],free:[],adj:[]};
    B.touch=function(t){var o=[];G.segs(t).forEach(function(s){for(var i=0;i<B.free.length;i++){var g=B.free[i];if(G.near(g.a,s.b)&&G.near(g.b,s.a)){o.push(g);break}}});return o};
    B.ok=function(t){return!B.T.some(function(q){return G.over(q,t)>.02})};
    B.full=function(t){var S1=SH[t.s];return G.units(t).filter(function(p,i){var a=S1.u[i]['in'];if(a>179)a=180;B.T.forEach(function(q){if(q===t||Math.hypot(q.x-p[0],q.y-p[1])>SH[q.s].rad+.05)return;G.units(q).forEach(function(w,j){if(G.near(w,p))a+=SH[q.s].u[j]['in']})});return a>359.5&&a<360.5})};
    B.add=function(t){var m=B.touch(t),i=B.T.length;B.T.push(t);B.adj.push([]);m.forEach(function(g){var j=B.T.indexOf(g.o);if(B.adj[i].indexOf(j)<0){B.adj[i].push(j);B.adj[j].push(i)}B.free.splice(B.free.indexOf(g),1)});G.segs(t).forEach(function(s){if(!m.some(function(g){return G.near(g.a,s.b)&&G.near(g.b,s.a)})){s.o=t;B.free.push(s)}});return m};
    B.clus=function(t){var n=SH[t.s].n,o=[B.T.indexOf(t)];for(var i=0;i<o.length;i++)B.adj[o[i]].forEach(function(j){if(o.indexOf(j)<0&&SH[B.T[j].s].n===n)o.push(j)});return o.map(function(i){return B.T[i]})};
    B.grow=function(t){var C=B.clus(t),k=C.length>=6?3:C.length>=3?2:1,up=[];C.forEach(function(q){if((q.k||1)<k){q.k=k;up.push(q)}});return{n:C.length,up:up}};
    T.forEach(B.add);return B}
  var demo=null;function titleCam(){demo=demo||auto(46,12,['tri','tri','sq','sq','tri','rh','trap','pen','hex','lhex','sq','tri']);var pt=WW<HH;var b=G.box(demo.t),w=b[2]-b[0],h=b[3]-b[1];cam={x:(b[0]+b[2])/2,y:(b[1]+b[3])/2,z:pt?Math.max(WW*1.04/w,HH*.42/h):Math.max(WW*.56/w,HH*.86/h),cx:pt?WW/2:HH<470?WW*.72:WW*.71,cy:pt?HH*.45:HH*.53};goal=null}

  /* ==================== 왕국 넓히기 ==================== */
  var KB=null,sel=0,snap0=null,LV=[['빈터',0],['작은 마을',20],['큰 마을',80],['성 마을',180],['도시',320],['다각형 왕국',500]];
  var NEW=[['tri','sq','hex','rh'],['trap','pen'],['lhex','rpen'],['hep'],['oct'],[]],WT={tri:5,sq:5,rh:3,trap:3,pen:3,hex:3,lhex:2,rpen:1,hep:1.4,oct:1.4};
  function avail(){var o=[];for(var i=0;i<=S.k.lv;i++)o=o.concat(NEW[i]);return o}
  function fits(o,s){var q=SH[s];return o.k==='n'||o.k==='v'||o.k==='cl'?q.n===o.n:o.k==='reg'?q.reg:o.k==='irr'?!q.reg:o.k==='nb'?q.n===o.n||q.n===o.m:true}
  function draw(){var L=avail(),w=L.map(function(s){return WT[s]*(S.k.ord.some(function(o){return/n|v|cl|irr|nb/.test(o.k)&&o.k!=='reg'&&fits(o,s)})?2.2:1)}),z=w.reduce(function(a,b){return a+b},0)*Math.random();for(var i=0;i<L.length;i++){z-=w[i];if(z<=0)return{s:L[i],r:upR(L[i])}}return{s:'tri',r:180}}
  /* 주문. ev는 방금 놓은 타일에서 일어난 일 */
  function pickN(){var o={};avail().forEach(function(s){if(s!=='rpen')o[SH[s].n]=1});o=Object.keys(o).map(Number);return o[Math.floor(Math.random()*o.length)]}
  function mkOrd(){var K=S.k,i=K.oc++,o,n=pickN(),big=n>4,kinds=['n','gar','cl','reg','touch','v','nb','irr'];
    if(i===0)o={k:'n',n:4,g:3};else if(i===1)o={k:'gar',g:1};
    else for(var tr=0;tr<20;tr++){var k=kinds[Math.floor(Math.random()*8)];if(K.ord.some(function(q){return q.k===k}))continue;
      o=k==='n'?{k:k,n:n,g:big?2:3}:k==='v'?{k:k,n:n,g:big?2:3}:k==='gar'?{k:k,g:2+(K.lv>1?1:0)}:k==='cl'?{k:k,n:n>6?4:n,g:n>4?3:4,one:1}:k==='reg'?{k:k,g:4}:k==='irr'?{k:k,g:3}:k==='touch'?{k:k,m:K.lv>1?3:2,g:2}:{k:k,n:3,m:Math.random()<.5?6:4,g:2};break}
    o=o||{k:'reg',g:4};o.d=0;return o}
  function ordT(o){return o.k==='n'?'변이 <b>'+o.n+'개</b>인 타일 놓기':o.k==='v'?'꼭짓점이 <b>'+o.n+'개</b>인 타일 놓기':o.k==='gar'?'꼭짓점 둘레를 <b>빈틈없이</b> 채워 꽃밭 만들기':o.k==='cl'?'<b>'+G.KO[o.n]+'</b>끼리 '+o.g+'개 이어 붙이기':o.k==='reg'?'<b>정다각형</b> 타일 놓기':o.k==='irr'?'<b>정다각형이 아닌</b> 타일 놓기':o.k==='touch'?'한 번에 변 <b>'+o.m+'개</b> 맞닿게 놓기':'<b>'+G.KO[o.n]+'</b>과 <b>'+G.KO[o.m]+'</b>의 변을 맞대기'}
  function hudK(){var K=S.k,a=LV[K.lv],b=LV[K.lv+1];$('tl').innerHTML='<span style="white-space:nowrap">'+a[0]+'</span>'+(b?'<span class="bar"><i style="width:'+Math.min(100,(K.res-a[1])/(b[1]-a[1])*100)+'%"></i></span>':'')+'<span style="white-space:nowrap">주민 '+K.res+(b?'/'+b[1]:'')+'</span>';
    $('ord').innerHTML=K.ord.map(function(o,i){var dt='';for(var j=0;j<o.g;j++)dt+='<i class="'+(j<o.d?'on':'')+'"></i>';return'<div class="od" id="od'+i+'">'+ordT(o)+'<span class="dt">'+dt+'</span></div>'}).join('');$('undo').disabled=!snap0;$('bDex').hidden=done(2);[['bSwap','swap',2],['bLamp','lamp',4]].forEach(function(q){var e=$(q[0]);e.hidden=!done(q[2]);e.disabled=!K.ch[q[1]];e.querySelector('em').textContent=K.ch[q[1]]});$('bLamp').classList.toggle('sel',!!lamp)}
  function openK(){scr='king';show('play');KB=board(S.k.t);snap0=null;lamp=null;while(S.k.tray.length<(done(5)?4:3))S.k.tray.push(draw());if(done(9))S.k.t[0].k=3;while(S.k.ord.length<2)S.k.ord.push(mkOrd());$('bHint').hidden=true;$('bFit').hidden=false;$('bDone').hidden=true;sel=0;hudK();tray();fit(true);tipK();checkOut()}
  function tipK(){var n=S.k.n;tip(n===0?'아래 타일을 끌어서 반짝이는 변에 붙여요':n===1?'모양이 안 맞으면 [돌리기]를 눌러요':n===2?'왼쪽 위 주문을 해내면 타일을 더 받아요':'')}
  function checkOut(){if(scr!=='king'||S.k.left>0||S.k.sp.length)return false;modal('<h2>타일을 다 썼어요!</h2><p>왕국 지도에서 임무를 해내면 새 타일을 받아요.</p><div class="row"><button class="b red pulse" data-a="map">왕국 지도로</button><button class="b" data-a="new">새 땅에서 시작</button><button class="b" data-a="x">왕국 구경하기</button></div>',{map:openMap,'new':askNew});return true}
  function askNew(){modal('<h2>새 땅에서 시작할까요?</h2><p>지금 왕국은 지워지고 되돌릴 수 없어요.<br>지도의 별과 기록은 그대로 있어요.</p><div class="row"><button class="b red" data-a="x">아니요</button><button class="b" data-a="y">네, 새로 할래요</button></div>',{y:function(){var o=S.k;S.k=newK();S.k.ch=o.ch;S.k.sp=[];for(var i=1;i<10;i++)if(done(i)&&i!==9)S.k.sp.push(i);save();openK()}})}
  /* 손에 든 타일이 붙을 자리 */
  function snapK(s,r,x,y){var R=SH[s].rad+1,best=null,bad=null,tw=null;KB.free.forEach(function(g){if(Math.hypot(g.mx-x,g.my-y)>R)return;SH[s].u.forEach(function(u,i){var t=G.attach(s,i,g),d=Math.hypot(t.x-x,t.y-y),dr=Math.abs(G.norm(t.r-r));if(SH[s].reg)dr=Math.min(dr%SH[s].sym,SH[s].sym-dr%SH[s].sym);
        if(d>.95)return;if(dr>16){if(d<.7&&(!tw||d<tw.d)&&KB.ok(t))tw={t:t,d:d};return}
        if(best&&d>=best.d-1e-4)return;if(KB.ok(t))best={t:t,d:d};else if(!bad||d<bad.d)bad={t:t,d:d}})});
    return best?{t:best.t,ok:1}:bad&&!tw?{t:bad.t}:tw?{tw:1}:null}
  function placeK(i,t){var K=S.k,sp=i>=K.tray.length;snap0=JSON.stringify([K,S.seen]);lamp=null;t.v=Math.floor(Math.random()*4);t.k=1;t.a=now;if(sp){t.lm=K.sp.shift()}K.t.push(t);K.n++;if(!sp)K.left--;found(t.s,'왕국 넓히기');S.seen[t.s]=(S.seen[t.s]||0)+1;
    var ful=KB.full(t),m=KB.add(t),gr=KB.grow(t),X=sx(t.x),Y=sy(t.y),rg=done(3)&&SH[t.s].reg?m.filter(function(g){return SH[g.o.s].reg}).length:0,pt=1+m.length+gr.up.length*2+ful.length*(done(6)?5:3)+rg+(sp?10:0),nb=m.map(function(g){return SH[g.o.s].n}),n=SH[t.s].n;
    ful.forEach(function(p,j){p.a=now+.25+j*.15;K.gar.push(p);burst(sx(p[0]),sy(p[1]),12,null,2.5)});gr.up.forEach(function(q,j){if(q!==t)q.a=now+.2+j*.06});
    K.res+=pt;FX.put(m.length);if(ful.length)FX.gar();if(gr.up.length)setTimeout(FX.up,250);burst(X,Y,8,A.COL[n][1]);say(X,Y-cam.z*.9,'주민 +'+pt);
    if(ful.length)say(X,Y-cam.z*.9-34,ful.length>1?'꽃밭 '+ful.length+'곳!':'빈틈없이 꽃밭!','#ffd9f0');else if(sp)say(X,Y-cam.z*.9-34,STG[t.lm-1].b+' 완성!','#ffe58a');else if(rg)say(X,Y-cam.z*.9-34,'정다각형끼리! +'+rg,'#d5c8fa');else if(gr.up.length)say(X,Y-cam.z*.9-34,G.KO[n]+' '+gr.n+'개! 건물이 커졌어요','#ffe58a');
    var dn=[];K.ord.forEach(function(o,j){var a=o.k==='gar'?ful.length:o.k==='touch'?+(m.length>=o.m):o.k==='nb'?(n===o.n?nb.filter(function(q){return q===o.m}).length:n===o.m?nb.filter(function(q){return q===o.n}).length:0):o.k==='cl'?0:+fits(o,t.s);
      if(o.k==='cl'){if(n===o.n)o.d=Math.max(o.d,Math.min(o.g,gr.n))}else o.d=Math.min(o.g,o.d+a);if(o.d>=o.g)dn.push(j)});
    if(!sp)K.tray[i]=draw();else{i=0;sel=0}if(!K.tray.some(function(q){return K.ord.some(function(o){return o.d<o.g&&fits(o,q.s)})})){var o=K.ord[0],L=avail().filter(function(s){return fits(o,s)});if(L.length){var ns=L[Math.floor(Math.random()*L.length)];K.tray[i]={s:ns,r:upR(ns)}}}
    hudK();if(dn.length){var gv=S.st[8]&&S.st[8].d?4:3;K.left+=gv*dn.length;K.ch.swap=Math.min(5,K.ch.swap+dn.length);K.ch.lamp=Math.min(5,K.ch.lamp+dn.length);dn.forEach(function(j){var e=$('od'+j);if(e)e.classList.add('done')});setTimeout(FX.up,300);say(WW/2,HH*.24,'주문 완성! 타일 +'+gv*dn.length,'#ffe58a');dn.forEach(function(j){K.ord[j]={k:'_'}});dn.forEach(function(j){K.ord[j]=mkOrd()});setTimeout(function(){if(scr==='king')hudK()},800)}
    var up=0;while(K.lv<LV.length-1&&K.res>=LV[K.lv+1][1]){K.lv++;K.left+=5;up=1}
    save();tray();tipK();if(!free)fit();
    if(up)setTimeout(function lu(){if(scr!=='king')return;if(drag){setTimeout(lu,250);return}hudK();levelUp()},900);else if(K.left<=0)setTimeout(checkOut,1200)}
  function levelUp(){var K=S.k,N=NEW[K.lv]||[];FX.up();burst(WW/2,HH*.35,60,null,7);modal('<h2>'+LV[K.lv][0]+'이 되었어요!</h2><p>타일 5개를 받았어요.'+(N.length?' 새 타일도 나와요.':' 왕국을 모두 되찾았어요!')+'</p><div class="row">'+N.map(function(s){return'<div><canvas data-ic="'+s+'"></canvas>'+(SH[s].name)+(SH[s].reg?'<br>정다각형':'')+'</div>'}).join('')+'</div><button class="b red" data-a="x">계속 넓히기</button>',{},function(){checkOut()})}
  function undo(){if(scr==='king'){if(!snap0)return;var o=JSON.parse(snap0);S.k=o[0];S.seen=o[1];S.k.t.forEach(function(t){delete t.a});KB=board(S.k.t);snap0=null;save();hudK();tray();FX.pick();fit()}
    else if(Z&&Z.h.length&&!Z.end){Z.P=JSON.parse(Z.h.pop());Z.pk=-1;Z.gh=null;FX.pick();hudP();tray()}}

  /* ---------- 배운 기술: 타일 바꾸기(변의 수), 대각선 등불 ---------- */
  var lamp=null;
  function swapT(){if(!S.k.ch.swap)return;var ns=[];avail().forEach(function(s){if(ns.indexOf(SH[s].n)<0)ns.push(SH[s].n)});ns.sort();if(sel>=S.k.tray.length)sel=0;var act={};ns.forEach(function(n){act['n'+n]=function(){var L=avail().filter(function(s){return SH[s].n===n}),q=L[Math.floor(Math.random()*L.length)];S.k.tray[sel]={s:q,r:upR(q)};S.k.ch.swap--;FX.up();save();hudK();tray()}});
    modal('<h2>타일 바꾸기</h2><p>고른 타일을 변이 몇 개인 타일로 바꿀까요?</p><div class="row">'+ns.map(function(n){return'<button class="b" data-a="n'+n+'" style="background:'+A.COL[n][1]+'">변 '+n+'개</button>'}).join('')+'</div><button class="b" data-a="x">그만두기</button>',act)}
  function lampGo(){if(lamp){lamp=null;tip('')}else if(S.k.ch.lamp){lamp={};tip('이웃하지 않는 두 꼭짓점을 차례로 눌러 등불 줄을 달아요')}hudK()}
  function lampLines(q,t){var v=G.verts(t);t.dg.forEach(function(d,k){var a=v[d[0]],b=v[d[1]];q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.lineCap='round';q.lineWidth=.075;q.strokeStyle='#43294a';q.stroke();q.lineWidth=.03;q.strokeStyle='#ffe58a';q.stroke();var n=Math.max(2,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])*3.2));for(var i=1;i<n;i++){q.beginPath();q.arc(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,.052,0,7);q.fillStyle=Math.sin(now*3+i*2+k)>-.2?'#ffd34a':'#ff9d3b';q.fill();q.lineWidth=.018;q.strokeStyle='#43294a';q.stroke()}})}
  function lampDots(){KB.T.forEach(function(t){if(SH[t.s].n<4)return;G.verts(t).forEach(function(p){var on=lamp.p&&G.near(lamp.p,p);A.circ(c,p[0],p[1],on?.15:.09,on?'#d9443c':'#fff',.035)})})}
  function lampTap(x,y){var b=null,bd=Math.max(.32,26/cam.z);KB.T.forEach(function(t){if(SH[t.s].n<4)return;G.verts(t).forEach(function(p){var d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=p}})});if(!b){lamp.p=null;return}FX.pick();if(!lamp.p||G.near(lamp.p,b)){lamp.p=b;return}
    var p=lamp.p,ok=null,side=false,had=false;lamp.p=null;KB.T.forEach(function(t){var v=G.verts(t),i=v.findIndex(function(q){return G.near(q,p)}),j=v.findIndex(function(q){return G.near(q,b)}),n=v.length;if(i<0||j<0)return;if((i+1)%n===j||(j+1)%n===i){side=true;return}var a=Math.min(i,j),z=Math.max(i,j);if((t.dg||[]).some(function(d){return d[0]===a&&d[1]===z}))had=true;else ok=[t,a,z]});
    if(!ok){FX.bad();tip(had?'이미 등불을 단 대각선이에요':side?'이웃한 꼭짓점을 이으면 변이에요. 이웃하지 않는 꼭짓점을 찾아요':'한 도형 안에 있는 두 꼭짓점을 이어요',3000,1);return}
    snap0=JSON.stringify([S.k,S.seen]);var t=ok[0];t.dg=(t.dg||[]).concat([[ok[1],ok[2]]]);S.k.ch.lamp--;S.k.res+=4;FX.gar();burst(sx(t.x),sy(t.y),16,'#ffd34a',3);say(sx(t.x),sy(t.y)-30,'대각선 등불! 주민 +4','#ffe58a');tip('');if(!S.k.ch.lamp)lamp=null;save();hudK()}

  /* ==================== 건축 퍼즐 ==================== */
  var Z=null;
  function openP(i){openQ(PUZ[i],i)}
  function openQ(q,i,cb){scr='puz';Z={i:i,q:q,cb:cb,free:!!q.free,T:q.T||[],out:q.T?G.outline(q.T):[],P:[],h:[],miss:0,hn:0,pk:-1,ks:Object.keys(q.p),rot:Object.assign({},UP),end:0,gh:null,flash:null};Z.area=Z.T.reduce(function(a,t){return a+SH[t.s].area},0);Z.pts=G.uniq([].concat.apply([],(q.line?q.T.map(G.units):[Z.out.map(function(s){return s.a})])));
    show('play');$('ord').innerHTML='';$('bHint').hidden=Z.free;$('bFit').hidden=$('bSwap').hidden=$('bLamp').hidden=true;$('bDex').hidden=false;$('bDone').hidden=!Z.free;sel=0;hudP();tray();fit(true);
    tip(Z.free?'조각을 이어 붙여 나만의 모양을 만들어요':i===0?'조각을 끌어다 하얀 선 안에 넣어요':q.id==='tower'?'이제 안쪽 선이 없어요. 어떤 조각이 들어갈까요?':Object.keys(q.p).some(function(k){return q.p[k]<20})?'조각 수가 정해져 있어요. 아껴서 써요':'',4500)}
  function openFree(){openQ({id:'free',t:'자유 조립',ch:6,free:1,p:{tri:99,sq:99,rh:99,trap:99,pen:99,hex:99}},-1)}
  function doneFree(){if(Z.P.length<3){tip('조각을 3개 이상 이어 붙여요',2500);return}var P=Z.P.map(function(t){return{s:t.s,r:t.r,x:+t.x.toFixed(3),y:+t.y.toFixed(3)}}),first=S.free.length<3;S.free.unshift(P);S.free=S.free.slice(0,6);if(first)addXp(10);save();FX.up();burst(WW/2,HH*.35,50,null,7);
    modal('<h2>나만의 모양 완성!</h2><canvas id="mine"></canvas>'+cntHtml(P)+'<p>친구에게 무엇을 만들었는지 이야기해 봐요.</p><div class="row"><button class="b red" data-a="x">공방으로</button><button class="b gold" data-a="re">하나 더 만들기</button></div>',{re:openFree},function(){openSub(6)});mini($('mine'),P,Math.min(260,WW-90),Math.min(190,HH*.34))}
  function cntHtml(P){var by={},rg=0;P.forEach(function(t){by[SH[t.s].n]=(by[SH[t.s].n]||0)+1;if(SH[t.s].reg)rg++});return'<div class="fact">'+Object.keys(by).map(function(n){return'<span style="background:'+A.COL[n][1]+'">'+G.KO[n]+' '+by[n]+'개</span>'}).join('')+'<span>정다각형 '+rg+'개</span></div>'}
  function hudP(){var q=Z.q;$('undo').disabled=!Z.h.length;if(Z.free){$('tl').innerHTML='<span>자유 조립</span>';$('ord').innerHTML=Z.P.length?'<div class="od">조각 <b>'+Z.P.length+'개</b></div>':'';return}var o=COND(q.c,Z.P);$('tl').innerHTML='<span>'+q.t+'</span>';$('ord').innerHTML='<div class="od">'+star(Z.P.length&&o[2]&&(q.c.min||Z.P.length>0),20).replace('<svg','<svg style="vertical-align:-3px;margin-right:4px"')+q.say+(q.c.only?'':' <b>'+o[0]+'/'+o[1]+'</b>')+'</div>';$('undo').disabled=!Z.h.length}
  function cntP(s){return Z.q.p[s]-Z.P.filter(function(t){return t.s===s}).length}
  function okP(t,skip){return(Z.free||G.inside(t,Z.T))&&!Z.P.some(function(q){return q!==skip&&G.over(q,t)>.012})}
  function snapP(s,r,x,y,skip){var t0={s:s,r:r,x:x,y:y},V=G.units(t0),an=Z.pts.slice(),C=[],rad=SH[s].rad;Z.P.forEach(function(q){if(q!==skip)G.units(q).forEach(function(p){an.push(p)})});
    an.forEach(function(a){if(Math.hypot(a[0]-x,a[1]-y)>rad+.6)return;V.forEach(function(v){var d=Math.hypot(a[0]-v[0],a[1]-v[1]);if(d<.55)C.push([d,a[0]-v[0],a[1]-v[1]])})});
    C.sort(function(a,b){return a[0]-b[0]});var first=null;for(var i=0;i<C.length&&i<60;i++){var t={s:s,r:r,x:x+C[i][1],y:y+C[i][2]};first=first||t;if(okP(t,skip))return{t:t,ok:1}}
    if(okP(t0,skip))return{t:t0,ok:1};return{t:first||t0}}
  function putP(s,r,x,y,old){var o=snapP(s,r,x,y,old);
    if(o.ok){Z.h.push(JSON.stringify(old?Z.P0:Z.P));if(old)Z.P.splice(Z.P.indexOf(old),1);o.t.a=now;Z.P.push(o.t);S.seen[s]=(S.seen[s]||0)+1;found(s,Z.q.t);Z.pk=-1;Z.gh=null;FX.put(1);burst(sx(o.t.x),sy(o.t.y),7,A.COL[SH[s].n][1]);hudP();tray();tip('');check();return true}
    var t=o.t,v=G.verts(t),ins=Z.T.reduce(function(a,q){var k=G.clip(v,G.verts(q));return a+(k.length>2?G.area(k):0)},0);
    if(!Z.free&&ins<SH[s].area*.2)return false; /* 바깥에 놓음: 그냥 돌려놓기 */
    var ov=[];Z.P.forEach(function(q){if(q===old)return;var k=G.clip(v,G.verts(q));if(k.length>2&&G.area(k)>.012)ov.push(k)});
    if(!Z.free)Z.miss++;Z.flash={t:t,ov:ov,a:now};FX.bad();
    var turn=false;for(var q=30;q<360&&!turn;q+=30)if(q%SH[s].sym){var w=snapP(s,r+q,x,y,old);if(w.ok&&Math.hypot(w.t.x-x,w.t.y-y)<.5)turn=true}
    tip(turn?'이 자리는 조각을 돌리면 들어가요':ov.length?'빨간 곳이 다른 조각과 겹쳤어요':'빨간 곳이 선 밖으로 나갔어요',3000,1);if(turn)pulse('rot');return false}
  function check(){if(Z.free)return;var a=Z.P.reduce(function(s,t){return s+SH[t.s].area},0);if(a<Z.area-.02)return;Z.end=now;Z.pk=-1;$('tray').style.pointerEvents='none';var L=Z.P.slice().sort(function(a,b){return b.y-a.y});L.forEach(function(t,i){t.j=now+.35+i*.09;setTimeout(function(){snd(392*Math.pow(1.0595,[0,2,4,7,9,12,14,16,19,21,24][i%11]),0,.25)},350+i*90)});setTimeout(finish,900+L.length*90+500)}
  function finish(){if(scr!=='puz'||!Z||!Z.end)return;$('tray').style.pointerEvents='';if(Z.cb){var cb=Z.cb;Z.cb=null;cb(Z);return}var q=Z.q,o=COND(q.c,Z.P),g=[true,Z.miss<=3,o[2]],was=S.star[q.id]||[0,0,0],add=0;g.forEach(function(v,i){if(v&&!was[i])add+=3});if(!add)add=2;
    var x1=addXp(was[0]?5:15+g.filter(Boolean).length*5);S.lr[q.ch===6?'make':'fill']=S.lr[q.ch===6?'make':'fill']||[0,0];if(!was[0]){S.lr[q.ch===6?'make':'fill'][1]++;if(!Z.miss&&!Z.hn)S.lr[q.ch===6?'make':'fill'][0]++}var si=q.ch-1,sr=S.st[si]=S.st[si]||{n:0,h:0,m:0};sr.n++;sr.h+=Z.hn;sr.m+=Z.miss;
    S.star[q.id]=g.map(function(v,i){return v||was[i]?1:0});S.k.left+=add;S.art[q.id]=Z.P.map(function(t){return{s:t.s,r:t.r,x:+t.x.toFixed(4),y:+t.y.toFixed(4)}});save();
    burst(WW/2,HH*.35,70,null,8);FX.up();var nx=PUZ[Z.i+1]&&PUZ[Z.i+1].ch===q.ch,me=Z.i,L=PUZ.filter(function(p){return p.ch===q.ch}),nd=L.filter(function(p){return S.star[p.id]}).length,fin=nd>=4&&!done(si);if(done(si))S.st[si].s=subStars(q.ch);save();
    modal('<h2>'+q.t+' 완성!</h2><canvas id="mine"></canvas>'+cntHtml(Z.P)+'<div class="s3">'+[q.t+' 짓기','잘못 놓기 3번 이하 ('+Z.miss+'번)',q.say].map(function(t,i){return'<div>'+star(g[i],30)+t+'</div>'}).join('')+'</div><p>왕국 타일을 <b style="color:var(--red);font-weight:400">'+add+'개</b> 받았어요!</p><div class="row">'+(fin?'<button class="b red pulse" data-a="fin">'+STG[si-1].t+' 되찾기</button>':(nx?'<button class="b red pulse" data-a="nx">다음 퍼즐</button>':'')+'<button class="b gold" data-a="k">왕국에 타일 놓기</button><button class="b" data-a="re">다시 하기</button>')+'</div>',{fin:function(){clearS(si,subStars(q.ch),{sub:1})},nx:function(){openP(me+1)},k:openK,re:function(){openP(me)}},function(){openSub(q.ch)});
    mini($('mine'),Z.P,Math.min(240,WW-90),Math.min(170,HH*.3))}
  function subStars(ch){var L=PUZ.filter(function(p){return p.ch===ch}),n=function(i){return L.filter(function(p){return S.star[p.id]&&S.star[p.id][i]}).length};return[n(0)>=4,n(0)===L.length,n(2)===L.length].map(Number)}
  function hint(){if(!Z||Z.end)return;if(Z.cb&&Z.hn>=1){tip('시험에서는 힌트를 한 번만 쓸 수 있어요',2500);return}Z.hn++;var rem=function(P){var k={};for(var s in Z.q.p)k[s]=Z.q.p[s]-P.filter(function(t){return t.s===s}).length;return k},s=G.solve(Z.T,Z.P,rem(Z.P),{ms:700});
    if(s&&s.length){Z.gh={t:s[0],a:now};sel=Z.ks.indexOf(s[0].s);Z.rot[s[0].s]=((s[0].r%360)+360)%360;tray();tip('반짝이는 자리에 이 조각을 놓아 봐요',4000);return}
    for(var i=Z.P.length-1;i>=0;i--){var P=Z.P.slice();P.splice(i,1);if(G.solve(Z.T,P,rem(P),{ms:400})){Z.pk=i;tip('이 조각을 빼면 채울 수 있어요. 아래 상자로 끌어내려요',5000);return}}
    Z.pk=Z.P.length-1;tip('마지막 조각부터 빼 보고 다시 생각해요. [되돌리기]를 눌러도 돼요',5000);pulse('undo')}
  function drawP(){c.setTransform(DPR,0,0,DPR,0,0);if(!A.bg(c,'desk',WW,HH,.5,.5)){c.fillStyle='#2b4f94';c.fillRect(0,0,WW,HH);var g=cam.z/2,ox=((cam.cx-cam.x*cam.z)%g+g)%g,oy=((cam.cy-cam.y*cam.z)%g+g)%g;c.strokeStyle='rgba(255,255,255,.09)';c.lineWidth=1;c.beginPath();for(var x=ox;x<WW;x+=g){c.moveTo(x,0);c.lineTo(x,HH)}for(var y=oy;y<HH;y+=g){c.moveTo(0,y);c.lineTo(WW,y)}c.stroke()}
    world(c);c.lineJoin='round';Z.T.forEach(function(t){A.P(c,G.verts(t));c.fillStyle=c.strokeStyle='#5f86cf';c.lineWidth=.02;c.fill();c.stroke()});
    if(Z.q.line)Z.T.forEach(function(t){A.P(c,G.verts(t));c.lineWidth=.025;c.strokeStyle='rgba(255,255,255,.75)';c.setLineDash([.09,.08]);c.stroke();c.setLineDash([])});
    c.lineCap='round';c.lineWidth=.06;c.strokeStyle='#fff';c.beginPath();Z.out.forEach(function(s){c.moveTo(s.a[0],s.a[1]);c.lineTo(s.b[0],s.b[1])});c.stroke();
    if(Z.gh){A.P(c,G.verts(Z.gh.t));c.fillStyle='rgba(248,195,58,'+(.45+.35*Math.sin(now*6))+')';c.fill();c.lineWidth=.06;c.strokeStyle='#f8c33a';c.stroke()}
    Z.P.slice().sort(function(a,b){return a.y-b.y}).forEach(function(t){if(drag&&drag.on&&drag.old===t)return;var h=0;if(t.j&&now>t.j){var a=(now-t.j)*2.6;if(a<1)h=Math.sin(a*Math.PI)*.35}A.tileBase(c,h?{s:t.s,r:t.r,x:t.x,y:t.y-h}:t,cam.z,{plain:true,dep:.07})});
    if(Z.pk>=0&&Z.P[Z.pk]){A.P(c,G.verts(Z.P[Z.pk]));c.lineWidth=.09;c.strokeStyle='#fff';c.stroke();c.lineWidth=.045;c.strokeStyle='#d9443c';c.stroke()}
    if(Z.flash){var q=now-Z.flash.a;if(q>1.6)Z.flash=null;else{c.globalAlpha=Math.min(1,(1.6-q)*2);var v=G.verts(Z.flash.t);if(Z.flash.ov.length){A.P(c,v);c.fillStyle='rgba(255,255,255,.35)';c.fill();Z.flash.ov.forEach(function(k){A.P(c,k);c.fillStyle='#ff3b30';c.fill()})}else if(!Z.free){c.save();A.P(c,v);c.fillStyle='#ff3b30';c.fill();Z.T.forEach(function(t){var k=G.clip(v,G.verts(t));if(k.length>2){A.P(c,k);c.fillStyle='#ffd0c8';c.fill()}});c.restore()}A.P(c,v);c.lineWidth=.05;c.strokeStyle='#fff';c.stroke();c.globalAlpha=1}}}

  /* ==================== 타일 상자와 손 ==================== */
  var drag=null,lp=0,ptr={},pin=null;
  function slots(){return scr==='king'?S.k.tray.concat(S.k.sp.length?[{s:STG[S.k.sp[0]-1].s,r:S.k.spr||0,lm:S.k.sp[0]}]:[]):Z.ks.map(function(s){return{s:s,r:Z.rot[s]||0}})}
  function tray(){var L=slots(),T=$('tray'),h=T.clientHeight-22,I=[];T.innerHTML='';if(scr==='king'){var e=D.createElement('div');e.id='left';e.innerHTML='<b>'+S.k.left+'</b>남은 타일';T.appendChild(e)}
    L.forEach(function(q,i){var b=D.createElement('button'),n=SH[q.s].n;b.className='sl'+(i===sel?' on':'')+(q.lm?' lm':'');b.setAttribute('aria-label',SH[q.s].name+' 타일');var cv=D.createElement('canvas');b.appendChild(cv);
      var nm=scr==='king'?S.k.lv<1||q.lm:Z.q.name;if(nm)b.insertAdjacentHTML('beforeend','<span>'+(q.lm?STG[q.lm-1].b:SH[q.s].name)+'</span>');if(scr==='puz'){var k=cntP(q.s);if(Z.q.p[q.s]<99)b.insertAdjacentHTML('beforeend','<em>'+k+'</em>');if(k<=0)b.classList.add('no')}
      b.onpointerdown=function(ev){down(ev,i)};b.onclick=function(ev){if(ev.detail===0){sel=i;tray()}};b.oncontextmenu=function(ev){ev.preventDefault()};if(nm)b.classList.add('nmd');T.appendChild(b);I.push(function(){A.icon(cv,q,Math.min(b.clientWidth-(nm&&HH<470?56:8),110),h-(nm&&HH>=470?17:0),{z:46,pad:4,lm:q.lm,plain:scr!=='king'})})});I.forEach(function(g){g()})}
  function down(ev,i){if(ev.button>0)return;ev.preventDefault();if(ev.target.releasePointerCapture)try{ev.target.releasePointerCapture(ev.pointerId)}catch(e){}var q=slots()[i];if(scr==='puz'&&(cntP(q.s)<=0||Z.end))return;if(scr==='king'&&S.k.left<=0&&!q.lm){checkOut();return}lamp=null;
    if(drag)return;if(Z)Z.pk=-1;sel=i;FX.pick();[].forEach.call(D.querySelectorAll('.sl'),function(b,j){b.classList.toggle('on',j===i)});drag={id:ev.pointerId,i:i,s:q.s,r:q.r,x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,tch:ev.pointerType!=='mouse',lm:q.lm};clearTimeout(lp);lp=setTimeout(function(){if(drag&&!drag.on){drag=null;info(q.s)}},550)}
  function hold(){var o=drag.tch?52+SH[drag.s].rad*cam.z*.35:0;return[drag.x,drag.y-o]}
  window.addEventListener('pointermove',function(e){if(scr==='stg'){if(Q&&Q.move&&Q.pid===e.pointerId)Q.move(e.clientX,e.clientY);return}
    if(drag&&e.pointerId===drag.id){drag.x=e.clientX;drag.y=e.clientY;if(!drag.on&&Math.hypot(drag.x-drag.x0,drag.y-drag.y0)>9){drag.on=true;clearTimeout(lp);if(drag.old){Z.P0=Z.P.slice()}}if(drag.on)aim();return}
    var p=ptr[e.pointerId];if(!p)return;var dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;p.m+=Math.abs(dx)+Math.abs(dy);if(scr!=='king')return;var K=Object.keys(ptr);
    if(K.length===1){if(p.m>9){cam.x-=dx/cam.z;cam.y-=dy/cam.z;free=true;goal=null}}
    else if(K.length===2){var a=ptr[K[0]],b=ptr[K[1]],d=Math.hypot(a.x-b.x,a.y-b.y);if(pin)zoom(d/pin,(a.x+b.x)/2,(a.y+b.y)/2);pin=d;a.m=b.m=99}});
  function zoom(k,x,y){var X=wx(x),Y=wy(y);cam.z=Math.max(22,Math.min(130,cam.z*k));cam.x=X-(x-cam.cx)/cam.z;cam.y=Y-(y-cam.cy)/cam.z;free=true;goal=null}
  function aim(){var h=hold(),x=wx(h[0]),y=wy(h[1]),tr=$('tray').getBoundingClientRect();drag.hit=null;if(drag.y>tr.top){drag.home=true;return}drag.home=false;
    if(scr==='king'){drag.hit=snapK(drag.s,drag.r,x,y);var tw=drag.hit&&drag.hit.tw;if(tw!==drag.tw){drag.tw=tw;if(tw)tip('변이 딱 맞지 않아요. 놓고 [돌리기]를 눌러 봐요');else tip('');pulse('rot',tw)}}
    else{var o=snapP(drag.s,drag.r,x,y,drag.old);drag.hit=o.ok?o:null}}
  function up(e){if(scr==='stg'){if(Q&&Q.pid===e.pointerId){Q.pid=null;if(Q.up)Q.up(e.clientX,e.clientY,e.type==='pointercancel')}return}
    if(drag&&e.pointerId===drag.id){clearTimeout(lp);var g=drag;if(!g.on){drag=null;if(g.old){Z.pk=Z.P.indexOf(g.old);tip('돌리거나 끌어서 옮겨요',2500)}return}
      if(e.type==='pointercancel'){drag=null;return}aim();var h=hold(),x=wx(h[0]),y=wy(h[1]);drag=null;
      if(g.home){if(g.old){Z.h.push(JSON.stringify(Z.P));Z.P.splice(Z.P.indexOf(g.old),1);Z.gh=null;FX.pick();hudP();tray()}return}
      if(scr==='king')tryK(g.i,g.s,g.r,x,y);else putP(g.s,g.r,x,y,g.old);return}
    var p=ptr[e.pointerId];if(!p)return;delete ptr[e.pointerId];pin=null;if(p.m<9&&e.type==='pointerup'&&p.solo)tap(wx(p.x),wy(p.y))}
  window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  function tryK(i,s,r,x,y){var o=snapK(s,r,x,y);if(o&&o.ok){pulse('rot',0);placeK(i,o.t)}else if(o){FX.bad();tip(o.tw?'변이 딱 맞지 않아요. [돌리기]를 눌러 봐요':'다른 타일과 겹쳐서 놓을 수 없어요',2800,!o.tw);if(o.tw)pulse('rot')}else tip('반짝이는 변 가까이에 놓아요',2200)}
  function tap(x,y){if(scr==='king'){if(S.k.left<=0&&!(slots()[sel]||{}).lm&&!lamp){checkOut();return}if(lamp){lampTap(x,y);return}var q=slots()[sel]||slots()[0];if(KB.T.some(function(t){return G.has(t,x,y)}))return;tryK(sel,q.s,q.r,x,y)}
    else if(scr==='puz'&&!Z.end){var s=Z.ks[sel];if(cntP(s)>0&&Z.T.some(function(t){return G.has(t,x,y)}))putP(s,Z.rot[s]||0,x,y)}}
  bg.addEventListener('pointerdown',function(e){if(scr==='stg'){if(Q&&Q.pid==null&&$('md').hidden){Q.pid=e.pointerId;if(Q.down)Q.down(e.clientX,e.clientY)}return}if(scr!=='king'&&scr!=='puz')return;if(drag)return;
    if(scr==='puz'&&!Z.end){var x=wx(e.clientX),y=wy(e.clientY),t=Z.P.filter(function(q){return G.has(q,x,y)})[0];if(t){if(Z.free)Z.P0=null;drag={id:e.pointerId,old:t,s:t.s,r:t.r,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,tch:e.pointerType!=='mouse'};FX.pick();return}Z.pk=-1}
    var k=Object.keys(ptr).length;ptr[e.pointerId]={x:e.clientX,y:e.clientY,m:0,solo:!k};if(k)for(var j in ptr)ptr[j].solo=false});
  bg.addEventListener('wheel',function(e){if(scr==='king'){e.preventDefault();zoom(e.deltaY<0?1.1:.91,e.clientX,e.clientY)}},{passive:false});
  function turn(){pulse('rot',0);FX.turn();
    if(drag){drag.r=(drag.r+30)%360;if(drag.i!=null)setR(drag.i,drag.r);if(drag.on)aim();return}
    if(scr==='puz'&&Z.pk>=0&&Z.P[Z.pk]&&!Z.end){var t=Z.P[Z.pk],sy0=SH[t.s].sym,o=null;for(var q=30;q<360&&!o;q+=30){if(q%sy0===0)continue;var w=snapP(t.s,(t.r+q)%360,t.x,t.y,t);if(w.ok)o=w.t}if(o){Z.h.push(JSON.stringify(Z.P));o.a=now;Z.P[Z.pk]=o;hudP()}else tip('이 자리에서는 돌릴 수 없어요. 밖으로 빼서 돌려요',2800);return}
    var L=slots();if(L[sel]){setR(sel,((L[sel].r||0)+30)%360);tray()}}
  function setR(i,r){if(scr==='king'){if(i>=S.k.tray.length)S.k.spr=r;else S.k.tray[i].r=r}else Z.rot[Z.ks[i]]=r}
  $('rot').addEventListener('pointerdown',function(e){if(drag){e.preventDefault();turn();$('rot').__s=1}});
  $('rot').onclick=function(){if($('rot').__s){$('rot').__s=0;return}turn()};
  $('undo').onclick=undo;$('bDex').onclick=dex;$('bHint').onclick=hint;$('bFit').onclick=function(){fit()};
  $('back').onclick=function(){scr==='puz'?Z.cb||Z.i===-2?openMap():openSub(Z.q.ch):home()};$('bSwap').onclick=swapT;$('bLamp').onclick=lampGo;$('bDone').onclick=doneFree;
  window.addEventListener('keydown',function(e){if(!$('md').hidden||scr!=='king'&&scr!=='puz')return;if(e.key==='r'||e.key==='R'||e.key==='ArrowRight')turn();else if(e.key==='z'||e.key==='Z')undo()});
  function pulse(id,on){$(id).classList.toggle('pulse',on===undefined?true:!!on)}
  var tt=0;function tip(t,ms,bad){clearTimeout(tt);var e=$('tip');e.textContent=t;e.hidden=!t;e.className=bad?'bad':'';if(t&&ms)tt=setTimeout(function(){e.hidden=true;if(scr==='king')tipK()},ms)}

  /* ==================== 왕국 지도 ==================== */
  var MW=0,MP=[],sub=0;
  function open1(q){var L=PUZ.filter(function(p){return p.ch===q.ch}),i=L.indexOf(q);return i===0||S.all||!!S.star[q.id]||!!S.star[L[i-1].id]}
  function mini(cv,P,w,h){var b=G.box(P),z=Math.min((w-8)/(b[2]-b[0]),(h-14)/(b[3]-b[1]));cv.width=w*DPR;cv.height=h*DPR;cv.style.width=w+'px';cv.style.height=h+'px';var q=cv.getContext('2d');q.setTransform(DPR*z,0,0,DPR*z,DPR*(w/2-(b[0]+b[2])/2*z),DPR*(h/2-3-(b[1]+b[3])/2*z));P.slice().sort(function(a,b){return a.y-b.y}).forEach(function(t){A.tileBase(q,t,z,{plain:true,dep:.09})})}
  function ruin(cv,T,w,h){var b=G.box(T),z=Math.min((w-10)/(b[2]-b[0]),(h-14)/(b[3]-b[1]));cv.width=w*DPR;cv.height=h*DPR;cv.style.width=w+'px';cv.style.height=h+'px';var q=cv.getContext('2d');q.setTransform(DPR*z,0,0,DPR*z,DPR*(w/2-(b[0]+b[2])/2*z),DPR*(h/2-(b[1]+b[3])/2*z));T.forEach(function(t){A.P(q,G.verts(t));q.fillStyle=q.strokeStyle='#c7b28a';q.lineWidth=.03;q.fill();q.stroke()});q.beginPath();G.outline(T).forEach(function(s){q.moveTo(s.a[0],s.a[1]);q.lineTo(s.b[0],s.b[1])});q.lineWidth=3/z;q.setLineDash([7/z,6/z]);q.strokeStyle='#8f7650';q.stroke()}
  function openMap(){sub=0;goMap()}
  function openSub(ch){sub=ch;goMap()}
  function goMap(){scr='map';show('map');$('maptop').hidden=false;drawMap();var n=nodes.findIndex(function(q){return!q.s});if(n<0)n=0;$('map').scrollLeft=MP[n][0]-WW/2}
  /* 지도에 놓을 곳: s 별, o 열렸는지, p 그림 그리기 */
  var nodes=[];
  function mkNodes(){if(!sub)return STG.map(function(g,i){var k=i+1,s=done(k)?S.st[k].s:null,o=openS(k);return{t:g.t,les:g.les,s:s,o:o,p:function(cv,w,h){A.land(cv,k,w,h,!s)},go:function(){openStage(k)}}});
    var L=PUZ.filter(function(q){return q.ch===sub}).map(function(q){return{t:q.t,s:S.star[q.id]||null,o:open1(q),p:function(cv,w,h){S.star[q.id]&&S.art[q.id]?mini(cv,S.art[q.id],w,h):ruin(cv,q.T,w,h)},go:function(){openP(PUZ.indexOf(q))}}});
    if(sub===6)L.push({t:'자유 조립',s:S.free.length?[]:null,o:true,x:1,p:function(cv,w,h){S.free.length?mini(cv,S.free[0],w,h):mini(cv,PUZ[1].T,w,h)},go:openFree});return L}
  function openStage(k){if(STG[k-1].ch)openSub(STG[k-1].ch);else ST.open(k)}
  function drawMap(){var H=HH,low=H<470,gap=sub?188:206,cv=$('mapc');nodes=mkNodes();var n=nodes.length;MP=nodes.map(function(q,i){return[(sub?120:135)+i*gap,H*.5+Math.sin(i*1.15+.5)*Math.max(0,H-(low?300:330))*.3+(low?22:14)]});MW=Math.max(WW,MP[n-1][0]+140);
    $('mapin').style.width=MW+'px';var d=MW*DPR>4000?1:DPR;cv.width=MW*d;cv.height=H*d;cv.style.width=MW+'px';cv.style.height=H+'px';var q=cv.getContext('2d');q.scale(d,d);if(A.IM.meadow){var mz=Math.max(MW/1344,H/756),my=Math.max(H-756*mz,Math.min(0,H*(low?.12:.2)-255*mz));q.drawImage(A.IM.meadow,(MW-1344*mz)/2,my,1344*mz,756*mz)}else{q.fillStyle=q.createPattern(parchment(),'repeat');q.fillRect(0,0,MW,H)}
    /* 되찾은 땅은 초록빛이 돌아온다 */
    if(A.IM.meadow){nodes.forEach(function(z,i){if(z.s||sub)return;var p=MP[i];q.save();q.translate(p[0],p[1]);q.scale(1,Math.min(1.25,H/420));var g=q.createRadialGradient(0,0,20,0,0,190);g.addColorStop(0,'rgba(226,232,240,.8)');g.addColorStop(.55,'rgba(226,232,240,.6)');g.addColorStop(1,'rgba(226,232,240,0)');q.fillStyle=g;q.fillRect(-190,-190,380,380);q.restore()})}else nodes.forEach(function(z,i){if(!z.s)return;var p=MP[i];q.save();q.beginPath();var r=A.rng(i+5);for(var a=0;a<14;a++){var g=a/14*6.283,R=112+r()*22;q.lineTo(p[0]+Math.cos(g)*R,p[1]+Math.sin(g)*R*.92)}q.closePath();q.lineJoin='round';q.lineWidth=26;q.strokeStyle=q.fillStyle=sub===7?'#a8dcb8':'#bfe08f';q.stroke();q.fill();q.restore()});
    function road(l){q.beginPath();MP.forEach(function(p,i){if(!i)q.moveTo(p[0],p[1]+l);else{var o=MP[i-1],m=(o[0]+p[0])/2;q.bezierCurveTo(m,o[1]+l,m,p[1]+l,p[0],p[1]+l)}});q.stroke()}
    var ry=sub?0:30;q.lineCap='round';q.lineWidth=22;q.strokeStyle='#b8965c';road(ry);q.lineWidth=15;q.strokeStyle='#f3e2b8';road(ry);
    var r=A.rng(9);if(!A.IM.meadow)nodes.forEach(function(e,i){if(!e.s)return;var p=MP[i],z=62;q.save();q.scale(z,z);for(var j=0;j<6;j++){var a=j*1.05+r()*.5,X=p[0]/z+Math.cos(a)*1.72,Y=p[1]/z+Math.sin(a)*1.55;if(Math.abs(Y-p[1]/z)<.5||Y>p[1]/z&&Math.abs(X-p[0]/z)<1.2)continue;j%3===2?A.flower(q,X,Y,1.5,['#ff6f91','#fff','#b46cf0'][i%3]):j%2?A.pine(q,X,Y,1.1):A.tree(q,X,Y,1.1)}q.restore()});
    [].forEach.call(D.querySelectorAll('.st'),function(e){e.remove()});var tot=0,mx=0,cur=nodes.findIndex(function(z){return!z.s&&!z.x});
    nodes.forEach(function(z,i){var b=D.createElement('button'),s=z.s,w=sub?132:150,h=sub?(low?88:112):(low?112:150);b.className='st'+(s?'':z.o?i===cur?' now':'':' lock');b.style.left=MP[i][0]+'px';b.style.top=MP[i][1]-h/2-(sub?18:28)+'px';var k=D.createElement('canvas');b.appendChild(k);z.p(k,w,h);
      b.insertAdjacentHTML('beforeend','<span class="nm">'+(z.o||z.les?z.t:'잠겨 있어요')+(z.les?'<small>'+(z.o?'':svg('M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',14)+' ')+z.les+'</small>':'')+'</span>'+(s&&s.length?'<span class="ss">'+s.map(function(v){return star(v)}).join('')+'</span>':''));if(s)s.forEach(function(v){tot+=v?1:0});if(!z.x)mx+=3;b.setAttribute('aria-label',z.t+(z.o?'':' (잠김)'));
      b.onclick=function(){if(z.o){FX.pick();z.go()}else{FX.bad();tip('앞의 '+(sub?'퍼즐':'지역')+'을 먼저 끝내면 열려요',2200);if(cur>=0)$('map').scrollTo({left:MP[cur][0]-WW/2,behavior:'smooth'})}};$('mapin').appendChild(b)});
    $('mtl').textContent=sub?STG[sub-2].t:'왕국 지도';$('msub').hidden=!sub;if(sub){var nd=nodes.filter(function(z){return z.s&&!z.x}).length;$('msub').textContent=done(sub-1)?'지역을 되찾았어요!':nd>=4?'':'퍼즐 4개를 풀면 지역을 되찾아요 ('+nd+'/4)';$('msub').hidden=!$('msub').textContent;if(nd>=4&&!done(sub-1))setTimeout(function(){if(scr==='map'&&!done(sub-1))clearS(sub-1,subStars(sub),{sub:1})},300)}
    $('mst').innerHTML=star(1,22).replace('<svg','<svg style="vertical-align:-3px"')+' '+tot+'/'+mx}

  /* ==================== 스테이지 끝내기, 등급 ==================== */
  function rank(){return done(9)?5:done(5)&&done(6)?4:done(3)&&done(4)?3:done(2)?2:done(1)?1:0}
  function clearS(k,g,o){o=o||{};var g0=STG[k-1],r=S.st[k]=S.st[k]||{n:0,h:0,m:0},first=!r.d,r0=rank(),was=r.s||[0,0,0],nw=0;if(!o.sub){r.n++;r.h+=o.h||0;r.m+=o.m||0}
    r.s=g.map(function(v,i){if(v&&!was[i])nw++;return v||was[i]?1:0});r.d=1;var gift=addXp(first?30:10+nw*5),add=first?5:nw*2;S.k.left+=add;if(first&&k!==9||first&&k===9)S.k.sp.push(k);if(first&&k===2)S.k.ch.swap=2;if(first&&k===4)S.k.ch.lamp=3;save();var r1=rank();
    FX.up();burst(WW/2,HH*.35,70,null,8);var lab=o.lab||['지역 되찾기','퍼즐 8개 모두 풀기','퍼즐 조건 모두 이루기'];
    modal('<h2>'+g0.t+(first?' 되찾기 성공!':' 다시 성공!')+'</h2><canvas id="lnd"></canvas>'+(r1>r0?'<p class="rk">'+RANK[r1]+'(으)로 올라갔어요!</p>'.replace('(으)로','로'):'')+'<div class="s3">'+g.map(function(v,i){return'<div>'+star(v,28)+lab[i]+'</div>'}).join('')+'</div>'+(first?'<p><b>'+g0.b+'</b>을 왕국에 세울 수 있어요. '.replace('</b>을','</b>'+jo(g0.b,'을','를'))+g0.k+'</p>':'')+(add+gift?'<p>왕국 타일을 <b>'+(add+gift)+'개</b> 받았어요.</p>':'')+'<div class="row">'+(k<9?'<button class="b red pulse" data-a="x">다음 지역으로</button>':'<button class="b red pulse" data-a="x">왕국 지도 보기</button>')+(first?'<button class="b gold" data-a="k">왕국에 세우기</button>':'<button class="b" data-a="re">다시 하기</button>')+'</div>',{k:openK,re:function(){openStage(k)}},openMap);A.land($('lnd'),k,170,HH<470?84:150)}
  /* 받침이 있으면 a, 없으면 b */
  function jo(w,a,b){var n=w.charCodeAt(w.length-1)-0xac00;return n>=0&&n%28?a:b}
  function record(){var r=rank(),x=S.xp%50,L=[['poly','다각형인지 가려내기'],['cnt','변의 수로 나누기'],['reg','정다각형인지 가려내기'],['dia','대각선 모두 긋기'],['make','모양 만들기'],['fill','모양 채우기'],['name','이름에 맞게 색칠하기']],ex=['도형의 방','정다각형의 방','대각선의 방','조립의 방','건축의 방'];
    modal('<h2>건축가 기록'+(NUM?' ('+NUM+'번)':'')+'</h2><div class="rk">'+RANK[r]+'</div><div class="xp"><i style="width:'+x*2+'%"></i></div><p class="leg">경험치 '+S.xp+'. '+(50-x)+' 더 모으면 왕국 타일 3개를 받아요.</p>'
     +'<table><tr><th>지역</th><th>별</th><th>해낸 횟수</th><th>힌트</th><th>고친 횟수</th></tr>'+STG.map(function(g,i){var t=S.st[i+1];return'<tr><td>'+g.t+'<small>'+g.les+'</small></td><td>'+(t&&t.d?t.s.map(function(v){return star(v,17)}).join(''):'')+'</td><td>'+(t?t.n:0)+'</td><td>'+(t?t.h:0)+'</td><td>'+(t?t.m:0)+'</td></tr>'}).join('')+'</table>'
     +'<h3>배운 내용</h3><p class="leg">별과 경험치는 놀이 기록이에요. 얼마나 이해했는지는 아래에서 봐요. 처음에 바로 해낸 것만 세어요.</p><table>'+L.map(function(q){var v=S.lr[q[0]];return'<tr><td>'+q[1]+'</td><td>'+(v&&v[1]?v[1]+'개 가운데 '+v[0]+'개':'아직 안 했어요')+'</td></tr>'}).join('')+'</table>'
     +'<h3>최종 시험</h3><table>'+ex.map(function(t,i){var v=S.ex[i];return'<tr><td>'+t+'</td><td>'+(v==null?'아직 안 했어요':v?'고쳐서 통과 (고친 횟수 '+v+')':'한 번에 통과')+'</td></tr>'}).join('')+'</table>'
     +'<div class="row"><button class="b red" data-a="x">닫기</button><button class="b" data-a="all">선생님: '+(S.all?'차례대로 열기':'모든 지역 열기')+'</button></div>',{all:function(){S.all=!S.all;save();home();record()}},null,1)}
  function pickNum(){var h='';for(var i=1;i<=30;i++)h+='<button data-a="n'+i+'"'+(String(i)===NUM?' class="on"':'')+'>'+i+'</button>';var act={n0:function(){setNum('')}};for(i=1;i<=30;i++)(function(i){act['n'+i]=function(){setNum(String(i))}})(i);modal('<h2>몇 번인가요?</h2><p>번호마다 왕국이 따로 저장돼요. 이 태블릿에만 남아요.</p><div class="nums">'+h+'</div><div class="row"><button class="b" data-a="n0">번호 없이 하기</button><button class="b" data-a="x">닫기</button></div>',act,null,1)}
  function setNum(n){NUM=n;try{localStorage.setItem('polygon-kingdom-num',n)}catch(e){}load();work();home()}
  function newGame(){modal('<h2>처음부터 새로 할까요?</h2><p>'+(NUM?NUM+'번의 ':'')+'왕국, 별, 도감, 기록이 모두 지워지고 되돌릴 수 없어요.</p><div class="row"><button class="b red" data-a="x">아니요</button><button class="b" data-a="y">네, 모두 지울래요</button></div>',{y:function(){try{localStorage.removeItem(key())}catch(e){}load();work();save();home()}})}
  function work(){window.PKWORK=S.works[0]||null;window.PKWV=(window.PKWV||0)+1}

  /* ==================== 도감과 설명 창 ==================== */
  var mdEnd=null,mAct={};
  function modal(h,act,end,wide){mAct=act||{};mdEnd=end||null;var m=$('mc');m.className=wide?'w':'';m.innerHTML=h;$('md').hidden=false;$('md').scrollTop=0;[].forEach.call(m.querySelectorAll('canvas[data-ic]'),function(q){A.icon(q,{s:q.dataset.ic,r:upR(q.dataset.ic)},+q.dataset.w||120,+q.dataset.h||96,{bld:q.dataset.b!=='0',plain:false,shadow:!!q.dataset.sh,z:60})});
    [].forEach.call(m.querySelectorAll('[data-a]'),function(b){b.onclick=function(){var k=b.dataset.a,e=mdEnd;close();if(mAct[k])mAct[k](b);else if(e)e()}})}
  function close(){$('md').hidden=true;$('mc').innerHTML=''}
  var ORDER=['tri','sq','rh','trap','pen','rpen','hex','lhex','hep','oct'];
  function dex(){var nb=0;STG.forEach(function(g,i){if(done(i+1))nb++});modal('<h2>도형 도감</h2><p>놓아 본 도형이 모여요. 눌러서 자세히 봐요.</p><div class="gr">'+ORDER.map(function(s){var n=S.seen[s]||S.fnd[s];return'<button data-a="'+s+'" '+(n?'':'disabled')+'><canvas data-ic="'+s+'" data-w="96" data-h="76" '+(n?'':'data-sh="1"')+'></canvas>'+(n?(SH[s].reg&&(done(3)||S.seen[s])?'정':'')+SH[s].name:'?')+'</button>'}).join('')+'</div><h3>되찾은 건물 '+nb+'/9</h3><div class="gr">'+STG.map(function(g,i){var o=done(i+1);return'<button disabled class="'+(o?'has':'')+'"><canvas data-ld="'+(i+1)+'"></canvas>'+(o?g.b:'?')+'</button>'}).join('')+'</div><button class="b red" data-a="x">닫기</button>',ORDER.reduce(function(o,s){o[s]=function(){info(s,dex)};return o},{}),null,1);
    [].forEach.call(D.querySelectorAll('canvas[data-ld]'),function(q){A.land(q,+q.dataset.ld,92,84,!done(+q.dataset.ld))})}
  /* 변과 꼭짓점을 하나씩 세어 보여 준다. 길이(크기)가 같으면 색도 같다 */
  function info(s,back){var q=SH[s],v=q.v.map(function(p){return G.rot(p,upR(s),0,0)}),x0=Math.min.apply(0,v.map(function(p){return p[0]})),x1=Math.max.apply(0,v.map(function(p){return p[0]})),y0=Math.min.apply(0,v.map(function(p){return p[1]})),y1=Math.max.apply(0,v.map(function(p){return p[1]})),z=Math.min(230/(x1-x0),HH<470?84/(y1-y0):170/(y1-y0)),w=(x1-x0)*z+70,h=(y1-y0)*z+66,X=function(p){return((p[0]-x0)*z+35).toFixed(1)},Y=function(p){return((p[1]-y0)*z+33).toFixed(1)},LC=['#2f6fc4','#e0782a','#8a3fb0'],AC=['#d9443c','#1f8a70','#8a3fb0'],lu=[],au=[],g='';
    q.len.forEach(function(l){if(lu.indexOf(l)<0)lu.push(l)});q.ang.map(Math.round).forEach(function(a){if(au.indexOf(a)<0)au.push(a)});
    v.forEach(function(p,i){var b=v[(i+1)%v.length],m=[(p[0]+b[0])/2,(p[1]+b[1])/2],d=Math.hypot(m[0],m[1])||1;g+='<line x1="'+X(p)+'" y1="'+Y(p)+'" x2="'+X(b)+'" y2="'+Y(b)+'" stroke="'+LC[lu.indexOf(q.len[i])]+'" stroke-width="7" stroke-linecap="round"/><text x="'+(+X(m)+m[0]/d*20)+'" y="'+(+Y(m)+m[1]/d*20+7)+'" text-anchor="middle" font-size="21" fill="'+LC[lu.indexOf(q.len[i])]+'">'+(i+1)+'</text>'});
    v.forEach(function(p,i){g+='<circle cx="'+X(p)+'" cy="'+Y(p)+'" r="9" fill="'+AC[au.indexOf(Math.round(q.ang[i]))]+'" stroke="#fff" stroke-width="3"/>'});
    var why=q.reg?'변의 길이가 모두 같고 각의 크기도 모두 같아서 <b style="font-weight:400;color:var(--red)">정다각형</b>이에요.':'정다각형이 아니에요. '+(q.eqL?'변의 길이는 모두 같지만 각의 크기가 모두 같지는 않아요.':q.eqA?'각의 크기는 모두 같지만 변의 길이가 모두 같지는 않아요.':'변의 길이도, 각의 크기도 모두 같지는 않아요.');
    modal('<h2>'+(q.reg?(q.n===4?'정사각형':'정'+q.name):q.name)+'</h2><svg viewBox="0 0 '+w.toFixed(0)+' '+h.toFixed(0)+'" width="'+w.toFixed(0)+'" height="'+h.toFixed(0)+'"><polygon points="'+v.map(function(p){return X(p)+','+Y(p)}).join(' ')+'" fill="'+A.COL[q.n][1]+'"/>'+g+'</svg><div class="fact"><span>변 '+q.n+'개</span><span>꼭짓점 '+q.n+'개</span></div><p>'+why+'</p>'+(q.reg?'':'<p class="leg">선의 색이 같으면 길이가 같고, 점의 색이 같으면 각의 크기가 같아요.</p>')+(S.fnd[s]?'<p class="leg">처음 만난 곳: '+S.fnd[s]+'</p>':'')+(done(4)?'<p class="leg">대각선은 모두 '+q.n*(q.n-3)/2+'개 그을 수 있어요.</p>':'')+'<button class="b red" data-a="x">'+(back?'도감으로':'닫기')+'</button>',{},back)}
  $('md').onclick=function(e){if(e.target===$('md')&&mdEnd===null&&!Object.keys(mAct).length)close()};

  /* ==================== 화면 바꾸기와 그리기 ==================== */
  function show(id){lamp=null;$('tip').className='';D.body.className=id==='sg'?'stg':id==='map'?'mp':'pl';['title','map','maptop','play','sg'].forEach(function(k){$(k).hidden=k!==id});drag=null;ptr={};close();tip('');pulse('rot',0);pulse('undo',0);$('tray').style.pointerEvents='';$('play').classList.toggle('pz',scr==='puz')}
  function home(){scr='title';Q=null;show('title');var n=0;STG.forEach(function(g,i){if(done(i+1))n++});$('goP').firstChild.data=n?'이어하기':'시작하기';$('pI').textContent=n?'지역 9곳 가운데 '+n+'곳을 되찾았어요':'왕국 지도에서 임무 고르기';$('kI').textContent=LV[S.k.lv][0]+', 남은 타일 '+S.k.left+'개'+(S.k.sp.length?', 새 건물 '+S.k.sp.length+'개':'');$('goN').textContent=NUM?NUM+'번':'번호 고르기';$('rkT').textContent=RANK[rank()];$('goX').hidden=!n&&!S.k.n;titleCam()}
  $('goK').onclick=function(){FX.pick();openK()};$('goP').onclick=function(){FX.pick();openMap()};$('goD').onclick=dex;$('goR').onclick=record;$('goN').onclick=pickNum;$('goX').onclick=newGame;D.querySelector('[data-home]').onclick=function(){sub?openMap():home()};
  /* ---------- 스테이지 화면 ---------- */
  var Q=null;
  function stage(t,q){D.body.style.setProperty('--pan','6px');scr='stg';Q=q;q.t0=now;show('sg');$('sgT').textContent=t;$('sgHint').hidden=!q.hint;$('pan').innerHTML='';$('goalT').innerHTML='';if(q.init)q.init();if(q.size)q.size()}
  function goalT(h){$('goalT').innerHTML=h?'<div class="od">'+h+'</div>':''}
  $('sgBack').innerHTML=BACK;$('sgBack').onclick=function(){openMap()};$('sgHint').innerHTML=$('bHint').innerHTML;$('sgHint').onclick=function(){if(Q&&Q.hint)Q.hint()};
  /* 처음에 바로 해낸 수 기록: a번 바로, b개 가운데 */
  function lr(k,a,b){S.lr[k]=[a,b]}
  A.onload=function(n){if(scr==='map'&&n!=='home')drawMap();if((scr==='king'||scr==='puz')&&n==='land'&&!drag)tray()};
  var PK={A:A,G:G,FX:FX,star:star,svg:svg,modal:modal,close:close,tip:tip,burst:burst,say:say,save:save,found:found,addXp:addXp,clearS:clearS,openQ:openQ,openMap:openMap,stage:stage,goalT:goalT,lr:lr,work:work,parchment:parchment,ease:ease,jo:jo,board:board,mini:mini,pulse:pulse,done:done,cam:function(){return cam},S:function(){return S},W:function(){return WW},H:function(){return HH},D:function(){return DPR},now:function(){return now},c:c,f:f,Q:function(){return Q},scr:function(){return scr}};
  var ST=STAGES(PK);work();
  var last=0,idle=0;
  function frame(ts){requestAnimationFrame(frame);var dt=Math.min(.05,(ts-last)/1000);last=ts;now+=dt;
    if(goal){var k=1-Math.pow(.002,dt);['x','y','z','cx','cy'].forEach(function(q){cam[q]+=(goal[q]-cam[q])*k});if(Math.abs(goal.z-cam.z)<.05&&Math.hypot(goal.x-cam.x,goal.y-cam.y)<.004)goal=null}
    if(scr==='title'){var y=cam.y;cam.y+=Math.sin(now*.5)*.05;backPaper();if(!A.IM.home)drawK(demo);cam.y=y}else if(scr==='king'){backPaper();drawK(S.k)}else if(scr==='puz')drawP();else if(scr==='stg'&&Q)Q.draw(dt);
    f.setTransform(DPR,0,0,DPR,0,0);f.clearRect(0,0,WW,HH);
    if(drag&&drag.on){var h=hold(),o=drag.hit;world(f);if(o&&o.t&&!drag.home){var ok=o.ok;A.P(f,G.verts(o.t));f.fillStyle=ok?'rgba(248,195,58,.6)':'rgba(230,50,40,.45)';f.fill();f.lineWidth=.07;f.lineJoin='round';f.strokeStyle=ok?'#fff':'#d9443c';f.stroke();if(ok&&scr==='king'){f.lineCap='round';f.lineWidth=.11;f.strokeStyle='#e2574c';KB.touch(o.t).forEach(function(s){f.beginPath();f.moveTo(s.a[0],s.a[1]);f.lineTo(s.b[0],s.b[1]);f.stroke()})}}
      f.globalAlpha=o&&o.ok?.62:.95;var t={s:drag.s,r:drag.r,x:wx(h[0]),y:wy(h[1]),v:0,k:1,lm:drag.lm};A.tileBase(f,t,cam.z,scr==='puz'?{plain:true,dep:.07}:null);if(scr==='king')A.building(f,t,cam.z,now);f.globalAlpha=1;f.setTransform(DPR,0,0,DPR,0,0)}
    /* 처음 두 번은 손이 끌어 보인다 */
    if(!drag&&$('md').hidden&&(scr==='king'&&S.k.n<1||scr==='puz'&&Z.i===0&&!Z.cb&&!Z.P.length&&!S.star.hut)){var sl=D.querySelectorAll('.sl')[scr==='king'?sel:1];if(sl){var r=sl.getBoundingClientRect(),a=now%2.6/2.6,e=Math.min(1,Math.max(0,(a-.15)/.55));e=e*e*(3-2*e);var tx=scr==='king'?sx(0):sx(Z.T[0].x),ty=scr==='king'?sy(1.5):sy(Z.T[0].y),x=r.left+r.width/2+(tx-r.left-r.width/2)*e,yy=r.top+r.height/2+(ty-r.top-r.height/2)*e;f.globalAlpha=a>.85?(1-a)/.15:1;hand(f,x,yy);f.globalAlpha=1}}
    for(var i=parts.length-1;i>=0;i--){var p=parts[i];p.l-=dt*1.1;if(p.l<=0){parts.splice(i,1);continue}p.vy+=dt*9;p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;f.save();f.globalAlpha=Math.min(1,p.l*2);f.translate(p.x,p.y);f.rotate(p.q+p.l*5);f.fillStyle=p.c;f.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);f.restore()}
    f.textAlign='center';f.lineJoin='round';for(i=pops.length-1;i>=0;i--){p=pops[i];a=(now-p.a)/1.5;if(a>1){pops.splice(i,1);continue}f.globalAlpha=Math.min(1,(1-a)*3);f.font="30px 'Do Hyeon',sans-serif";var w=f.measureText(p.t).width/2+8,px=Math.max(w,Math.min(WW-w,p.x)),py=Math.max(130,p.y)-a*30;f.lineWidth=7;f.strokeStyle='#43294a';f.strokeText(p.t,px,py);f.fillStyle=p.c;f.fillText(p.t,px,py)}f.globalAlpha=1}
  function hand(q,x,y){q.save();q.translate(x,y);q.beginPath();q.moveTo(0,0);q.lineTo(0,18);q.lineTo(-7,13);q.quadraticCurveTo(-13,12,-11,18);q.lineTo(0,34);q.lineTo(20,34);q.quadraticCurveTo(25,24,23,15);q.quadraticCurveTo(20,11,16,13);q.quadraticCurveTo(14,9,10,12);q.lineTo(9,0);q.quadraticCurveTo(4.500,-7,0,0);q.closePath();q.fillStyle='#fff';q.fill();q.lineWidth=3;q.lineJoin='round';q.strokeStyle='#43294a';q.stroke();q.restore()}
  window.addEventListener('resize',function(){clearTimeout(idle);idle=setTimeout(size,60)});
  window.__pk={PK:PK,ST:ST,openQ:openQ,openSub:openSub,openFree:openFree,record:record,clearS:clearS,home:home,load:load,setNum:setNum,S:function(){return S},Z:function(){return Z},KB:function(){return KB},cam:function(){return cam},sx:sx,sy:sy,openP:openP,openK:openK,openMap:openMap,info:info,dex:dex,auto:auto,snapK:snapK,placeK:placeK,putP:putP,hint:hint,scr:function(){return scr}};
  size();home();requestAnimationFrame(frame);
  if(D.fonts&&D.fonts.load)D.fonts.load("24px 'Do Hyeon'",'왕국').then(function(){if(scr==='map')drawMap()},function(){});
})();
