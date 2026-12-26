/* 다각형 왕국: 차시별 스테이지 (1 초대장, 2 도형의 숲, 3 정다각형 성, 4 대각선의 탑, 7 위대한 건축가, 8 색채 축제, 9 시험장)
   5, 6 스테이지는 main.js의 건축 퍼즐이 맡는다. 놀이 하나는 { draw, down, move, up, hint, size } 를 가진 물건이다. */
window.STAGES=function(K){
  var A=K.A,G=K.G,c=K.c,$=function(i){return document.getElementById(i)},INK=A.INK,T=Math.PI*2,KO=G.KO;
  var W=K.W,H=K.H,now=K.now;
  function px(){c.setTransform(K.D(),0,0,K.D(),0,0)}
  function low(){return H()<470}
  function pan(h){$('pan').innerHTML=h||'';var p=h?$('pan').offsetHeight:16;document.body.style.setProperty('--pan',p+'px');return p}
  function area(){var g=$('goalT').offsetHeight;return{l:12,r:W()-12,t:low()?62+Math.min(g,50):Math.max(62+g,120)+8,b:H()-(($('pan').innerHTML?$('pan').offsetHeight:10)+(low()?8:W()<560?74:58))}}
  function on(id,f){var e=$(id);if(e)e.onclick=f;return e}
  function shuffle(L){L=L.slice();for(var i=L.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}return L}
  function dist(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1])}
  function segD(p,a,b){var x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t)}
  function inP(p,V){var o=false;for(var i=0,j=V.length-1;i<V.length;j=i++)if((V[i][1]>p[1])!==(V[j][1]>p[1])&&p[0]<(V[j][0]-V[i][0])*(p[1]-V[i][1])/(V[j][1]-V[i][1])+V[i][0])o=!o;return o}
  function text(t,x,y,s,f,o,al){c.font=s+"px 'Do Hyeon',sans-serif";c.textAlign=al||'center';c.textBaseline='middle';c.lineJoin='round';if(o!==0){c.lineWidth=Math.max(5,s*.24);c.strokeStyle=o||INK;c.strokeText(t,x,y)}c.fillStyle=f||'#fff';c.fillText(t,x,y);c.textBaseline='alphabetic'}
  function line(a,b,w,col){c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
  function dot(p,r,f,w){c.beginPath();c.arc(p[0],p[1],r,0,T);c.fillStyle=f;c.fill();c.lineWidth=w==null?3:w;c.strokeStyle=INK;if(w!==0)c.stroke()}
  function reg(n,r,a){var o=[];for(var i=0;i<n;i++)o.push([Math.cos(a+i*T/n)*r,Math.sin(a+i*T/n)*r]);return o}
  function at(V,x,y,s,r){return V.map(function(p){var q=G.rot(p,r||0,0,0);return[x+q[0]*s,y+q[1]*s]})}
  function pal(x,y,s){c.save();A.pal(c,x,y,s,now());c.restore()}
  function guide(t){K.tip(t)}

  /* ---------- 모양: v 점들, b {변 번호: 굽은 정도}, gap 끊어진 변, circle ---------- */
  function shape(o,x,y,s,st){st=st||{};var V=o.circle?null:at(o.v,x,y,s,o.r),n=V&&V.length;c.lineJoin=c.lineCap='round';
    function run(){c.beginPath();if(o.circle){c.ellipse(x,y,s*(o.rx||1)*.85,s*.85,0,0,T);return}c.moveTo(V[0][0],V[0][1]);for(var i=0;i<n;i++){var p=V[i],q=V[(i+1)%n];if(o.gap===i&&st.open!==false){c.lineTo(p[0]+(q[0]-p[0])*.22,p[1]+(q[1]-p[1])*.22);c.moveTo(p[0]+(q[0]-p[0])*.74,p[1]+(q[1]-p[1])*.74);c.lineTo(q[0],q[1])}else if(o.b&&o.b[i]){var m=ctl(p,q,o.b[i]);c.quadraticCurveTo(m[0],m[1],q[0],q[1])}else c.lineTo(q[0],q[1])}if(o.gap==null)c.closePath()}
    if(st.fill!==0){run();c.globalAlpha=o.gap!=null?.45:1;c.fillStyle=st.fill||o.f||'#f7c873';c.fill();c.globalAlpha=1}
    run();c.lineWidth=st.w||6;c.strokeStyle=st.ink||INK;c.stroke();
    if(st.bad){c.strokeStyle='#ff3b30';c.lineWidth=(st.w||6)+4;if(o.circle){run();c.stroke()}if(o.b)for(var k in o.b){var p=V[k],q=V[(+k+1)%n],m=ctl(p,q,o.b[k]);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(m[0],m[1],q[0],q[1]);c.stroke()}
      if(o.gap!=null){p=V[o.gap];q=V[(o.gap+1)%n];var g=[p[0]+(q[0]-p[0])*.48,p[1]+(q[1]-p[1])*.48];c.beginPath();c.arc(g[0],g[1],s*.36,0,T);c.stroke()}}
    return V}
  function ctl(p,q,b){return[(p[0]+q[0])/2+(q[1]-p[1])*b,(p[1]+q[1])/2-(q[0]-p[0])*b]}
  function isPoly(o){return!o.circle&&!o.b&&o.gap==null}
  function why(o){return o.gap!=null?'선이 끊어져 있어요. 빙 둘러싸인 닫힌 도형인지 봐요':o.circle?'굽은 선으로 되어 있어요. 선분만 있는 도형을 찾아요':'빨간 곳이 굽은 선이에요. 모든 변이 선분인지 봐요'}

  /* ---------- 바탕 ---------- */
  function grass(n){px();if(A.bg(c,n||'forest',W(),H(),.5,.55))return;c.fillStyle='#a9d784';c.fillRect(0,0,W(),H());var r=A.rng(5);c.strokeStyle='#8cc268';c.lineWidth=3;c.lineCap='round';for(var i=0;i<70;i++){var x=r()*W(),y=r()*H();c.beginPath();c.moveTo(x-6,y);c.lineTo(x-2,y-8);c.moveTo(x+2,y);c.lineTo(x+5,y-9);c.stroke()}}
  function blue(col,n){px();if(!n&&A.bg(c,'desk',W(),H(),.5,.5))return;if(n&&A.bg(c,n,W(),H(),.5,.5,n==='night'?'rgba(18,14,58,.5)':0)){if(n==='hall'){var a=area();c.beginPath();if(c.roundRect)c.roundRect(a.l+2,a.t-14,a.r-a.l-4,a.b-a.t+22,20);else c.rect(a.l+2,a.t-14,a.r-a.l-4,a.b-a.t+22);c.fillStyle='rgba(34,66,130,.93)';c.fill();c.lineWidth=5;c.strokeStyle='#e9c46a';c.stroke()}return}c.fillStyle=col||'#2b4f94';c.fillRect(0,0,W(),H());c.strokeStyle='rgba(255,255,255,.09)';c.lineWidth=1;c.beginPath();for(var x=0;x<W();x+=34){c.moveTo(x,0);c.lineTo(x,H())}for(var y=0;y<H();y+=34){c.moveTo(0,y);c.lineTo(W(),y)}c.stroke()}

  /* ==================== 1. 왕국의 초대장: 숨은 모양 찾기 ==================== */
  function s1(){
    var SP=[
     /* 자리는 invite.webp를 가로 1000으로 보았을 때의 점 */
     {n:'지붕',o:{v:[[43,316],[157,206],[272,316]],f:'#e2574c'}},{n:'창문',o:{v:[[86.5,345.5],[148.5,345.5],[148.5,408.5],[86.5,408.5]],f:'#ffe58a'}},
     {n:'시계',o:{circle:1,f:'#fff'},x:380.3,y:260.4,s:49},{n:'성문',o:{v:[[525.3,470],[525.3,418],[567.7,376],[610,418],[610,470]],b:{1:.42,2:.42},f:'#8a5231'}},
     {n:'연',o:{v:[[562.5,48.5],[616,105.5],[562.5,183.5],[508.5,105.5]],f:'#f3a3c4'}},{n:'표지판',o:{v:reg(8,49,T/16).map(function(p){return[p[0]+721,p[1]+339.5]}),f:'#d9443c'}},
     {n:'벌집',o:{v:reg(6,46,0).map(function(p){return[p[0]+839.3,p[1]+247]}),f:'#f8c33a'}},{n:'새집',o:{v:[[898.5,336],[946,286.5],[994,336],[979,387.5],[914,387.5]],f:'#5fb0e8'}}];
    SP.forEach(function(s){if(!s.o.circle)s.V=s.o.v});
    var fnd=[],big=null,pn=0,st=0,pick=[],bad=0,miss=0,hn=0,dn=null,VX=1000,VY=562.5;
    function view(){var a={t:0,b:H()-(st?0:0)},z=Math.max(H()/VY,W()/VX);if(W()/H()>VX/VY)z=H()/VY;var x0=W()-VX*z;return{z:z,x:x0>0?x0/2:Math.max(x0,Math.min(0,x0/2+pn)),y:H()-VY*z}}
    function goal(){K.goalT(st?'<b>선분</b>으로만 둘러싸인 모양 모두 고르기':'숨은 모양 찾기 <b>'+fnd.length+'/8</b>')}
    function scene(){var v=view();if(v.x>0){/* 화면이 그림보다 넓으면 장면을 다 보이게 가운데 놓고 금빛 액자를 두른다 */if(!A.bg(c,'meadow',W(),H(),.5,.5,'rgba(60,40,90,.55)')){c.fillStyle='#43294a';c.fillRect(0,0,W(),H())}c.fillStyle='#e9b949';c.fillRect(v.x-8,0,VX*v.z+16,H())}c.save();c.translate(v.x,v.y);c.scale(v.z,v.z);if(A.IM.invite)c.drawImage(A.IM.invite,0,0,VX,VY);else{c.fillStyle='#c4e6ef';c.fillRect(0,0,VX,VY);c.fillStyle='#8fcf74';c.fillRect(0,380,VX,VY-380)}
      SP.forEach(function(s,i){var f=fnd.indexOf(i)>=0;if(!A.IM.invite)shape(s.o,s.x||0,s.y||0,s.s||1,{w:5});
        if(f){shape(s.o,s.x||0,s.y||0,s.s||1,{w:8,fill:0,ink:'#fff'});shape(s.o,s.x||0,s.y||0,s.s||1,{w:4,fill:0,ink:'#d9443c'})}});
      c.restore();var a=.62*(1-fnd.length/8);if(a>0){c.fillStyle='rgba(224,228,238,'+a+')';c.fillRect(0,0,W(),H())}
      /* 못 찾은 모양은 가끔 반짝인다 */
      SP.forEach(function(s,i){if(fnd.indexOf(i)>=0)return;var p=mid(s),x=v.x+p[0]*v.z,y=v.y+p[1]*v.z,k=(now()*.45+i*.37)%1;if(k<.35||s.hot>now()){var r=(Math.sin(k/.35*Math.PI))*13;if(s.hot>now())r=16+Math.sin(now()*8)*5;spark(x+16,y-14,r)}})}
    function dotS(p,r,f){c.beginPath();c.arc(p[0],p[1],r,0,T);c.fillStyle=f;c.fill();c.lineWidth=5;c.strokeStyle=INK;c.stroke()}
    function mid(s){if(s.x)return[s.x,s.y];var x=0,y=0;s.V.forEach(function(p){x+=p[0];y+=p[1]});return[x/s.V.length,y/s.V.length]}
    function norm(s){if(s.o.circle)return s.o;var m=mid(s),R=Math.max.apply(0,s.V.map(function(p){return dist(p,m)}));return{v:s.V.map(function(p){return[(p[0]-m[0])/R,(p[1]-m[1])/R]}),b:s.o.b,f:s.o.f}}
    function cells(){var a=area(),n=8,co=W()>H()?4:2,ro=n/co,w=Math.min(190,(a.r-a.l)/co),h=Math.min(170,(a.b-a.t)/ro),x0=W()/2-w*co/2,y0=(a.t+a.b)/2-h*ro/2;return SP.map(function(s,i){return{x:x0+(i%co+.5)*w,y:y0+(Math.floor(i/co)+.5)*h,w:w-12,h:h-12}})}
    function card(q,sel){c.beginPath();if(c.roundRect)c.roundRect(q.x-q.w/2,q.y-q.h/2,q.w,q.h,16);else c.rect(q.x-q.w/2,q.y-q.h/2,q.w,q.h);c.fillStyle=sel?'#ffe58a':'#fff8e8';c.fill();c.lineWidth=sel?6:3;c.strokeStyle=INK;c.stroke()}
    var me={t:function(){var v=view();return st?{c:cells().map(function(q,i){return[q.x,q.y,isPoly(norm(SP[i]))]})}:{f:fnd,big:!!big,pn:pn,p:SP.map(function(s){var m=mid(s);return[v.x+m[0]*v.z,v.y+m[1]*v.z]})}},init:function(){goal();guide('왕국 곳곳에 숨은 모양을 찾아 눌러요')},
      hint:function(){hn++;if(!st){var L=SP.filter(function(s,i){return fnd.indexOf(i)<0});if(L[0]){L[0].hot=now()+4;var v=view(),m=mid(L[0]);pn=W()/2-m[0]*v.z-(W()-VX*v.z)/2}}else guide('손가락으로 테두리를 따라가 봐요. 굽은 곳이 있나요?')},
      draw:function(){px();if(!st){scene();if(big){c.fillStyle='rgba(47,27,54,.6)';c.fillRect(0,0,W(),H());var s=norm(SP[big.i]),R=Math.min(W(),H())*.27,x=W()/2,y=H()*.46,k=Math.min(1,(now()-big.a)*3),q=now()-big.a-.5;shape(s,x,y,R*K.ease(k),{w:8});if(!s.circle){var V=at(s.v,x,y,R);V.forEach(function(p,i){if(q<i*.28)return;var z=V[(i+1)%V.length];if(s.b&&s.b[i]){var m=ctl(p,z,s.b[i]);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(m[0],m[1],z[0],z[1]);c.lineWidth=9;c.strokeStyle='#ff9d3b';c.stroke()}else line(p,z,9,'#5fb0e8')})}
            text(SP[big.i].n,x,y+R+40,34,'#fff');text(s.circle?'굽은 선으로 둘러싸여 있어요':s.b?'선분과 굽은 선이 함께 있어요':'선분 '+s.v.length+'개로 둘러싸여 있어요',x,y+R+78,24,'#ffe58a')}}
        else{grass('meadow');cells().forEach(function(q,i){var s=norm(SP[i]);card(q,pick.indexOf(i)>=0);shape(s,q.x,q.y+4,Math.min(q.w,q.h)*.36,{w:5,bad:bad>now()&&!isPoly(s)&&pick.indexOf(i)>=0});if(bad>now()&&isPoly(s)&&pick.indexOf(i)<0){c.lineWidth=6;c.strokeStyle='#f8a51a';c.strokeRect(q.x-q.w/2,q.y-q.h/2,q.w,q.h)}})}},
      down:function(x,y){dn=[x,y,pn,0]},
      move:function(x,y){if(!dn)return;dn[3]=Math.max(dn[3],Math.abs(x-dn[0]));if(!st&&!big&&dn[3]>8){var v=view(),lim=(VX*v.z-W())/2;pn=lim>0?Math.max(-lim,Math.min(lim,dn[2]+x-dn[0])):0}},
      up:function(x,y,no){if(!dn||no||dn[3]>10){dn=null;return}dn=null;
        if(st){cells().forEach(function(q,i){if(Math.abs(x-q.x)<q.w/2&&Math.abs(y-q.y)<q.h/2){var j=pick.indexOf(i);j>=0?pick.splice(j,1):pick.push(i);K.FX.pick();var b=$('ok1');if(b)b.classList.toggle('pulse',pick.length>=4)}});return}
        if(big){if(now()-big.a<.6)return;big=null;if(fnd.length===8)next();return}
        var v=view(),p=[(x-v.x)/v.z,(y-v.y)/v.z],b=-1,bd=1e9;SP.forEach(function(s,i){if(fnd.indexOf(i)>=0)return;var m=mid(s),d=dist(m,p),hit=s.o.circle?d<s.s+10:inP(p,s.V)||d<44;if(hit&&d<bd){bd=d;b=i}});
        if(b>=0){fnd.push(b);big={i:b,a:now()};K.FX.star(fnd.length%3);K.tip('');goal()}else K.FX.turn()}};
    function next(){st=1;goal();pan('<button class="b red" id="ok1">다 골랐어요</button>');guide('찾은 모양을 살펴보고 선분으로만 둘러싸인 것을 모두 눌러요');on('ok1',function(){var w=SP.filter(function(s,i){return isPoly(s.o)!==(pick.indexOf(i)>=0)});if(w.length){miss++;bad=now()+3;K.FX.bad();K.tip(w.some(function(s){return!isPoly(s.o)})?'빨간 곳은 굽은 선이에요':'선분으로만 된 모양이 더 있어요',3000,1)}
        else K.modal('<h2>또각이의 초대장</h2><canvas id="palc"></canvas><p>잘 찾았어요! 선분으로만 둘러싸인 도형에는 이름이 있어요. 그 이름을 알면 무너진 왕국을 다시 지을 수 있어요.</p><p><b>첫 번째 임무:</b> 도형의 숲으로 가서 울타리를 고쳐 주세요.</p><button class="b red pulse" data-a="ok">임무 받기</button>',{ok:function(){K.clearS(1,[1,miss===0,hn===0].map(Number),{h:hn,m:miss,lab:['모양 8개 모두 찾기','한 번에 바르게 고르기','힌트 없이 찾기']})}}),palIn('palc')})}
    K.stage('왕국의 초대장',me)}
  function spark(x,y,r){if(r<=1)return;c.beginPath();for(var i=0;i<8;i++){var a=i*T/8-Math.PI/2,q=i%2?r*.32:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle='#fff';c.fill();c.lineWidth=2.500;c.strokeStyle='#d9443c';c.stroke()}
  function palIn(id){var q=$(id),d=K.D();if(!q)return;q.width=130*d;q.height=120*d;q.style.width='130px';q.style.height='120px';var g=q.getContext('2d');g.scale(d,d);A.pal(g,65,66,84,1)}

  /* ==================== 2-1. 울타리 고치기: 다각형 가려내기 ==================== */
  var SHP=[{v:reg(3,1,-1.57)},{v:[[-.9,-.6],[.8,-.75],[.95,.6],[-.7,.7]]},{v:reg(5,1,-1.3)},{v:reg(6,1,.2)},{v:[[-.95,.7],[-.6,-.7],[.95,.55]]},{v:[[-.6,-.8],[.6,-.8],[1,.2],[0,.95],[-1,.2]]},{v:[[-.9,-.4],[.1,-.9],[.9,-.2],[.5,.8],[-.6,.8]]},
    {circle:1},{v:[[-.9,.5],[.9,.5]],b:{1:.9}},{v:reg(3,1,-1.57),gap:1},{v:[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]],gap:3},{v:[[-.8,-.6],[.8,-.6],[.8,.7],[-.8,.7]],b:{0:.42}},{v:[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]],b:{1:-.35,3:-.35}}];
  var HARD=[{v:[[-.9,-.7],[.9,-.7],[.9,0],[.05,0],[.05,.8],[-.9,.8]]},{v:reg(7,1,.3)},{v:reg(8,1,.39)},{v:[[-1,-.25],[1,-.7],[.9,.1],[-.8,.7]]},{v:[[0,-1],[.35,.15],[.8,.9],[-.8,.9]]},
    {v:reg(6,1,.2),gap:4},{v:reg(5,1,-1.57),b:{2:.3}},{circle:1,rx:1.150},{v:[[-.9,-.3],[0,-.9],[.9,-.3],[.6,.8],[-.6,.8]],gap:3},{v:[[-1,.6],[0,-.8],[1,.6]],b:{2:.25}}];
  var FC=['#f7c873','#8fcf74','#f59a78','#b7a5ea','#74c8d8','#f3a3c4'];
  function fence(title,list,exam,cb){
    var L=shuffle(list).map(function(o,i){return{o:Object.assign({f:FC[i%6]},o),i:i,x:0,y:0,at:null,bad:0,tried:0}}),need=L.filter(function(q){return isPoly(q.o)}).length,got=0,dr=null,miss=0,hn=0,first=0,end=0,sl=[],sz=40;
    function lay(){var a=area(),w=a.r-a.l,h=a.b-a.t,pt=W()<H(),fh=pt?h*.27:h*.36;sl=[];var gw=w/need;for(var i=0;i<need;i++)sl.push([a.l+gw*(i+.5),a.t+fh*.62]);var free=L,co=pt?4:Math.min(L.length,Math.ceil(L.length/2)),ro=Math.ceil(free.length/co),cw=w/co,ch=(h-fh)/ro;sz=Math.min(cw,ch)*.36;sl.s=Math.min(gw*.42,fh*.34,54);free.forEach(function(q,i){q.hx=a.l+cw*(i%co+.5);q.hy=a.t+fh+ch*(Math.floor(i/co)+.5);if(!dr||dr!==q){q.x=q.hx;q.y=q.hy}});sl.y=a.t+fh}
    function goal(){K.goalT('울타리에 <b>다각형</b>만 끼우기 <b>'+got+'/'+need+'</b>')}
    var me={t:function(){return{y:sl.y,L:L.map(function(q){return[q.hx,q.hy,isPoly(q.o),!!q.at]})}},init:function(){goal();guide(exam?'다각형만 골라 울타리를 막아요':'선분으로만 둘러싸인 도형을 다각형이라고 해요. 다각형을 끌어다 울타리에 끼워요')},size:lay,
      hint:exam?null:function(){hn++;var q=L.filter(function(q){return!q.at&&!isPoly(q.o)&&!q.known})[0];if(q){q.known=1;q.bad=now()+3.5;guide(why(q.o))}else guide('남은 도형은 모두 다각형이에요')},
      draw:function(){grass();var s=sl.s,a=sl[0],z=sl[sl.length-1];if(!a)return;
        for(var k=0;k<5;k++){var x=W()*(.12+k*.19)+Math.sin(now()*.7+k)*14,y=a[1]-s*.95-Math.abs(Math.sin(now()*2.200+k*1.7))*(end?22:7);sheep(x,y,Math.max(15,s*.5),Math.abs(Math.sin(now()*2.200+k*1.7))>.55)}
        [-.45,.45].forEach(function(o){rail(a[1]+s*o,Math.max(10,s*.3))});
        sl.forEach(function(p,i){var g=(z[0]-a[0])/(sl.length-1)/2;post(p[0]-g,p[1],s);if(i===sl.length-1)post(p[0]+g,p[1],s);if(i>=got){c.beginPath();c.arc(p[0],p[1],s*.92,0,T);c.fillStyle='rgba(47,27,54,.32)';c.fill();c.setLineDash([8,8]);c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.setLineDash([])}});
        L.forEach(function(q){if(q===dr)return;var X=q.at?sl[q.at-1][0]:q.x,Y=q.at?sl[q.at-1][1]:q.y;if(!q.at&&q.back){var t=Math.min(1,(now()-q.back)*4);X=q.fx+(q.hx-q.fx)*t;Y=q.fy+(q.hy-q.fy)*t}c.globalAlpha=q.out?.4:1;shape(q.o,X,Y,q.at?s*.86:sz,{w:q.at?4:6,bad:q.bad>now()});c.globalAlpha=1});
        if(dr){shape(dr.o,dr.x,dr.y,sz*1.08,{w:6})}
        if(end&&now()>end){end=0;me.draw=function(){};cb({miss:miss,hint:hn,first:first,total:L.length})}},
      down:function(x,y){if(end)return;var b=null,d=Math.max(sz*1.15,34);L.forEach(function(q){if(q.at)return;var e=dist([x,y],[q.hx,q.hy]);if(e<d){d=e;b=q}});if(b){dr=b;dr.back=0;dr.ox=x-b.hx;dr.oy=y-b.hy;dr.x=b.hx;dr.y=b.hy;K.FX.pick()}},
      move:function(x,y){if(dr){dr.x=x-dr.ox;dr.y=y-dr.oy}},
      up:function(x,y,no){if(!dr)return;var q=dr;dr=null;q.fx=q.x;q.fy=q.y;q.back=now();if(no||q.y>sl.y+sz*.2)return;
        if(isPoly(q.o)){q.at=++got;if(!q.tried)first++;K.FX.put(2);K.burst(sl[got-1][0],sl[got-1][1],14);goal();K.tip('');if(got===need){first+=L.filter(function(e){return!isPoly(e.o)&&!e.tried}).length;end=now()+1.1;K.FX.up()}}
        else{miss++;q.tried=1;q.bad=now()+3;K.FX.bad();K.tip(why(q.o),3200,1)}}};
    K.stage(title,me)}
  /* 가로대: 울타리 기둥 그림의 몸통을 눕혀 이어 붙인다 */
  function rail(y,h){if(!A.IM.props){line([0,y],[W(),y],h,INK);line([0,y],[W(),y],h-4,'#c98f5c');return}var L=h*4.6;c.save();c.shadowColor='rgba(50,30,20,.35)';c.shadowBlur=5;c.shadowOffsetY=3;for(var x=0;x<W();x+=L){c.save();c.translate(x,y);c.rotate(-Math.PI/2);c.drawImage(A.IM.props,2*288+127,62,33,152,-h/2,0,h,L+1);c.restore()}c.restore()}
  function post(x,y,s){if(A.prop(c,2,x,y+s*1.15,s*2.350/224,143,254))return;c.beginPath();c.moveTo(x-s*.16,y+s*1.15);c.lineTo(x-s*.16,y-s*.95);c.lineTo(x,y-s*1.2);c.lineTo(x+s*.16,y-s*.95);c.lineTo(x+s*.16,y+s*1.15);c.closePath();c.fillStyle='#a8693f';c.fill();c.lineWidth=4;c.strokeStyle=INK;c.lineJoin='round';c.stroke()}
  function sheep(x,y,s,up){if(A.prop(c,up?1:0,x,y+s*.95,s*2.7/200,144,up?232:241))return;[-.4,.4].forEach(function(o){line([x+o*s,y+s*.4],[x+o*s,y+s*.95],s*.17,INK)});c.beginPath();[[0,0,.62],[-.5,.05,.42],[.5,.05,.42],[-.25,-.35,.42],[.25,-.35,.42]].forEach(function(p){c.moveTo(x+p[0]*s+p[2]*s,y+p[1]*s);c.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,T)});c.lineWidth=6;c.strokeStyle=INK;c.stroke();c.fillStyle='#fff';c.fill();c.beginPath();c.ellipse(x+s*.62,y-s*.12,s*.3,s*.36,0,0,T);c.fillStyle='#5a4660';c.fill();c.beginPath();c.arc(x+s*.7,y-s*.2,s*.08,0,T);c.fillStyle='#fff';c.fill()}

  /* ==================== 2-2. 도형 조사단: 변과 꼭짓점 세기 ==================== */
  function survey(title,list,cb){
    var i=0,L=list,sd=[],vx=[],miss=0,hn=0,first=0,fail=0,nag=0,fly=0,ns=[3,4,5,6,7,8].filter(function(n){return L.some(function(o){return o.v.length===n})||n<7}),bk={};
    function P(){var a=area(),s=Math.min((a.r-a.l)*.36,(a.b-a.t)*.42);return at(L[i].v,(a.l+a.r)/2,(a.t+a.b)/2,s)}
    function goal(){K.goalT('변과 꼭짓점을 모두 눌러 세기 <b>'+(i+1)+'/'+L.length+'</b>')}
    function cards(){pan('<div class="box">'+ns.map(function(n){return'<button class="b sm" data-n="'+n+'" style="background:'+A.COL[n][1]+'">변 '+n+'개'+(bk[n]?'<br>'+KO[n]:'')+'</button>'}).join('')+'</div>');[].forEach.call($('pan').querySelectorAll('[data-n]'),function(b){b.onclick=function(){choose(+b.dataset.n)}})}
    function choose(n){if(fly)return;var N=L[i].v.length;if(sd.length<N||vx.length<N){nag=now()+3;K.FX.bad();K.tip(sd.length<N?'아직 세지 않은 변이 있어요':'아직 세지 않은 꼭짓점이 있어요',2600,1);return}
      if(n!==N){miss++;fail=1;nag=0;K.FX.bad();K.tip('파란 변에 적힌 수를 다시 봐요. 마지막 수가 변의 수예요',3200,1);return}
      if(!fail)first++;bk[N]=1;fly=now();K.FX.up();var a=area();K.burst(W()/2,(a.t+a.b)/2,30);K.say(W()/2,a.t+30,'변이 '+N+'개라서 '+KO[N]+'!','#ffe58a');cards();setTimeout(function(){if(K.Q()!==me)return;fly=0;fail=0;sd=[];vx=[];i++;if(i>=L.length){i--;me.draw=function(){grass()};cb({miss:miss,hint:hn,first:first,total:L.length})}else{goal();if(i===1)guide('변의 수가 같은 도형끼리 모아요')}},1500)}
    var me={t:function(){return{V:P(),sd:sd,vx:vx,fly:fly,i:i}},init:function(){goal();cards();guide('변(선분)과 꼭짓점(두 변이 만나는 점)을 하나씩 눌러요')},
      hint:function(){hn++;nag=now()+4;guide('깜박이는 곳을 눌러 세어요. 변을 다 세면 아래에서 고르세요')},
      draw:function(){grass();var V=P(),n=V.length,s=fly?Math.max(.05,1-Math.max(0,now()-fly-.9)*2):1;if(fly){var m=[W()/2,(area().t+area().b)/2];V=V.map(function(p){return[m[0]+(p[0]-m[0])*s,m[1]+(p[1]-m[1])*s]})}
        A.P(c,V);c.fillStyle=fly?A.COL[n][0]:'#fff8e8';c.fill();c.lineJoin='round';c.lineWidth=12;c.strokeStyle=INK;c.stroke();
        V.forEach(function(p,k){var q=V[(k+1)%n],o=sd.indexOf(k),fl=nag>now()&&Math.sin(now()*10)>0;line(p,q,o>=0?9:7,o>=0?'#2f8fe8':fl?'#f8c33a':'#fff')});
        V.forEach(function(p,k){var o=vx.indexOf(k),fl=nag>now()&&Math.sin(now()*10)>0;dot(p,o>=0?17:14,o>=0?'#d9443c':fl?'#f8c33a':'#fff',4);if(o>=0)text(o+1,p[0],p[1]+1,20,'#fff',0)});
        V.forEach(function(p,k){var q=V[(k+1)%n],o=sd.indexOf(k);if(o<0)return;var m=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=dist(p,q),nx=(q[1]-p[1])/d,ny=-(q[0]-p[0])/d;if(inP([m[0]+nx*6,m[1]+ny*6],V)){nx=-nx;ny=-ny}text(o+1,m[0]+nx*26,m[1]+ny*26,26,'#fff','#1f5fa8')});
        var a=area();text('변 '+sd.length+'개',W()/2-62,a.t+12,24,'#fff','#1f5fa8');text('꼭짓점 '+vx.length+'개',W()/2+62,a.t+12,24,'#fff','#a82f2a')},
      down:function(x,y){if(fly)return;var V=P(),n=V.length,b=-1,d=30;V.forEach(function(p,k){var e=dist(p,[x,y]);if(e<d){d=e;b=k}});if(b>=0){if(vx.indexOf(b)<0){vx.push(b);K.FX.star(vx.length%3)}return chk()}d=26;V.forEach(function(p,k){var e=segD([x,y],p,V[(k+1)%n]);if(e<d){d=e;b=k}});if(b>=0&&sd.indexOf(b)<0){sd.push(b);K.FX.put(sd.length)}chk()}};
    function chk(){var n=L[i].v.length;if(sd.length===n&&vx.length===n)guide('다 세었어요! 변이 몇 개인지 아래에서 골라요')}
    K.stage(title,me)}
  function s2(){fence('도형의 숲',SHP,false,function(r1){K.modal('<h2>울타리를 고쳤어요!</h2><canvas id="palc"></canvas><p>선분으로만 둘러싸인 도형을 <b>다각형</b>이라고 해요.</p><p>이제 다각형을 자세히 조사해서 이름을 붙여 줄까요?</p><button class="b red pulse" data-a="ok">도형 조사하러 가기</button>',{ok:function(){
      survey('도형의 숲',[{v:reg(3,1,-1.2)},{v:[[-1,-.5],[.7,-.8],[1,.4],[-.5,.8]]},{v:[[-.7,-.8],[.5,-.9],[1,.2],[.1,.9],[-1,.4]]},{v:[[-.9,-.8],[0,-.35],[.9,-.8],[0,.9]]},{v:[[-.9,-.9],[.1,-.9],[.1,0],[.9,0],[.9,.85],[-.9,.85]]},{v:reg(6,1,.3)}],function(r2){
        K.lr('poly',r1.first,r1.total);K.lr('cnt',r2.first,r2.total);['tri','sq','pen','hex'].forEach(function(s){K.found(s,'도형의 숲')});var m=r1.miss+r2.miss,h=r1.hint+r2.hint;K.clearS(2,[1,m<=2,m===0&&h===0].map(Number),{h:h,m:m,lab:['울타리 고치고 도형 6개 조사하기','잘못 고르기 2번 이하','힌트 없이 한 번에 해내기']})})}});palIn('palc')})}

  /* ==================== 3. 정다각형 성: 재어 보고 가려내기 ==================== */
  function rc(a,b){return[[0,0],[a,0],[a,b],[0,b]]}
  function para(a,b,d){var r=d*Math.PI/180;return[[0,0],[a,0],[a-b*Math.cos(Math.PI-r),b*Math.sin(r)],[-b*Math.cos(Math.PI-r),b*Math.sin(r)]]}
  function sh(k){return G.SH[k].v.map(function(p){return p.slice()})}
  function measure(title,list,need,exam,cb){
    var L=list.map(function(o){var V=o.v,n=V.length,l=V.map(function(p,i){return Math.round(dist(p,V[(i+1)%n])*o.u*10)/10}),g=V.map(function(p,i){var a=V[(i+n-1)%n],b=V[(i+1)%n],t=Math.abs(Math.atan2(a[1]-p[1],a[0]-p[0])-Math.atan2(b[1]-p[1],b[0]-p[0]))*180/Math.PI;return Math.round(t>180?360-t:t)});var x=V.map(function(p){return p[0]}),y=V.map(function(p){return p[1]}),mx=(Math.min.apply(0,x)+Math.max.apply(0,x))/2,my=(Math.min.apply(0,y)+Math.max.apply(0,y))/2,R=Math.max.apply(0,V.map(function(p){return Math.hypot(p[0]-mx,p[1]-my)}));
      return{v:V.map(function(p){return[(p[0]-mx)/R,(p[1]-my)/R]}),l:l,g:g,n:n,ok:l.every(function(q){return q===l[0]})&&g.every(function(q){return q===g[0]}),r:o.r||0}});
    var i=0,ms=[],ma=[],miss=0,hn=0,first=0,fail=0,cols=[],nag=0,anim=0,hold=0,LC=['#5fd0ff','#ffb03a','#f58ad0'],AC=['#ff7b6b','#7be08a','#c9a5ff'];
    function P(){var a=area(),pt=W()<H(),w=(a.r-a.l)*(pt?1:.66),h=(a.b-a.t)*(pt?.72:1),s=Math.min(w*.36,h*.38);return{V:at(L[i].v,a.l+w/2,a.t+h/2,s,L[i].r),x:a.l+w/2,y:a.t+h/2,s:s}}
    function goal(){K.goalT('정다각형 기둥 세우기 <b>'+cols.length+'/'+need+'</b>')}
    function kind(A0,m){var u=[];m.forEach(function(k){if(u.indexOf(A0[k])<0)u.push(A0[k])});return u}
    function btn(){pan('<button class="b gold" id="yes">왕궁 기둥으로 세우기</button><button class="b" id="no">정다각형이 아니에요</button>');on('yes',function(){judge(true)});on('no',function(){judge(false)})}
    function judge(y){if(anim)return;var q=L[i],l=kind(q.l,ms),g=kind(q.g,ma);
      if(y&&(l.length>1||g.length>1)){miss++;fail=1;K.FX.bad();K.tip(l.length>1?'변의 길이를 다시 봐요. 색이 다른 변은 길이가 달라요':'각의 크기를 다시 봐요. 색이 다른 각은 크기가 달라요',3400,1);return}
      if(y&&(ms.length<q.n||ma.length<q.n)){nag=now()+3;K.FX.turn();K.tip(ms.length<q.n?'아직 재지 않은 변이 있어요. 모두 재어 봐요':'각의 크기도 모두 재어 봐요',2800);return}
      if(!y&&l.length<2&&g.length<2){if(ms.length===q.n&&ma.length===q.n){miss++;fail=1;K.FX.bad();K.tip('변의 길이도 모두 같고 각의 크기도 모두 같아요. 다시 생각해 봐요',3600,1)}else{nag=now()+3;K.FX.turn();K.tip('다른 곳을 찾아야 해요. 변과 각을 더 재어 봐요',2800)}return}
      if(!fail)first++;anim=now();if(y){cols.push(q);K.FX.up();K.say(W()/2,area().t+34,(q.n===4?'정사각형':'정'+KO[q.n])+' 기둥!','#ffe58a')}else{K.FX.gar();K.say(W()/2,area().t+34,l.length>1&&g.length<2&&ma.length===q.n?'각은 같아도 변의 길이가 달라요':g.length>1&&l.length<2&&ms.length===q.n?'변은 같아도 각의 크기가 달라요':l.length>1?'변의 길이가 달라요!':'각의 크기가 달라요!','#ffe58a')}
      goal();setTimeout(function(){if(K.Q()!==me)return;anim=0;fail=0;ms=[];ma=[];i++;if(i>=L.length){i--;me.done=1;cb({miss:miss,hint:hn,first:first,total:L.length})}},1500)}
    function touch(x,y){if(anim||me.done)return;var p=P(),V=p.V,n=V.length,b=-1,d=Math.min(40,p.s*.3);V.forEach(function(q,k){var e=dist(q,[x,y]);if(e<d){d=e;b=k}});if(b>=0){if(ma.indexOf(b)<0){ma.push(b);K.FX.star(ma.length%3)}return}d=22;V.forEach(function(q,k){var e=segD([x,y],q,V[(k+1)%n]);if(e<d){d=e;b=k}});if(b>=0&&ms.indexOf(b)<0){ms.push(b);K.FX.put(1)}}
    /* 돌기둥: 받침, 둥근 몸, 머릿돌 위에 정다각형 장식을 앞에서 본 모습 그대로 세운다. t는 올라온 정도 */
    function pillar(x,y,w,h,q,t){var R=Math.min(w*.46,h*.24),bw=w*.92,bh=Math.min(bw*.43,h*.2),sw=w*.44,ch=Math.max(7,h*.055),top=y-(h-R*1.9)*t,V=reg(q.n,R,q.n%2?-Math.PI/2:-Math.PI/2+Math.PI/q.n),sy=top-ch*2,g,my=Math.max.apply(0,V.map(function(p){return p[1]}));
      function stone(X,Y,ww,hh,r){c.beginPath();if(c.roundRect)c.roundRect(X-ww/2,Y,ww,hh,r||0);else c.rect(X-ww/2,Y,ww,hh);c.fillStyle='#e6dccf';c.fill();var tx=A.stone&&A.stone(c,X-ww/2,Y,sw*2.6);if(tx){c.globalAlpha=.45;c.fillStyle=tx;c.fill();c.globalAlpha=1}g=c.createLinearGradient(X-ww/2,0,X+ww/2,0);[[0,'rgba(50,34,78,.42)'],[.16,'rgba(255,255,255,.12)'],[.34,'rgba(255,255,255,.5)'],[.6,'rgba(120,100,150,.08)'],[1,'rgba(46,30,72,.62)']].forEach(function(k){g.addColorStop(k[0],k[1])});c.fillStyle=g;c.fill()}
      c.save();g=c.createRadialGradient(x,sy-R,R*.2,x,sy-R,R*2.1);g.addColorStop(0,'rgba(255,226,130,.5)');g.addColorStop(1,'rgba(255,226,130,0)');c.fillStyle=g;c.fillRect(x-R*2.1,sy-R*3.1,R*4.2,R*4.2);
      stone(x,top,sw,Math.max(1,y-bh*.6-top));stone(x,top-ch*.2,sw*1.22,ch,ch*.3);stone(x,top-ch*1.2,sw*1.6,ch*1.1,ch*.3);
      if(!A.prop(c,10,x,y,bw/202,143.5,216)){stone(x,y-bh,bw*.75,bh/2);stone(x,y-bh/2,bw,bh/2)}
      V=V.map(function(p){return[x+p[0],sy+ch*.8-my+p[1]]});c.shadowColor='rgba(20,10,50,.5)';c.shadowBlur=8;c.shadowOffsetY=3;c.lineJoin='round';A.P(c,V);c.fillStyle='#f3c44e';c.fill();c.lineWidth=R*.2;c.strokeStyle='#f3c44e';c.stroke();c.shadowColor='transparent';
      c.lineWidth=1.5;c.strokeStyle='#a8731c';A.P(c,V.map(function(p){return[x+(p[0]-x)*.98,p[1]]}));g=c.createLinearGradient(x-R,V[0][1],x+R*.6,sy);g.addColorStop(0,A.COL[q.n][1]);g.addColorStop(.6,A.COL[q.n][0]);g.addColorStop(1,A.COL[q.n][2]);A.P(c,V);c.fillStyle=g;c.fill();c.stroke();c.restore()}
    var me={t:function(){return{V:P().V,ok:L[i].ok,ms:ms,ma:ma,anim:anim,i:i}},init:function(){goal();btn();guide('변을 누르면 길이를, 꼭짓점을 누르면 각의 크기를 재요. 쓱 문질러도 돼요')},
      hint:exam?null:function(){hn++;var q=L[i],k=q.l.findIndex(function(v){return v!==q.l[0]}),j=q.g.findIndex(function(v){return v!==q.g[0]});if(q.ok){nag=now()+3;guide('모두 재었을 때 길이도 같고 각도 같으면 정다각형이에요')}else if(k>0){[0,k].forEach(function(e){if(ms.indexOf(e)<0)ms.push(e)});guide('두 변의 길이를 견주어 봐요')}else{[0,j].forEach(function(e){if(ma.indexOf(e)<0)ma.push(e)});guide('두 각의 크기를 견주어 봐요')}},
      draw:function(){blue(0,'hall');if(me.done)return;var p=P(),V=p.V,q=L[i],n=q.n,cx=p.x,cy=p.y,t=anim?Math.max(0,now()-anim-.7)*2.4:0,fl=nag>now()&&Math.sin(now()*10)>0;
        var a=area(),pt=W()<H(),gx=pt?W()/2:a.l+(a.r-a.l)*.83,gw=pt?Math.min(330,W()-40):(a.r-a.l)*.3,by=a.b-6,ph=pt?(a.b-a.t)*.17:(a.b-a.t)*.5;c.save();c.translate(gx,by-14);c.scale(1,Math.min(.16,ph*.3/gw));var fg=c.createRadialGradient(0,0,0,0,0,gw*.54);fg.addColorStop(0,'rgba(10,16,60,.6)');fg.addColorStop(.7,'rgba(10,16,60,.4)');fg.addColorStop(1,'rgba(10,16,60,0)');c.fillStyle=fg;c.beginPath();c.arc(0,0,gw*.54,0,T);c.fill();c.restore();
        for(var k=0;k<need;k++){var X=gx-gw/2+gw*(k+.5)/need;if(cols[k])pillar(X,by-10,gw/need*.95,ph*.98,cols[k],cols[k]===q&&anim?Math.min(1,Math.max(.05,(now()-anim)*1.5)):1);else{var pw=gw/need*.95,sw=pw*.44;c.globalAlpha=.55;A.prop(c,10,X,by-10,pw*.92/202,143.5,216);c.globalAlpha=1;c.setLineDash([6,7]);c.lineWidth=2.500;c.strokeStyle='rgba(255,255,255,.55)';var bh=Math.min(pw*.4,ph*.2);c.strokeRect(X-sw/2,by-10-ph*.6,sw,ph*.6-bh);c.setLineDash([])}}
        c.save();if(t>0){var yes=cols[cols.length-1]===q;c.translate(yes?(gx-cx)*Math.min(1,t):0,yes?0:t*t*H()*.6);c.globalAlpha=Math.max(0,1-t)}
        A.P(c,V);c.fillStyle='rgba(255,255,255,.16)';c.fill();
        V.forEach(function(v,k){if(ma.indexOf(k)<0)return;var a0=V[(k+n-1)%n],b=V[(k+1)%n],s=Math.atan2(b[1]-v[1],b[0]-v[0]),e=Math.atan2(a0[1]-v[1],a0[0]-v[0]),R=p.s*.24;c.beginPath();c.moveTo(v[0],v[1]);c.arc(v[0],v[1],R,s,e);c.closePath();c.fillStyle=AC[kind(q.g,ma).indexOf(q.g[k])%3];c.globalAlpha*=.85;c.fill();c.globalAlpha=t>0?Math.max(0,1-t):1});
        V.forEach(function(v,k){var b=V[(k+1)%n],o=ms.indexOf(k)>=0;line(v,b,o?9:6,o?LC[kind(q.l,ms).indexOf(q.l[k])%3]:fl?'#f8c33a':'#fff')});
        V.forEach(function(v,k){var o=ma.indexOf(k)>=0;dot(v,o?8:11,o?'#fff':fl?'#f8c33a':'#fff',3)});
        var fs=Math.max(17,Math.min(25,p.s*.17));V.forEach(function(v,k){var b=V[(k+1)%n];if(ms.indexOf(k)>=0){var m=[(v[0]+b[0])/2,(v[1]+b[1])/2],d=dist(m,[cx,cy])||1;text(q.l[k]+' cm',m[0]+(m[0]-cx)/d*30,m[1]+(m[1]-cy)/d*22,fs,LC[kind(q.l,ms).indexOf(q.l[k])%3],'#1d3568')}
          if(ma.indexOf(k)>=0){var d2=dist(v,[cx,cy])||1;text(q.g[k]+'°',v[0]+(cx-v[0])/d2*p.s*.36,v[1]+(cy-v[1])/d2*p.s*.36,fs,'#fff','#1d3568')}});c.restore()},
      down:function(x,y){hold=1;touch(x,y)},move:function(x,y){if(hold)touch(x,y)},up:function(){hold=0}};
    K.stage(title,me)}
  var REG=function(n,u,r){var V=reg(n,1,-Math.PI/2+(n%2?0:Math.PI/n));return{v:V,u:u/dist(V[0],V[1]),r:r||0}};
  function s3(){var R=[REG(4,5,0)].concat(shuffle([{v:rc(4,3.200),u:1.250},{v:para(1,1,72),u:4},REG(3,6,8),{v:sh('lhex'),u:3},REG(5,4,0),{v:sh('pen'),u:4},REG(6,3,10)]));
    measure('정다각형 성',R,4,false,function(r){K.lr('reg',r.first,r.total);['tri','sq','rpen','hex'].forEach(function(s){K.found(s,'정다각형 성')});K.clearS(3,[1,r.miss<=1,r.miss===0&&r.hint===0].map(Number),{h:r.hint,m:r.miss,lab:['기둥 4개 세우기','잘못 고르기 1번 이하','힌트 없이 한 번에 해내기']})})}

  /* ==================== 4. 대각선의 탑: 꼭짓점 잇기 ==================== */
  function diag(title,list,exam,cb){
    var i=0,D=[],bad=[],from=null,cur=null,miss=0,hn=0,first=0,fail=0,lit=0,anim=0,blink=null,hot=null;
    function P(){var a=area(),pt=W()<H(),tw=pt?0:(a.r-a.l)*.24,s=Math.min((a.r-a.l-tw)*.38,(a.b-a.t)*(pt?.29:.42));return at(list[i],a.l+tw+(a.r-a.l-tw)/2,pt?a.t+(a.b-a.t)*.31+4:(a.t+a.b)/2+4,s)}
    function goal(){K.goalT('이웃하지 않는 꼭짓점을 이어 <b>대각선</b> 긋기<br><b>'+(i+1)+'층</b> 대각선 '+D.length+'개')}
    function has(L,a,b){return L.findIndex(function(d){return d[0]===Math.min(a,b)&&d[1]===Math.max(a,b)})}
    function left(){var n=list[i].length,o=[];for(var a=0;a<n;a++)for(var b=a+2;b<n;b++)if(!(a===0&&b===n-1)&&has(D,a,b)<0)o.push([a,b]);return o}
    function join(a,b){var n=list[i].length;if(a===b)return;if((a+1)%n===b||(b+1)%n===a){if(has(bad,a,b)<0)bad.push([Math.min(a,b),Math.max(a,b)]);miss++;fail=1;K.FX.bad();K.tip('이웃한 꼭짓점을 이으면 변이에요. 빨간 선을 눌러 지워요',4200,1);return}if(has(D,a,b)>=0)return;D.push([Math.min(a,b),Math.max(a,b)]);K.FX.star(D.length%3);var V=P();K.burst((V[a][0]+V[b][0])/2,(V[a][1]+V[b][1])/2,8,'#ffe58a');goal();K.tip('')}
    function done(){if(anim)return;if(bad.length){K.FX.bad();K.tip('빨간 선은 변이에요. 눌러서 지워요',2800,1);return}var l=left();if(l.length){miss++;fail=1;blink=[l[0][0],now()+3];K.FX.bad();K.tip('반짝이는 꼭짓점에서 더 그을 수 있어요',3200,1);return}
      if(!fail)first++;lit++;anim=now();K.FX.up();var n=list[i].length;K.say(W()/2,area().t+40,D.length?KO[n]+'의 대각선은 '+D.length+'개!':'삼각형은 대각선이 없어요!','#ffe58a');setTimeout(function(){if(K.Q()!==me)return;anim=0;fail=0;D=[];bad=[];from=null;i++;if(i>=list.length){i--;me.over=1;cb({miss:miss,hint:hn,first:first,total:list.length})}else goal()},1700)}
    function near(x,y){var V=P(),b=-1,d=44;V.forEach(function(p,k){var e=dist(p,[x,y]);if(e<d){d=e;b=k}});return b}
    var me={t:function(){return{V:P(),L:left(),anim:anim,i:i,bad:bad.length}},init:function(){goal();pan('<button class="b gold" id="dn">대각선을 다 그었어요</button>');on('dn',done);guide('꼭짓점에서 꼭짓점으로 쭉 그어요. 변과 겹치면 대각선이 아니에요')},
      hint:exam?null:function(){hn++;var l=left();if(l.length){hot=[l[0],now()+3];guide('반짝이는 두 꼭짓점은 서로 이웃하지 않아요')}else guide('더 그을 대각선이 없어요. 아래 버튼을 눌러요')},
      draw:function(){blue('#2c2458','night');if(me.over)return;var V=P(),n=V.length,a=area(),r=A.rng(3);for(var k=0;k<40;k++){c.globalAlpha=.35+.3*Math.sin(now()*2+k);c.fillStyle='#fff';c.fillRect(r()*W(),r()*H(),3,3)}c.globalAlpha=1;
        if(W()>=H())tower(a.l+(a.r-a.l)*.13,a.b+4,(a.r-a.l)*.2,a.b-a.t+(low()?4:16));else tower((a.l+a.r)/2,a.b,(a.r-a.l)*.4,(a.b-a.t)*.36);
        A.P(c,V);c.fillStyle=anim?'rgba(255,211,74,.55)':'rgba(255,255,255,.1)';c.fill();c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#cfc3f4';c.stroke();
        function beam(p,q){line(p,q,14,'rgba(255,200,60,.3)');line(p,q,6,'#ffd34a');line(p,q,2,'#fffbe0')}
        D.forEach(function(d){beam(V[d[0]],V[d[1]])});bad.forEach(function(d){line(V[d[0]],V[d[1]],12,'#ff3b30');line(V[d[0]],V[d[1]],3,'#ffd0c8')});
        if(from!=null&&cur)line(V[from],cur,5,'rgba(255,229,138,.8)');
        V.forEach(function(p,k){var h=blink&&blink[1]>now()&&blink[0]===k||hot&&hot[1]>now()&&hot[0].indexOf(k)>=0,nb=from!=null&&k!==from;dot(p,(h?21+Math.sin(now()*9)*4:from===k?20:15),h?'#f8c33a':from===k?'#d9443c':'#fff',4)})},
      down:function(x,y){if(anim)return;var k=near(x,y);if(k<0){var V=P(),b=-1;bad.forEach(function(d,j){if(segD([x,y],V[d[0]],V[d[1]])<24)b=j});if(b>=0){bad.splice(b,1);K.FX.pick();K.tip('')}from=null;return}if(from!=null&&from!==k){join(from,k);from=null;me.sk=1;return}from=k;cur=[x,y];me.sk=0;K.FX.pick()},
      move:function(x,y){if(from!=null)cur=[x,y]},
      up:function(x,y){if(me.sk||from==null){me.sk=0;return}var k=near(x,y);cur=null;if(k>=0&&k!==from){join(from,k);from=null}}};
    /* 탑: 그림(land.webp의 넷째 건물)을 지붕, 층, 밑단으로 잘라 층수만큼 쌓는다. 불이 켜진 층의 창에는 그 층에서 푼 도형과 대각선이 보인다.
       그림 한 칸을 1000으로 본 자리: 지붕 y 185~452, 층 y 597~732, 밑단 y 838~872, 너비 x 385~615 */
    var dark=null;
    function tower(x,b,w,h){var m=A.IM.land,f=list.length,z=Math.min(h/(301+135*Math.max(4,f)),w/230),u=341.333/1000,y=b-34*z,end=lit>=f;
      if(m&&!dark){dark=document.createElement('canvas');dark.width=dark.height=342;var q=dark.getContext('2d');q.drawImage(m,0,341.333,341.333,341.333,0,0,341.333,341.333);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(28,22,74,.66)';q.fillRect(0,0,342,342)}
      function cut(on,sx,sy,sw,sh,X,Y,ww,hh){if(m)on?c.drawImage(m,sx*u,sy*u+341.333,sw*u,sh*u,X,Y,ww,hh):c.drawImage(dark,sx*u,sy*u,sw*u,sh*u,X,Y,ww,hh);else{c.fillStyle=on?'#8d6cc4':'#453a78';c.fillRect(X+ww*.1,Y,ww*.8,hh)}}
      c.save();c.translate(x,b);c.scale(1,.16);var g=c.createRadialGradient(0,0,0,0,0,190*z);g.addColorStop(0,'rgba(8,8,40,.6)');g.addColorStop(1,'rgba(8,8,40,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,190*z,0,T);c.fill();c.restore();
      if(lit){g=c.createRadialGradient(x,y-67*z*lit,10,x,y-67*z*lit,(120+70*lit)*z);g.addColorStop(0,'rgba(255,214,110,.42)');g.addColorStop(1,'rgba(255,214,110,0)');c.fillStyle=g;c.fillRect(x-500*z,y-900*z,1000*z,1100*z)}
      if(m){cut(lit>0,248,705,125,162,x-(252+20)*z,b-158*z,125*z,162*z);cut(lit>0,628,705,125,162,x+(128+20)*z,b-158*z,125*z,162*z)}
      cut(lit>0,380,838,240,34,x-120*z,y,240*z,34*z);
      for(var k=0;k<f;k++){var on=k<lit,wk=1-k*.022,Y=y-135*z*(k+1),nw=on&&anim&&k===lit-1?Math.min(1,(now()-anim)*2):1;cut(on,392,597,216,135,x-108*z*wk,Y,216*z*wk,135*z);
        /* 창: 그림의 X자 자리를 덮고 그 층의 도형을 그린다 */
        var ww=128*z*wk,hh=100*z,Y1=Y+7*z,R=43*z;c.beginPath();if(c.roundRect)c.roundRect(x-ww/2,Y1,ww,hh,8*z);else c.rect(x-ww/2,Y1,ww,hh);g=c.createLinearGradient(0,Y1,0,Y1+hh);g.addColorStop(0,on?'#fff3bd':'#2a2258');g.addColorStop(1,on?'#ffc64a':'#1c1742');c.fillStyle=g;c.fill();c.lineWidth=Math.max(1.5,5*z);c.strokeStyle=on?'#a8731c':k===lit&&!anim?'rgba(255,211,74,'+(.55+.4*Math.sin(now()*4))+')':'#3b3070';c.stroke();
        if(on){var V=at(list[k],x,Y1+hh/2+(list[k].length===3?R*.2:0),R*.95*nw),n=V.length;c.lineJoin='round';A.P(c,V);c.fillStyle='rgba(122,95,208,.32)';c.fill();c.lineWidth=Math.max(1.5,5*z);c.strokeStyle='#4b3594';c.stroke();for(var p=0;p<n;p++)for(var q2=p+2;q2<n;q2++)if(!(p===0&&q2===n-1))line(V[p],V[q2],Math.max(1.2,4*z),'#d9443c')}}
      cut(end,385,185,230,267,x-115*z*(1-f*.018),y-(135*f+262)*z,230*z*(1-f*.018),267*z);if(end)spark(x,y-(135*f+232)*z,(26+Math.sin(now()*5)*6)*z+6)}
    K.stage(title,me)}
  function s4(){diag('대각선의 탑',[[[-.95,-.55],[.7,-.85],[.95,.6],[-.6,.8]],reg(5,1,-1.57),reg(3,1,-1.57),reg(4,1.050,-.785),reg(6,1,.52)],false,function(r){K.lr('dia',r.first,r.total);K.clearS(4,[1,r.miss<=2,r.miss===0&&r.hint===0].map(Number),{h:r.hint,m:r.miss,lab:['탑 5층까지 밝히기','잘못 긋기 2번 이하','힌트 없이 한 번에 해내기']})})}

  /* ==================== 7. 위대한 건축가: 나만의 기념비 ==================== */
  function s7(){
    var L=[],cur=[],tool='pen',sel=-1,col='#f8c33a',CS=['#e2574c','#f8c33a','#5fb75a','#4d86c6','#b46cf0','#fff8e8'],dg=null,cx=0,cy=0,u=30,hist=[],pt=null,made=0;
    var DR=K.S().draft;if(DR)L=JSON.parse(JSON.stringify(DR));
    function lay(){var a=area(),w=a.r-a.l,h=a.b-a.t;u=Math.max(24,Math.min(44,Math.min(w,h)/11));cx=Math.round(W()/2);cy=Math.round((a.t+a.b)/2)}
    function X(p){return[cx+p[0]*u,cy+p[1]*u]}function snap(x,y){var a=area();return[Math.round(Math.max(a.l+8-cx,Math.min(a.r-8-cx,x-cx))/u),Math.round(Math.max(a.t-cy,Math.min(a.b-cy,y-cy))/u)]}
    function push(){hist.push(JSON.stringify([L,cur]));if(hist.length>40)hist.shift()}
    function keep(){K.S().draft=JSON.parse(JSON.stringify(L));K.save()}
    function goal(){var t=cur.length&&tool==='pen'?'그리는 중: 꼭짓점 <b>'+cur.length+'개</b>. 첫 점을 다시 누르면 닫혀요':sel>=0?KO[L[sel].p.length]?'<b>'+KO[L[sel].p.length]+'</b> 변 '+L[sel].p.length+'개, 꼭짓점 '+L[sel].p.length+'개':'변 '+L[sel].p.length+'개, 꼭짓점 '+L[sel].p.length+'개':'다각형을 3개 넘게 모아 기념비 만들기 <b>'+L.length+'개</b>';K.goalT(t)}
    function ui(){pan('<div class="box">'+[['pen','점 찍기'],['sel','고르기']].map(function(t){return'<button class="b sm'+(tool===t[0]?' on gold':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'<button class="b sm" id="rg">정다각형</button>'+(sel>=0?'<button class="b sm" id="tr">돌리기</button><button class="b sm" id="ad">꼭짓점 더하기</button><button class="b sm" id="cp">하나 더</button><button class="b sm" id="dl">지우기</button>':'<button class="b sm" id="ud"'+(hist.length?'':' disabled')+'>되돌리기</button>')+CS.map(function(q){return'<button class="dotc'+(q===col?' on':'')+'" data-c="'+q+'" style="background:'+q+'" aria-label="색"></button>'}).join('')+(cur.length||sel>=0?'':'<button class="b sm red'+(L.length>=3?' pulse':'')+'" id="fn"'+(L.length>=3?'':' disabled')+'>다 만들었어요</button>')+'</div>');
      [].forEach.call($('pan').querySelectorAll('[data-t]'),function(b){b.onclick=function(){tool=b.dataset.t;if(tool==='pen')sel=-1;else{cur=[]}K.tip('');ui();if(tool==='sel')guide('도형을 끌면 옮겨져요. 꼭짓점을 끌면 모양이 바뀌어요')}});
      [].forEach.call($('pan').querySelectorAll('[data-c]'),function(b){b.onclick=function(){col=b.dataset.c;if(sel>=0){push();L[sel].c=col;keep()}ui()}});
      on('rg',function(){var act={};[3,4,5,6,7,8].forEach(function(n){act['r'+n]=function(){push();var o=reg(n,2,-Math.PI/2+(n%2?0:Math.PI/n)),q=(made++%3-1)*2;L.push({p:o.map(function(p){return[p[0]+q,p[1]]}),c:col});sel=L.length-1;tool='sel';cur=[];keep();ui();K.FX.put(1)}});K.modal('<h2>정다각형 만들기</h2><p>변이 몇 개인 정다각형을 만들까요?</p><div class="row">'+[3,4,5,6,7,8].map(function(n){return'<button class="b" data-a="r'+n+'" style="background:'+A.COL[n][1]+'">변 '+n+'개</button>'}).join('')+'</div><button class="b" data-a="x">그만두기</button>',act)});
      on('tr',function(){push();var q=L[sel],m=mid(q.p);q.p=q.p.map(function(p){var r=G.rot([p[0]-m[0],p[1]-m[1]],15,0,0);return[r[0]+m[0],r[1]+m[1]]});K.FX.turn();keep()});
      on('ad',function(){var q=L[sel].p,b=0,d=0;q.forEach(function(p,i){var e=dist(p,q[(i+1)%q.length]);if(e>d){d=e;b=i}});if(q.length>=12){K.tip('꼭짓점은 12개까지 만들 수 있어요',2500);return}push();var p=q[b],z=q[(b+1)%q.length],nx=(z[1]-p[1])/d,ny=-(z[0]-p[0])/d,m=[(p[0]+z[0])/2,(p[1]+z[1])/2];if(inP([m[0]+nx*.1,m[1]+ny*.1],q)){nx=-nx;ny=-ny}q.splice(b+1,0,[m[0]+nx*.7,m[1]+ny*.7]);K.FX.star(1);keep();ui()});
      on('cp',function(){push();L.push({p:L[sel].p.map(function(p){return[p[0]+1,p[1]+1]}),c:L[sel].c});sel=L.length-1;K.FX.put(1);keep();ui()});
      on('dl',function(){push();L.splice(sel,1);sel=-1;K.FX.bad();keep();ui()});
      on('ud',function(){if(!hist.length)return;var o=JSON.parse(hist.pop());L=o[0];cur=o[1];sel=-1;K.FX.pick();keep();ui()});on('fn',fin);lay();goal()}
    function mid(p){var x=0,y=0;p.forEach(function(q){x+=q[0];y+=q[1]});return[x/p.length,y/p.length]}
    function cross(a,b,p,q){function s(o,u1,v){return(u1[0]-o[0])*(v[1]-o[1])-(u1[1]-o[1])*(v[0]-o[0])}var d1=s(a,b,p),d2=s(a,b,q),d3=s(p,q,a),d4=s(p,q,b);return d1*d2<-1e-9&&d3*d4<-1e-9||(Math.abs(d1)<1e-9&&on1(a,b,p))||(Math.abs(d2)<1e-9&&on1(a,b,q))}
    function on1(a,b,p){return p[0]>=Math.min(a[0],b[0])-1e-9&&p[0]<=Math.max(a[0],b[0])+1e-9&&p[1]>=Math.min(a[1],b[1])-1e-9&&p[1]<=Math.max(a[1],b[1])+1e-9}
    /* 스스로 엇갈리거나 납작해지면 다각형이 아니다 */
    function good(p){var n=p.length;if(n<3||Math.abs(G.area(p))<.2)return false;for(var i=0;i<n;i++)for(var j=i+1;j<n;j++){if(dist(p[i],p[j])<.05)return false;if(j===i+1||i===0&&j===n-1)continue;if(cross(p[i],p[(i+1)%n],p[j],p[(j+1)%n]))return false}return true}
    /* 한 줄로 놓인 점은 꼭짓점이 아니다 */
    function trim(p){var o=p.slice();for(var i=0;i<o.length&&o.length>3;i++){var a=o[(i+o.length-1)%o.length],b=o[i],z=o[(i+1)%o.length];if(Math.abs((b[0]-a[0])*(z[1]-b[1])-(b[1]-a[1])*(z[0]-b[0]))<1e-6){o.splice(i,1);i--}}return o}
    function fin(){var k={},n=0;L.forEach(function(q){if(!k[q.p.length])n++;k[q.p.length]=1});if(n<2){K.tip('변의 수가 다른 도형을 하나 더 넣어 봐요',3000);return}
      var by={};L.forEach(function(q){by[q.p.length]=(by[q.p.length]||0)+1});var S=K.S();S.works.unshift(JSON.parse(JSON.stringify(L)));S.works=S.works.slice(0,5);S.draft=null;K.work();
      K.modal('<h2>나의 기념비 완성!</h2><canvas id="lnd"></canvas><div class="fact">'+Object.keys(by).map(function(n){return'<span>'+(KO[n]||'변 '+n+'개 도형')+' '+by[n]+'개</span>'}).join('')+'</div><p>이 기념비가 왕국 지도와 내 왕국에 세워져요.</p><div class="row"><button class="b red pulse" data-a="ok">왕국에 세우기</button></div>',{ok:function(){K.clearS(7,[1,n>=3,L.length>=6].map(Number),{lab:['다각형 3개로 기념비 만들기','변의 수가 다른 도형 3가지 쓰기','다각형 6개 넘게 쓰기']})}});A.land($('lnd'),7,220,low()?120:210)}
    var me={t:function(){return{L:L,cur:cur,sel:sel,V:sel>=0?L[sel].p.map(X):[],o:X([0,0]),u:u}},size:lay,init:function(){ui();guide(L.length?'지난번에 만들던 기념비예요. 이어서 만들어요':'점을 차례로 찍고 첫 점을 다시 누르면 다각형이 돼요')},
      hint:function(){guide(tool==='pen'?'점을 세 개 넘게 찍고 첫 점(빨간 점)을 눌러 닫아요':'도형을 눌러 고른 뒤 [꼭짓점 더하기]나 [돌리기]를 눌러 봐요')},
      draw:function(){blue();var a=area();c.fillStyle='rgba(255,255,255,.4)';for(var i=Math.ceil((a.l-cx)/u);i*u+cx<a.r;i++)for(var j=Math.ceil((a.t-cy)/u);j*u+cy<a.b;j++)c.fillRect(cx+i*u-1.500,cy+j*u-1.500,3,3);
        L.forEach(function(q,k){var V=q.p.map(X);A.P(c,V);c.fillStyle=q.c;c.fill();c.lineJoin='round';c.lineWidth=k===sel?7:4;c.strokeStyle=k===sel?'#fff':INK;c.stroke();if(k===sel){c.lineWidth=3;c.strokeStyle='#d9443c';c.stroke();V.forEach(function(p){dot(p,11,'#fff',4)})}});
        if(cur.length){var V=cur.map(X);for(i=1;i<V.length;i++)line(V[i-1],V[i],6,'#fff');if(pt)line(V[V.length-1],X(pt),4,'rgba(255,255,255,.5)');V.forEach(function(p,k){dot(p,k===0?(cur.length>2?15+Math.sin(now()*7)*3:12):9,k===0?'#d9443c':'#fff',4)})}},
      down:function(x,y){if(tool==='pen'){pt=snap(x,y);return}
        if(sel>=0){var b=-1,d=28;L[sel].p.forEach(function(p,i){var e=dist(X(p),[x,y]);if(e<d){d=e;b=i}});if(b>=0){push();dg={v:b,o:L[sel].p[b].slice()};return}}
        var h=-1;for(var i=L.length-1;i>=0&&h<0;i--)if(inP([x,y],L[i].p.map(X)))h=i;if(h<0){if(sel>=0){sel=-1;ui()}return}push();if(h!==sel){var q=L.splice(h,1)[0];L.push(q);sel=L.length-1;ui()}dg={x:x,y:y,p:L[sel].p.map(function(p){return p.slice()})};K.FX.pick()},
      move:function(x,y){if(tool==='pen'){pt=snap(x,y);return}if(!dg||sel<0)return;if(dg.v!=null){L[sel].p[dg.v]=[(x-cx)/u,(y-cy)/u]}else{var dx=(x-dg.x)/u,dy=(y-dg.y)/u;L[sel].p=dg.p.map(function(p){return[p[0]+dx,p[1]+dy]})}},
      up:function(x,y,no){if(tool==='pen'){var p=pt;pt=null;if(!p||no)return;var f=cur[0]&&(p[0]===cur[0][0]&&p[1]===cur[0][1]||dist(X(cur[0]),[x,y])<22);
          if(f){if(cur.length<3){K.tip('선분이 3개는 있어야 둘러쌀 수 있어요',2600,1);K.FX.bad();return}var t=trim(cur);if(!good(t)){K.tip('선분이 서로 엇갈렸어요. [되돌리기]를 눌러 고쳐요',3000,1);K.FX.bad();return}push();L.push({p:t,c:col});cur=[];K.FX.up();K.say(X(mid(t))[0],X(mid(t))[1]-20,(KO[t.length]||'변 '+t.length+'개 도형')+'!','#ffe58a');if(KO[t.length])K.S().fnd['n'+t.length]=1;keep();ui();return}
          if(cur.some(function(q){return q[0]===p[0]&&q[1]===p[1]}))return;for(var i=0;i<cur.length-2;i++)if(cross(cur[i],cur[i+1],cur[cur.length-1],p)){K.tip('선분이 서로 엇갈려요. 다른 곳에 점을 찍어요',2600,1);K.FX.bad();return}push();cur.push(p);K.FX.put(1);if(cur.length===1||cur.length===3)guide(cur.length===1?'다음 점을 찍으면 선분이 이어져요':'첫 점을 누르면 닫혀서 다각형이 돼요');ui();return}
        if(!dg||sel<0)return;var q=L[sel];if(dg.v!=null){var s=snap(x,y);q.p[dg.v]=dist(X(s),[x,y])<u*.45?s:[(x-cx)/u,(y-cy)/u];if(!good(q.p)){q.p[dg.v]=dg.o;K.tip('변이 서로 엇갈리면 다각형이 아니에요',2600,1);K.FX.bad()}else K.FX.put(1)}
        else{var a=X(q.p[0]),b=snap(a[0],a[1]),dx=b[0]-q.p[0][0],dy=b[1]-q.p[0][1];if(Math.hypot(dx,dy)<.75)q.p=q.p.map(function(p){return[p[0]+dx,p[1]+dy]})}dg=null;keep();goal()}};
    K.stage('위대한 건축가',me)}

  /* ==================== 8. 색채 축제: 이름에 맞게 색칠 ==================== */
  var PC={3:'#e2473f',4:'#3f7fd0',5:'#f8c33a',6:'#4fae57',7:'#b46cf0',8:'#f08a2c'},PN={3:'빨강',4:'파랑',5:'노랑',6:'초록',7:'보라',8:'주황'};
  function rose(k){var T0=[{s:k?'oct':'hex',r:0,x:0,y:0}],o,i;function add(s,j,g){var t=G.attach(s,j,g);if(T0.every(function(q){return G.over(q,t)<.01})){T0.push(t);return t}return null}
    function far(t){var S=G.segs(t);S.sort(function(a,b){return Math.hypot(b.mx,b.my)-Math.hypot(a.mx,a.my)});return S}
    var S0=G.segs(T0[0]);if(!k){var sq=S0.map(function(g){return add('sq',0,g)});sq.forEach(function(t){add('tri',0,G.segs(t)[1])});sq.forEach(function(t){add('pen',2-2+0,far(t)[0])});T0.slice(7,13).forEach(function(t){add('hex',0,far(t)[0])})}
    else{var q=S0.map(function(g,i){return i%2?add('oct',0,g):add('sq',0,g)});q.forEach(function(t,i){if(!t)return;var g=far(t);if(i%2){add('hep',0,g[0]);add('tri',0,far(t)[1]);add('tri',0,far(t)[2])}else add('pen',0,g[0])})}
    return T0}
  function paint(title,rounds,cb){
    var R=0,TT,pc=null,miss=0,hn=0,first=0,total=0,hide=0,show=0,shake=null,cnt=null,end=0,lay=null,hold=0,ns;
    function start(){TT=rose(rounds[R]).map(function(t){return{t:t,n:G.SH[t.s].n,c:null,f:0}});ns=[];TT.forEach(function(q){if(ns.indexOf(q.n)<0)ns.push(q.n)});ns.sort();total+=TT.length;hide=R>0;show=now()+7;pc=null;ui();size();goal();guide(R?'색 이름표가 곧 사라져요. 어떤 도형이 무슨 색인지 외워요':'물감을 고르고 이름에 맞는 도형을 눌러요. 쓱 문질러도 돼요')}
    function goal(){var d=TT.filter(function(q){return q.c}).length;K.goalT('도형의 이름에 맞게 색칠하기 <b>'+d+'/'+TT.length+'</b>')}
    function ui(){var vis=!hide||show>now();pan('<div class="box">'+ns.map(function(n){return'<button class="b sm'+(pc===n?' on':'')+'" data-n="'+n+'" style="background:'+PC[n]+';color:'+(n===5?'#43294a':'#fff')+'">'+(vis?KO[n]:PN[n])+'</button>'}).join('')+(hide&&!vis?'<button class="b sm" id="pk">이름표 다시 보기</button>':'')+'</div>');[].forEach.call($('pan').querySelectorAll('[data-n]'),function(b){b.onclick=function(){pc=+b.dataset.n;K.FX.pick();ui()}});on('pk',function(){hn++;show=now()+5;ui()});me.vis=vis}
    function size(){var a=area(),b=G.box(TT.map(function(q){return q.t})),z=Math.min((a.r-a.l)/(b[2]-b[0]+.3),(a.b-a.t)/(b[3]-b[1]+.3));lay={z:z,x:(a.l+a.r)/2-(b[0]+b[2])/2*z,y:(a.t+a.b)/2-(b[1]+b[3])/2*z}}
    function brush(x,y,tap){if(end||!lay)return;var p=[(x-lay.x)/lay.z,(y-lay.y)/lay.z],q=TT.filter(function(q){return G.has(q.t,p[0],p[1])})[0];if(!q||q.c)return;if(!pc){if(tap){K.tip('아래에서 물감을 먼저 골라요',2200);K.FX.turn();if(!$('pan').querySelector('.pulse'))[].forEach.call($('pan').querySelectorAll('[data-n]'),function(b){b.classList.add('pulse')})}return}
      if(q.n===pc){q.c=PC[pc];q.a=now();if(!q.f)first++;K.FX.star(TT.indexOf(q)%3);goal();cnt=null;if(TT.every(function(e){return e.c})){end=now();K.FX.up();K.tip('')}return}
      if(!tap)return;q.f=1;miss++;shake=[q,now()+.5];cnt=[q,now()];K.FX.bad();K.tip('변의 수를 함께 세어 봐요. 이 도형의 이름은 무엇일까요?',3600,1)}
    var me={t:function(){return{R:R,end:end,L:TT.map(function(q){return[lay.x+q.t.x*lay.z,lay.y+q.t.y*lay.z,q.n,!!q.c]})}},init:start,size:size,hint:function(){hn++;var q=TT.filter(function(q){return!q.c&&(!pc||q.n===pc)})[0]||TT.filter(function(q){return!q.c})[0];if(q){cnt=[q,now()];guide('이 도형의 변을 세어 봐요')}},
      draw:function(){if(me.vis&&hide&&show<=now())ui();px();if(!A.bg(c,'fest',W(),H(),.5,.6,'rgba(48,28,74,.42)')){c.fillStyle='#3a2350';c.fillRect(0,0,W(),H())}if(!lay)return;var g=c.createRadialGradient(W()/2,H()/2,20,W()/2,H()/2,Math.max(W(),H())*.6);g.addColorStop(0,end?'rgba(255,220,130,.75)':'rgba(255,220,170,.28)');g.addColorStop(1,'rgba(255,220,130,0)');c.fillStyle=g;c.fillRect(0,0,W(),H());
        c.save();c.translate(lay.x,lay.y);c.scale(lay.z,lay.z);TT.forEach(function(q,i){var V=G.verts(q.t),dx=shake&&shake[0]===q&&shake[1]>now()?Math.sin(now()*60)*.05:0;if(dx)V=V.map(function(p){return[p[0]+dx,p[1]]});A.P(c,V);c.fillStyle=q.c||'#efe6f6';c.fill();if(q.c){c.save();A.P(c,V);c.clip();var k=q.a?Math.min(1,(now()-q.a)*3):1;c.fillStyle='rgba(255,255,255,'+(.22+(end?.18*Math.sin(now()*4+i):0))+')';c.beginPath();c.moveTo(q.t.x-1.6,q.t.y-.2);c.lineTo(q.t.x+.4,q.t.y-1.8);c.lineTo(q.t.x+.75,q.t.y-1.8);c.lineTo(q.t.x-1.6,q.t.y+.35);c.fill();if(k<1){c.fillStyle='rgba(255,255,255,'+(1-k)+')';A.P(c,V);c.fill()}c.restore()}A.P(c,V);c.lineJoin='round';c.lineWidth=.1;c.strokeStyle='#241433';c.stroke()});c.restore();
        if(cnt){var q=cnt[0],V=G.verts(q.t).map(function(p){return[lay.x+p[0]*lay.z,lay.y+p[1]*lay.z]}),k=(now()-cnt[1])/.35;V.forEach(function(p,i){if(k<i)return;var z=V[(i+1)%V.length];line(p,z,7,'#5fd0ff')});V.forEach(function(p,i){if(k<i)return;var z=V[(i+1)%V.length];text(i+1,(p[0]+z[0])/2,(p[1]+z[1])/2,Math.max(18,Math.min(26,lay.z*.4)),'#fff','#1f5fa8')});if(k>V.length+7)cnt=null}
        if(end){if(Math.random()<.12)K.burst(W()*(.15+Math.random()*.7),H()*(.15+Math.random()*.4),18,null,4);if(now()-end>2.2){end=0;R++;if(R<rounds.length)start();else{me.draw=function(){px();c.fillStyle='#3a2350';c.fillRect(0,0,W(),H())};cb({miss:miss,hint:hn,first:first,total:total})}}}},
      down:function(x,y){hold=1;brush(x,y,1)},move:function(x,y){if(hold)brush(x,y,0)},up:function(){hold=0}};
    K.stage(title,me)}
  function s8(){paint('색채 축제',[0,1],function(r){K.lr('name',r.first,r.total);['oct','hep'].forEach(function(s){K.found(s,'색채 축제')});K.clearS(8,[1,r.miss<=3,r.miss===0&&r.hint===0].map(Number),{h:r.hint,m:r.miss,lab:['유리창 두 개 색칠하기','잘못 칠하기 3번 이하','이름표를 다시 보지 않고 한 번에 해내기']})})}

  /* ==================== 9. 왕국의 시험장: 다섯 개의 방 ==================== */
  var RN=['도형의 방','정다각형의 방','대각선의 방','조립의 방','건축의 방'],RD=['다각형만 고르기','정다각형 찾기','대각선 모두 긋기','모양 만들기','모양 채우기'];
  function s9(){var S=K.S(),E=S.exam=S.exam||{},hv=-1;
    function next(){for(var i=0;i<5;i++)if(E[i]==null)return i;return 5}
    function boxes(){var a=area(),pt=W()<H(),co=pt?2:5,ro=pt?3:1,w=(a.r-a.l)/co,h=(a.b-a.t)/ro;return RN.map(function(n,i){var r=Math.floor(i/co),k=pt&&i===4;return{x:k?W()/2:a.l+w*(i%co+.5),y:a.t+h*(r+.5),w:Math.min(w*.8,Math.max(170,H()*.28)),h:Math.min(h*.84,pt?230:Math.max(300,H()*.46))}})}
    function ok(i,m){E[i]=m;S.ex[i]=m;K.addXp(10);K.save();K.FX.up();s9()}
    function fin(){if(K.Q()!==me)return;var m=[0,1,2,3,4].reduce(function(a,i){return a+E[i]},0),cl=[0,1,2,3,4].filter(function(i){return E[i]===0}).length;S.exam=null;K.clearS(9,[1,cl>=3,cl===5].map(Number),{m:m,lab:['다섯 개의 방 모두 지나기','방 3곳을 한 번에 지나기','다섯 방을 모두 한 번에 지나기']})}
    function go(i){K.FX.up();if(i===0)fence(RN[0],HARD,true,function(r){ok(0,r.miss)});
      if(i===1)measure(RN[1],shuffle([REG(5,5,12),{v:para(1,1,84),u:5},REG(8,2,0),{v:rc(4,3.800),u:1.250},{v:sh('hep'),u:3}]),2,true,function(r){ok(1,r.miss)});
      if(i===2)diag(RN[2],[[[-1,-.1],[-.2,-.9],[.9,-.55],[.75,.7],[-.5,.85]],[[-.9,-.5],[0,-.95],[.9,-.6],[1,.4],[.1,.9],[-.85,.55]]],true,function(r){ok(2,r.miss)});
      if(i>2)K.openQ(EXQ[i-3],-2,function(z){var o=COND(z.q.c,z.P);if(!o[2]){K.modal('<h2>모양은 맞았어요!</h2><p>하지만 조건을 지켜야 방을 지날 수 있어요.<br><b>'+z.q.say+'</b></p><p>지금은 '+o[0]+(z.q.c.max?'조각을 썼어요. 작은 조각 여러 개를 큰 조각 하나로 바꿔 봐요.':'개를 썼어요. 삼각형 두 개를 사각형 하나로 바꿔 봐요.')+'</p><button class="b red" data-a="r">다시 놓기</button>',{r:function(){me.pm=(me.pm||0)+1;var k=me.pm;go2(i,k)}});return}ok(i,z.miss+z.hn+(me.pm||0))})}
    function go2(i,k){go(i);me.pm=k}
    var me={t:function(){return{n:next(),b:boxes()}},init:function(){K.goalT('다섯 개의 방을 모두 지나면 <b>전설의 건축가</b>가 돼요');if(next()===5){guide('');setTimeout(fin,900)}else guide('반짝이는 문을 눌러요')},
      draw:function(){px();if(!A.bg(c,'hall',W(),H(),.5,.5,'rgba(40,24,60,.28)')){c.fillStyle='#4a3a63';c.fillRect(0,0,W(),H());c.strokeStyle='#5d4b7a';c.lineWidth=3;for(var y=0,k=0;y<H();y+=46,k++){c.beginPath();c.moveTo(0,y);c.lineTo(W(),y);for(var x=k%2?0:52;x<W();x+=104){c.moveTo(x,y);c.lineTo(x,y+46)}c.stroke()}}
        var n=next();boxes().forEach(function(b,i){var d=E[i]!=null,cur=i===n,g=cur?1+Math.sin(now()*4)*.02:1,w=b.w*g,h=b.h*g,x=b.x,y0=b.y-h/2,y1=b.y+h/2-(low()?20:44),r=w/2;dz=Math.min((y1-y0)/221,b.w*1.06/(d?185:149))*g;if(A.IM.props){if(cur){var gl=c.createRadialGradient(x,(y0+y1)/2,10,x,(y0+y1)/2,h*.62);gl.addColorStop(0,'rgba(255,214,90,.95)');gl.addColorStop(1,'rgba(255,214,90,0)');c.fillStyle=gl;c.fillRect(x-h,y0-h*.2,h*2,h*1.4)}if(i>n)c.globalAlpha=.72;A.prop(c,d?4:3,x,y1,dz,143.5,d?262:254);c.globalAlpha=1}else{c.beginPath();c.moveTo(x-r,y1);c.lineTo(x-r,y0+r*.8);c.quadraticCurveTo(x-r,y0,x,y0);c.quadraticCurveTo(x+r,y0,x+r,y0+r*.8);c.lineTo(x+r,y1);c.closePath();c.fillStyle=d?'#ffe58a':cur?'#c9773f':'rgba(86,68,110,.9)';c.fill();c.lineWidth=cur?9:6;c.strokeStyle=cur?'#f8c33a':INK;c.stroke();if(cur){c.lineWidth=3;c.strokeStyle=INK;c.stroke()}}
          var ic=[{v:reg(5,1,-1.57)},{v:reg(6,1,0)},{v:reg(4,1,.785)},{v:reg(3,1,-1.57)},{v:reg(8,1,.39)}][i],s=Math.min(w,h)*.22,cy=(y0+y1)/2+h*.02,V=shape(Object.assign({f:d?A.COL[[5,6,4,3,8][i]][0]:'#fff8e8'},ic),x,cy,s,{w:4});if(i===2){line(V[0],V[2],4,'#d9443c');line(V[1],V[3],4,'#d9443c')}
          if(!low())text(RN[i],x,y1+20,Math.min(24,w*.17),d||cur?'#fff':'#c9bcd9');else text(RN[i],x,y1+12,17,d||cur?'#fff':'#c9bcd9');if(d)spark(x+w*.32,y0+h*.16,15)});if(W()>H()&&!low())pal(60,H()-70,54)},
      down:function(x,y){boxes().forEach(function(b,i){if(Math.abs(x-b.x)<b.w/2&&Math.abs(y-b.y)<b.h/2){var n=next();if(i===n)K.modal('<h2>'+RN[i]+'</h2><p>'+RD[i]+'</p><p class="leg">'+(i>2?'힌트는 한 번만 쓸 수 있어요.':'이 방에서는 힌트를 쓸 수 없어요.')+'</p><button class="b red pulse" data-a="g">들어가기</button>',{g:function(){go(i)}});else if(i>n){K.FX.bad();K.tip('앞의 방을 먼저 지나야 해요',2200)}else if(i<n)K.tip('이미 지난 방이에요',2000)}})}};
    K.stage('왕국의 시험장',me)}

  return{open:function(k){({1:s1,2:s2,3:s3,4:s4,7:s7,8:s8,9:s9})[k]()},rose:rose,isPoly:isPoly}
};
