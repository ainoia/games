/* 다각형 왕국: 그림. 길이 1 = 타일의 변 하나.
   건물과 배경은 art 폴더의 그림(Anthony가 제미나이로 만듦)을 쓰고, 도형과 타일은 코드로 그린다. 그림을 못 불러오면 코드로 그린 건물이 대신 나온다. */
(function(W){
  var G=W.GEO,SH=G.SH,INK='#43294a',LW=.032;
  /* 변의 수마다 땅 색 [윗면, 밝은 면, 옆면, 진한 글씨색] */
  var COL={3:['#8fcf74','#b2e294','#4f8f4c','#2f6a35'],4:['#f7c873','#ffe09f','#c98a35','#8a5512'],5:['#f59a78','#ffbd9c','#c25a42','#963422'],6:['#b7a5ea','#d5c8fa','#7762b8','#4d3a92'],7:['#74c8d8','#a4e2ec','#3a8ba0','#17606f'],8:['#f3a3c4','#ffc9dd','#bf5f8a','#8f2f5c']};
  function P(c,a){c.beginPath();a.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.closePath()}
  function ink(c,w){c.lineWidth=w||LW;c.strokeStyle=INK;c.lineJoin='round';c.lineCap='round';c.stroke()}
  function poly(c,a,f,w){P(c,a);c.fillStyle=f;c.fill();if(w!==0)ink(c,w)}
  function rect(c,x,y,w,h,f,o){poly(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,o)}
  function circ(c,x,y,r,f,o){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();if(o!==0)ink(c,o)}
  function ell(c,x,y,a,b,f,o){c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill();if(o!==0)ink(c,o)}
  function shade(c,x,y,w,h){c.fillStyle='rgba(67,41,74,.16)';c.fillRect(x,y,w,h)}
  function rng(s){return function(){s=(s*16807+11)%2147483647;return s/2147483647}}

  /* ---------- 건물 부품: (x, y)는 바닥 가운데 ---------- */
  function wall(c,x,y,w,h,f){rect(c,x-w/2,y-h,w,h,f);shade(c,x+w*.14,y-h+LW/2,w*.36-LW/2,h-LW)}
  function cone(c,x,y,w,h,f){poly(c,[[x-w/2,y],[x,y-h],[x+w/2,y]],f);P(c,[[x+w*.08,y-LW/2],[x,y-h+.05],[x+w/2-.04,y-LW/2]]);c.fillStyle='rgba(67,41,74,.2)';c.fill()}
  function win(c,x,y,w,h){c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h+w/2);c.arc(x,y-h+w/2,w/2,Math.PI,0);c.lineTo(x+w/2,y);c.closePath();c.fillStyle='#ffe58a';c.fill();ink(c,LW*.8)}
  function door(c,x,y,w,h){c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h+w/2);c.arc(x,y-h+w/2,w/2,Math.PI,0);c.lineTo(x+w/2,y);c.closePath();c.fillStyle='#8a5231';c.fill();ink(c,LW*.8)}
  function flag(c,x,y,h,f){c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);ink(c,LW);poly(c,[[x,y-h],[x+h*.75,y-h*.78],[x,y-h*.55]],f,LW*.8)}
  function tree(c,x,y,s,f){rect(c,x-.025*s,y-.1*s,.05*s,.1*s,'#8a5a3a',LW*.7);circ(c,x,y-.22*s,.15*s,f||'#4fa05a',LW*.8);c.beginPath();c.arc(x-.04*s,y-.27*s,.06*s,0,7);c.fillStyle='rgba(255,255,255,.3)';c.fill()}
  function pine(c,x,y,s){rect(c,x-.02*s,y-.08*s,.04*s,.08*s,'#8a5a3a',LW*.7);cone(c,x,y-.06*s,.26*s,.22*s,'#3f8f5c');cone(c,x,y-.18*s,.2*s,.2*s,'#4fa86b')}
  function crenel(c,x,y,w,h,f){var n=3,u=w/(n*2-1),a=[[x-w/2,y]];for(var i=0;i<n;i++){var X=x-w/2+i*2*u;a.push([X,y-h],[X+u,y-h]);if(i<n-1)a.push([X+u,y-h*.45],[X+2*u,y-h*.45])}a.push([x+w/2,y]);poly(c,a,f)}
  function tower(c,x,y,w,h,f,roof,fl){wall(c,x,y,w,h,f);win(c,x,y-h*.42,w*.32,w*.5);cone(c,x,y-h,w*1.45,w*1.35,roof);if(fl)flag(c,x,y-h-w*1.3,.17,fl)}
  function house(c,x,y,w,h,roof,f){wall(c,x,y,w,h,f||'#fff4dc');door(c,x-w*.18,y,w*.24,h*.66);win(c,x+w*.22,y-h*.28,w*.2,h*.42);
    rect(c,x+w*.2,y-h-w*.44,w*.13,w*.3,'#b98a72',LW*.8);poly(c,[[x-w*.64,y-h],[x-w*.3,y-h-w*.46],[x+w*.3,y-h-w*.46],[x+w*.64,y-h]],roof);P(c,[[x+w*.18,y-h-.01],[x+w*.1,y-h-w*.45],[x+w*.3,y-h-w*.45],[x+w*.62,y-h-.01]]);c.fillStyle='rgba(67,41,74,.18)';c.fill()}
  function flower(c,x,y,s,f){for(var i=0;i<5;i++){var a=i*1.2566-1.57;c.beginPath();c.arc(x+Math.cos(a)*.036*s,y+Math.sin(a)*.036*s,.027*s,0,7);c.fillStyle=f;c.fill()}c.beginPath();c.arc(x,y,.022*s,0,7);c.fillStyle='#ffe05a';c.fill()}

  var ROOF=['#e2574c','#e88a34','#c8486f','#4d86c6'];
  /* 변의 수 n, 크기 단계 k(1~3), 모양 바꾸기 v */
  var BLD={
    3:function(c,k,v){ /* 망루 */
      if(k===1){pine(c,-.2,.1,.9);tower(c,.05,.12,.2,.32,'#fff1d6','#3f8fc4')}
      else if(k===2){pine(c,-.24,.1,1);pine(c,.27,.1,.8);tower(c,0,.13,.24,.52,'#fff1d6','#3f8fc4','#f5c33b')}
      else{pine(c,-.27,.1,1);pine(c,.28,.11,1);tower(c,0,.14,.28,.7,'#fff7e6','#2f6fb0','#e2574c');crenel(c,0,-.27,.36,.1,'#f3dcae')}},
    4:function(c,k,v){ /* 집 */
      var r=ROOF[v%4],r2=ROOF[(v+1)%4];
      if(k===1){tree(c,-.27,.12,.8);house(c,.06,.2,.44,.25,r)}
      else if(k===2){house(c,-.14,.06,.4,.36,r2);house(c,.14,.26,.42,.24,r);tree(c,-.28,.29,.7)}
      else{house(c,-.2,.04,.4,.42,r2);tower(c,.16,.06,.24,.62,'#fff1d6',r,'#f5c33b');house(c,-.02,.3,.5,.26,r);tree(c,.34,.3,.8)}},
    5:function(c,k,v){ /* 풍차. 날개는 따로 돈다 */
      var s=.8+k*.16;for(var i=0;i<k+1;i++)hay(c,-.3+i*.17-(k>2?.1:0),.32,.9);
      poly(c,[[-.2*s,.18],[-.13*s,.18-.52*s],[.13*s,.18-.52*s],[.2*s,.18]],k>2?'#fff7e6':'#ffeccb');P(c,[[.04*s,.17],[.03*s,.18-.52*s],[.12*s,.18-.52*s],[.185*s,.17]]);c.fillStyle='rgba(67,41,74,.16)';c.fill();
      door(c,0,.18,.12*s,.18*s);cone(c,0,.2-.52*s,.36*s,.22*s,k>2?'#e8a92c':'#d9564a');if(k>1)win(c,0,.18-.27*s,.08*s,.12*s)},
    6:function(c,k,v){ /* 성 */
      var w=k>2?'#fffaf0':'#ece6f5',r=k>2?'#f0b32e':k>1?'#7a5fd0':'#d9564a';
      if(k>1){tower(c,-.2,.02,.2,.72,w,r);tower(c,.2,.02,.2,.72,w,r)}
      if(k>2)tower(c,0,-.02,.28,.98,w,r,'#e2574c');
      wall(c,0,.24,.76,.36,w);crenel(c,-.19,-.12,.36,.1,w);crenel(c,.19,-.12,.36,.1,w);
      tower(c,-.42,.3,.24,.5,w,r,k>1?'#5fb0e8':0);tower(c,.42,.3,.24,.5,w,r,k>1?'#5fb0e8':0);door(c,0,.24,.2,.27);win(c,-.2,.08,.09,.14);win(c,.2,.08,.09,.14);
      if(k<3)flag(c,0,-.2,.24,'#f5c33b')},
    7:function(c,k,v){ /* 호수 */
      ell(c,.02,.12,.6,.4,'#fff0c4');ell(c,.02,.12,.52,.33,'#4fb4d8');ell(c,-.12,.03,.18,.05,'rgba(255,255,255,.45)',0);ell(c,.22,.27,.12,.03,'rgba(255,255,255,.4)',0);
      poly(c,[[-.26,.17],[.1,.17],[.03,.27],[-.19,.27]],'#c9703a');c.beginPath();c.moveTo(-.09,.17);c.lineTo(-.09,-.24);ink(c);poly(c,[[-.06,-.22],[.14,.11],[-.06,.11]],'#fff');poly(c,[[-.12,-.14],[-.12,.11],[-.25,.11]],'#ffd9d2');
      duck(c,.3,.12);if(k>1)duck(c,.36,.24);tree(c,-.55,-.1,1);if(k>1)tree(c,.55,-.14,1);if(k>2)tower(c,.4,-.12,.18,.56,'#fff','#e2574c','#f5c33b')},
    8:function(c,k,v){ /* 분수 시장 */
      stall(c,-.62,-.18,'#e2574c');stall(c,.62,-.18,'#3f8fc4');if(k>1){stall(c,-.62,.62,'#f0b32e');stall(c,.62,.62,'#4fa86b')}
      ell(c,0,.3,.5,.22,'#dcd3ea');ell(c,0,.26,.42,.16,'#66c3e6');rect(c,-.06,-.1,.12,.36,'#efe8f7');ell(c,0,-.1,.24,.08,'#dcd3ea');ell(c,0,-.12,.18,.05,'#8fdcf5',LW*.6);
      c.strokeStyle='#d8f6ff';c.lineWidth=.045;[-1,1].forEach(function(s){c.beginPath();c.moveTo(0,-.36);c.quadraticCurveTo(s*.22,-.46,s*.3,.2);c.stroke();c.beginPath();c.moveTo(0,-.36);c.quadraticCurveTo(s*.1,-.44,s*.14,-.12);c.stroke()});if(k>2){circ(c,0,-.44,.1,'#ffd34a')}}
  };
  function hay(c,x,y,s){c.beginPath();c.arc(x,y,.075*s,Math.PI,0);c.closePath();c.fillStyle='#f6d568';c.fill();ink(c,LW*.7)}
  function duck(c,x,y){ell(c,x,y,.075,.045,'#fff',LW*.6);circ(c,x+.06,y-.05,.032,'#fff',LW*.6);poly(c,[[x+.09,y-.055],[x+.13,y-.045],[x+.09,y-.03]],'#f59a2c',0)}
  function stall(c,x,y,f){rect(c,x-.17,y-.18,.34,.18,'#fff4dc');for(var i=0;i<4;i++)rect(c,x-.21+i*.105,y-.31,.105,.14,i%2?'#fff':f,LW*.7);[-.1,0,.1].forEach(function(d,i){circ(c,x+d,y-.05,.035,['#e2574c','#f0b32e','#6bb84a'][i],LW*.5)})}
  function blades(c,k,t){if(IM.props){var m=MILL[k-1]/221;c.save();c.translate(0,.3-112*m);c.rotate(t);prop(c,9,0,0,m*.82,143.5,144);c.restore();return}var s=.8+k*.16;c.save();c.translate(0,.13-.52*s);c.rotate(t);for(var i=0;i<4;i++){c.rotate(Math.PI/2);poly(c,[[-.012,-.02],[-.012,-.34*s],[.1,-.34*s],[.1,-.08]],'#fff',LW*.8);c.beginPath();c.moveTo(-.012,-.21*s);c.lineTo(.1,-.21*s);ink(c,LW*.5)}circ(c,0,0,.04,'#f0b32e');c.restore()}

  /* ---------- 스테이지를 끝내면 세우는 건물 9개 ---------- */
  function bunting(c,x0,y0,x1,y1){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+.16,x1,y1);ink(c,LW*.7);var F=['#e2574c','#f8c33a','#5fb0e8','#8fcf74'];for(var i=1;i<6;i++){var t=i/6,x=x0+(x1-x0)*t,y=(1-t)*(1-t)*y0+2*t*(1-t)*((y0+y1)/2+.16)+t*t*y1;poly(c,[[x-.05,y],[x+.05,y],[x,y+.1]],F[i%4],LW*.5)}}
  var LAND={
    1:function(c){wall(c,-.32,.3,.24,.62,'#ece6f5');wall(c,.32,.3,.24,.62,'#ece6f5');cone(c,-.32,-.32,.36,.3,'#d9564a');cone(c,.32,-.32,.36,.3,'#d9564a');flag(c,-.32,-.6,.2,'#f8c33a');flag(c,.32,-.6,.2,'#f8c33a');
      c.beginPath();c.moveTo(-.2,.3);c.lineTo(-.2,-.24);c.lineTo(.2,-.24);c.lineTo(.2,.3);c.lineTo(.13,.3);c.lineTo(.13,.06);c.arc(0,.06,.13,0,Math.PI,true);c.lineTo(-.13,.3);c.closePath();c.fillStyle='#d5c8fa';c.fill();ink(c);P(c,[[0,-.2],[.07,-.15],[.045,-.07],[-.045,-.07],[-.07,-.15]]);c.fillStyle='#f8c33a';c.fill();ink(c,LW*.7)},
    2:function(c){pine(c,-.42,.12,1.5);pine(c,.42,.1,1.3);for(var i=0;i<4;i++)rect(c,-.28,.24-i*.09-.09,.56,.09,i%2?'#b97a48':'#cd8d57',LW*.8);door(c,-.08,.24,.15,.26);win(c,.14,.13,.12,.14);cone(c,0,-.11,.82,.46,'#4f9a56');pine(c,-.3,.36,.7);circ(c,.36,.3,.05,'#e2574c',LW*.6);circ(c,.43,.32,.04,'#fff',LW*.6)},
    3:function(c){c.save();c.scale(.94,.94);tower(c,-.22,0,.2,.8,'#fff',"#e06a9a",'#f8c33a');tower(c,.22,0,.2,.8,'#fff',"#e06a9a",'#f8c33a');wall(c,0,.24,.74,.5,'#f3eefc');tower(c,-.44,.3,.24,.56,'#fff','#7a5fd0');tower(c,.44,.3,.24,.56,'#fff','#7a5fd0');cone(c,0,-.26,.5,.34,'#e06a9a');door(c,0,.24,.18,.24);
      P(c,[0,1,2,3,4,5].map(function(i){return[Math.cos(i*1.0472)*.12,-.1+Math.sin(i*1.0472)*.12]}));c.fillStyle='#ffe58a';c.fill();ink(c,LW*.9);c.restore()},
    4:function(c){poly(c,[[-.24,.34],[-.17,-.62],[.17,-.62],[.24,.34]],'#6a5ab8');c.strokeStyle='#ffe58a';c.lineWidth=.035;c.lineCap='round';c.beginPath();[[.3,.02,.22,.2],[0,-.28,.195,.175],[-.3,-.57,.17,.155]].forEach(function(q){c.moveTo(-q[2]+.03,q[0]);c.lineTo(q[3]-.03,q[1]);c.moveTo(q[2]-.03,q[0]);c.lineTo(-q[3]+.03,q[1])});c.stroke();[.01,-.29].forEach(function(y){rect(c,-.23,y-.02,.46,.045,'#cfc3f4',LW*.7)});crenel(c,0,-.6,.44,.12,'#cfc3f4');cone(c,0,-.7,.36,.36,'#f0b32e');circ(c,0,-1.1,.075,'#fff2b0',LW*.8);tree(c,-.42,.32,.9);tree(c,.42,.32,.9)},
    5:function(c){rect(c,.24,-.5,.13,.3,'#b98a72');wall(c,0,.3,.84,.44,'#ffeccb');door(c,-.2,.3,.22,.3);rect(c,.06,.02,.26,.17,'#ffe58a',LW*.8);poly(c,[[-.5,-.14],[0,-.52],[0,-.14]],'#e2574c');poly(c,[[0,-.52],[.25,-.33],[0,-.14]],'#f8c33a');poly(c,[[.25,-.33],[.5,-.14],[0,-.14]],'#5fb0e8');circ(c,.3,-.62,.06,'#fff',LW*.6);circ(c,.38,-.74,.08,'#fff',LW*.6);poly(c,[[-.5,.3],[-.62,.3],[-.62,.18],[-.5,.18]],'#f59a78');poly(c,[[-.62,.18],[-.5,.18],[-.56,.08]],'#8fcf74')},
    6:function(c){c.save();c.scale(.74,.74);c.translate(0,-.08);BLD[8](c,3,0);c.restore()},
    7:function(c,top){if(!top){rect(c,-.4,.22,.8,.12,'#cfc3e6');rect(c,-.3,.08,.6,.15,'#ece6f5')}var w=W.PKWORK;if(w&&w.length){var b=[1e9,1e9,-1e9,-1e9];w.forEach(function(q){q.p.forEach(function(p){b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1])})});var z=Math.min(1/(b[2]-b[0]||1),.95/(b[3]-b[1]||1));w.forEach(function(q){poly(c,q.p.map(function(p){return[(p[0]-(b[0]+b[2])/2)*z,.07+(p[1]-b[3])*z]}),q.c,LW)})}
      else{poly(c,[[-.2,.07],[0,-.62],[.2,.07]],'#f8c33a');P(c,[[.02,.05],[0,-.58],[.18,.05]]);c.fillStyle='rgba(67,41,74,.15)';c.fill()}},
    8:function(c){wall(c,0,.34,.9,.5,'#f3eefc');P(c,[0,1,2,3,4,5,6,7].map(function(i){return[Math.cos(i*.7854+.3927)*.43,-.28+Math.sin(i*.7854+.3927)*.43]}));c.fillStyle='#fff';c.fill();ink(c);var F=['#e2574c','#4d86c6','#f8c33a','#5fb75a'];for(var i=0;i<8;i++){var a=i*.7854+.3927,b=a+.7854;poly(c,[[0,-.28],[Math.cos(a)*.36,-.28+Math.sin(a)*.36],[Math.cos(b)*.36,-.28+Math.sin(b)*.36]],F[i%4],LW*.7)}P(c,[0,1,2,3].map(function(i){return[Math.cos(i*1.5708)*.13,-.28+Math.sin(i*1.5708)*.13]}));c.fillStyle='#fff';c.fill();ink(c,LW*.7);door(c,0,.34,.18,.16);bunting(c,-.62,-.5,-.38,-.1);bunting(c,.38,-.1,.62,-.5);bunting(c,-.45,.1,.45,.1)},
    9:function(c){c.save();c.scale(1.12,1.12);for(var i=0;i<12;i++){var a=i*.5236;P(c,[[Math.cos(a)*.3,-.35+Math.sin(a)*.3],[Math.cos(a-.09)*.82,-.35+Math.sin(a-.09)*.82],[Math.cos(a+.09)*.82,-.35+Math.sin(a+.09)*.82]]);c.fillStyle='rgba(255,226,120,.75)';c.fill()}BLD[6](c,3,0);c.restore()}
  };
  /* 안내하는 친구 또각이: 육각형 얼굴에 건축가 모자 */
  function pal(c,x,y,s,t){if(IM.land){c.drawImage(IM.land,0,683,341,341,x-.853*s,y-.853*s+Math.sin((t||0)*2.4)*.03*s,1.706*s,1.706*s);return}c.save();c.translate(x,y+Math.sin((t||0)*2.4)*.03*s);c.scale(s,s);[-.2,.2].forEach(function(q){ell(c,q,.52,.13,.07,'#7a4526',LW)});P(c,[0,1,2,3,4,5].map(function(i){return[Math.cos(i*1.0472)*.5,Math.sin(i*1.0472)*.5]}));c.fillStyle='#ffd34a';c.fill();ink(c,.045);P(c,[[.25,-.4],[.47,0],[.25,.41],[.1,.41],[.3,0],[.1,-.4]]);c.fillStyle='rgba(224,138,20,.3)';c.fill();
    c.beginPath();c.arc(0,-.3,.36,Math.PI,0);c.closePath();c.fillStyle='#d9443c';c.fill();ink(c,.045);rect(c,-.46,-.33,.92,.09,'#f06a5c',.04);rect(c,-.05,-.68,.1,.34,'#fff',.03);
    var bl=((t||0)%3.4)<.12;[-.16,.16].forEach(function(q){if(bl){c.beginPath();c.moveTo(q-.05,0);c.lineTo(q+.05,0);ink(c,.04)}else{ell(c,q,0,.055,.08,INK,0);circ(c,q+.02,-.03,.02,'#fff',0)}});circ(c,-.28,.13,.055,'rgba(240,106,92,.55)',0);circ(c,.28,.13,.055,'rgba(240,106,92,.55)',0);c.beginPath();c.arc(0,.1,.1,.2,Math.PI-.2);ink(c,.04);c.restore()}
  /* 스테이지 건물 그림. old면 무너진 옛 모습(빛바랜 색) */
  function land(cv,i,w,h,old){var d=W.devicePixelRatio||1;cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d'),z=Math.min(w/1.75,h/1.95);c.setTransform(d*z,0,0,d*z,d*w/2,d*(h-.5*z));LAND[i](c);if(old){c.globalCompositeOperation='source-atop';c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(205,214,218,.7)';c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='source-over'}}

  /* ---------- 타일 바닥 ---------- */
  /* 변의 수마다 다른 땅 무늬(ground.webp, 한 칸 512). 128점이 길이 1이고, seed마다 자리를 옮겨 타일이 똑같아 보이지 않게 한다 */
  var GR={};
  function ground(c,n,seed){if(!IM.ground)return null;var g=GR[n],i=n-3;if(!g){g=GR[n]=document.createElement('canvas');g.width=g.height=512;g.getContext('2d').drawImage(IM.ground,i%3*512,Math.floor(i/3)*512,512,512,0,0,512,512)}
    var p=c.createPattern(g,'repeat'),u=1/128;p.setTransform(new DOMMatrix([u,0,0,u,seed*1.37,seed*.83]));return p}
  var DEP=.13;function edge(c,f,w){c.lineWidth=w;c.strokeStyle=f;c.lineJoin='round';c.stroke()}
  function base(c,t,o){o=o||{};var S=SH[t.s],n=S.n,C=COL[n],v=S.v.map(function(p){return G.rot(p,t.r,0,0)}),d=o.dep==null?DEP:o.dep;
    c.save();c.lineJoin='round';
    if(d){P(c,v.map(function(p){return[p[0],p[1]+d]}));c.fillStyle=C[2];c.fill();edge(c,C[3],LW);v.forEach(function(p,i){var q=v[(i+1)%v.length];if(q[0]<p[0]+1e-6){poly(c,[p,q,[q[0],q[1]+d],[p[0],p[1]+d]],C[2],0);edge(c,C[3],LW)}})}
    P(c,v);var pt=!o.plain&&ground(c,n,o.seed||0),gr=c.createLinearGradient(-S.rad*.6,-S.rad,S.rad*.5,S.rad);gr.addColorStop(0,C[1]);gr.addColorStop(.55,C[0]);gr.addColorStop(1,C[0]);c.fillStyle=gr;c.fill();if(pt){c.fillStyle=pt;c.fill();gr=c.createLinearGradient(0,-S.rad,0,S.rad);gr.addColorStop(0,'rgba(255,255,255,.2)');gr.addColorStop(.5,'rgba(255,255,255,.04)');gr.addColorStop(1,'rgba(60,30,60,.12)');c.fillStyle=gr;c.fill()}edge(c,C[3],LW*1.2);c.save();P(c,v);c.clip();
    var m=.07;P(c,v.map(function(p){var h=Math.hypot(p[0],p[1]);return[p[0]*(1-m*1.4/h),p[1]*(1-m*1.4/h)]}));c.strokeStyle=pt&&n===7?'#f6e2b4':C[1];c.lineWidth=pt&&n===7?.09:.05;c.stroke();
    if(!o.plain&&!pt){var r=rng((o.seed||7)*97+n);c.strokeStyle=C[2];c.globalAlpha=.4;c.lineWidth=.022;c.lineCap='round';for(var i=0;i<n*3;i++){var a=r()*7,q=r()*S.rad*.8,x=Math.cos(a)*q,y=Math.sin(a)*q;c.beginPath();c.moveTo(x-.035,y);c.lineTo(x,y-.045);c.lineTo(x+.03,y);c.stroke()}c.globalAlpha=1}
    c.restore();c.restore()}

  /* 화면 좌표에서 쓰는 돌 무늬. w는 무늬 한 바퀴의 너비 */
  function stone(c,x,y,w){if(!ground(c,6,0))return null;var p=c.createPattern(GR[6],'repeat'),u=w/256;p.setTransform(new DOMMatrix([u,0,0,u,x,y]));return p}

  /* ---------- 그림 저장해 두고 쓰기 ---------- */
  var cache={},cnt=0;
  function sprite(key,x0,y0,w,h,z,f){var b=Math.pow(1.3,Math.ceil(Math.log(z*(W.devicePixelRatio||1))/Math.log(1.3))),k=key+'@'+b.toFixed(1),s=cache[k];
    if(!s){if(++cnt>500){cache={};cnt=0}var cv=document.createElement('canvas');cv.width=Math.ceil(w*b);cv.height=Math.ceil(h*b);var c=cv.getContext('2d');c.scale(b,b);c.translate(-x0,-y0);f(c);s=cache[k]={cv:cv,x:x0,y:y0,w:cv.width/b,h:cv.height/b}}return s}
  function put(c,s){c.drawImage(s.cv,s.x,s.y,s.w,s.h)}
  /* c는 (1 = 변 하나) 크기로 맞춰져 있어야 한다. z는 화면 픽셀 배율 */
  function tileBase(c,t,z,o){var R=SH[t.s].rad+.1,sd=t.v%3||0;c.save();c.translate(t.x,t.y);put(c,sprite('b'+t.s+(Math.round(t.r*2)/2%SH[t.s].sym)+(o&&o.plain?'p':sd)+(o&&o.dep!=null?'d'+o.dep:''),-R,-R,R*2,R*2+.2,z,function(q){base(q,{s:t.s,r:t.r},Object.assign({seed:sd+1},o))}));c.restore()}
  function building(c,t,z,time,pop){if(t.lm){var q=pop==null?1:pop,g={sq:.95,pen:1.05,lhex:1.35}[t.s]||1.2;c.save();c.translate(t.x,t.y);c.scale(g*(2-q)*.5+g*.5*q,g*q);put(c,sprite('L'+t.lm+(t.lm===7?'w'+(W.PKWV||0):''),-1.1,-1.6,2.2,2.3,z*g,LAND[t.lm]));c.restore();return}var n=SH[t.s].n,k=t.k||1,v=t.v||0;c.save();c.translate(t.x,t.y);var sc={tri:1,rh:.88,trap:1.02,pen:1.05,rpen:1.2,lhex:1.25,hep:1.25,oct:1.35}[t.s]||1;if(pop!=null)c.scale(sc*(2-pop)*.5+sc*.5*pop,sc*pop);else c.scale(sc,sc);
    put(c,sprite('B'+n+k+(n===4?v%4:0),-1,-1.8,2,2.7,z*sc,function(q){BLD[n](q,k,v)}));if(n===5&&(IM.props||!IM.build))blades(c,k,time*.7+v);c.restore()}
  function garden(c,x,y,z,seed,s){c.save();c.translate(x,y);c.scale(s,s);if(IM.props){put(c,sprite('g',-.3,-.3,.6,.6,z,function(q){shadow(q,0,.06,.24,.2);prop(q,11,0,0,.36/139,144,146)}));c.restore();return}put(c,sprite('g'+seed%4,-.3,-.3,.6,.6,z,function(q){ell(q,0,0,.17,.15,'#5fae54',0);var F=['#ff6f91','#ffffff','#ff9d3b','#b46cf0'];flower(q,0,-.07,1.1,F[seed%4]);flower(q,-.09,.03,1,F[(seed+1)%4]);flower(q,.09,.03,1,F[(seed+2)%4]);flower(q,0,.09,.9,F[(seed+3)%4])}));c.restore()}
  /* 조각 하나를 캔버스에 꽉 차게 그리기 (타일 상자, 도감) */
  function icon(cv,t,w,h,o){o=o||{};var d=W.devicePixelRatio||1;cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d'),S=SH[t.s],v=S.v.map(function(p){return G.rot(p,t.r||0,0,0)}),X=v.map(function(p){return p[0]}),Y=v.map(function(p){return p[1]}),
      x0=Math.min.apply(0,X),x1=Math.max.apply(0,X),y0=Math.min.apply(0,Y),y1=Math.max.apply(0,Y),pad=o.pad||7,z=Math.min(o.z||999,(w-pad*2)/(x1-x0),(h-pad*2)/(y1-y0+DEP));
    c.setTransform(d*z,0,0,d*z,d*(w/2-(x0+x1)/2*z),d*(h/2-(y0+y1+DEP)/2*z));if(o.shadow){P(c,v);c.fillStyle='rgba(67,41,74,.22)';c.fill();return z}
    base(c,{s:t.s,r:t.r||0},{plain:o.plain!==false});if(o.lm)building(c,{s:t.s,x:0,y:.05,lm:o.lm},z*.9,0);if(o.bld)building(c,{s:t.s,x:0,y:0,v:0,k:1},z,0);return z}
  /* ---------- 그림 파일 ---------- */
  var IM={},A;
  function shadow(c,x,y,a,b){c.save();c.translate(x,y);c.scale(a,b);var g=c.createRadialGradient(0,0,.2,0,0,1);g.addColorStop(0,'rgba(40,40,70,.34)');g.addColorStop(1,'rgba(40,40,70,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}
  /* build.webp: 한 칸 288, 140.6점이 길이 1, 기준점은 칸 안의 (144, 200). land.webp: 한 칸 341.33, 153.3점이 길이 1, 기준점 (170.67, 244) */
  function bimg(c,x,k){var z=140.6;c.drawImage(IM.build,x*288,(k-1)*288,288,288,-144/z,-200/z,288/z,288/z)}
  function limg(c,i){var z=153.3,u=1024/3;i--;c.drawImage(IM.land,i%3*u,Math.floor(i/3)*u,u,u,-170.67/z,-244/z,u/z,u/z)}
  /* props.webp: 한 칸 288, 네 칸씩 네 줄. 0 양, 1 뛰는 양, 2 울타리 기둥, 3 닫힌 문, 4 열린 문, 5~7 호수, 8 풍차 몸, 9 풍차 날개, 10 받침대, 11 꽃밭, 12~13 지붕 색이 다른 풍차 몸
     칸 안의 (ax, ay)를 (x, y)에 놓고 s배로 그린다 */
  function prop(c,i,x,y,s,ax,ay){if(!IM.props)return false;c.drawImage(IM.props,i%4*288,Math.floor(i/4)*288,288,288,x-ax*s,y-ay*s,288*s,288*s);return true}
  var MILL=[.82,.98,1.14];
  var SHD={3:[[0,.1,.38,.1],[0,.12,.42,.11],[0,.14,.44,.12]],4:[[0,.2,.38,.09],[0,.27,.42,.12],[0,.29,.66,.15]],5:[[.02,.2,.4,.12],[.02,.2,.46,.14],[.04,.2,.5,.15]],6:[[0,.27,.62,.12],[0,.27,.62,.12],[0,.28,.62,.13]]};
  function swap(n){cache={};cnt=0;
    if(n==='build')(IM.props?[3,4,6]:[3,4,5,6]).forEach(function(m){BLD[m]=function(c,k,v){var s=SHD[m][k-1];var g=m===6?1.16:m===4?1.08:1.12;c.save();c.scale(g,g);c.translate(0,.02);shadow(c,s[0],s[1],s[2],s[3]);bimg(c,m===3?0:m===4?1+v%4:m===5?5:6,k);c.restore()}});
    if(n==='props'){BLD[7]=function(c,k){prop(c,4+k,0,.1,1/108,146,168)};
      BLD[5]=function(c,k){var m=MILL[k-1]/221;shadow(c,.04,.27,.42,.13);if(k>1)prop(c,11,-.4,.22,.28/139,144,146);if(k>2)prop(c,11,.42,.24,.28/139,144,146);prop(c,[8,12,13][k-1],0,.3,m,144,246)};
      var old=LAND[7];LAND[7]=function(c){shadow(c,0,.34,.62,.13);prop(c,10,0,.38,.86/202,143.5,216);old(c,1)}}
    if(n==='land'){[1,2,3,4,5,6,8,9].forEach(function(i){LAND[i]=function(c){shadow(c,0,.3,.72,.12);limg(c,i)}});BLD[8]=function(c){c.save();c.scale(1.3,1.3);c.translate(0,.06);limg(c,6);c.restore()}}}
  ['build','land','props','ground','invite','desk','home','meadow','forest','hall','night','fest','grass'].forEach(function(n){var m=new Image();m.onload=function(){IM[n]=m;swap(n);if(A.onload)A.onload(n)};m.src='./art/'+n+'.webp'});
  /* 배경을 화면에 꽉 차게. fx, fy = 꼭 보여야 하는 곳(0~1). 그리면 true */
  function bg(c,n,w,h,fx,fy,dim){var m=IM[n];if(!m)return false;var z=Math.max(w/m.width,h/m.height),W1=m.width*z,H1=m.height*z,x=Math.max(w-W1,Math.min(0,w/2-W1*(fx==null?.5:fx))),y=Math.max(h-H1,Math.min(0,h/2-H1*(fy==null?.5:fy)));c.drawImage(m,x,y,W1,H1);if(dim){c.fillStyle=dim;c.fillRect(0,0,w,h)}return true}
  /* 아래에서부터 k(0~1)만큼만 제 색으로 보이는 지역 건물 */
  function rise(c,i,x,y,h,k){if(!IM.land)return false;var u=1024/3,sx=(i-1)%3*u,sy=Math.floor((i-1)/3)*u;c.save();c.globalAlpha=.32;c.drawImage(IM.land,sx,sy,u,u,x-h/2,y-h,h,h);c.globalAlpha=1;if(k>0)c.drawImage(IM.land,sx,sy+u*(1-k),u,u*k,x-h/2,y-h*k,h,h*k);c.restore();return true}
  A=W.ART={IM:IM,bg:bg,rise:rise,prop:prop,stone:stone,LAND:LAND,land:land,pal:pal,bunting:bunting,sprite:sprite,put:put,wall:wall,cone:cone,rect:rect,COL:COL,INK:INK,P:P,poly:poly,circ:circ,ell:ell,flag:flag,tree:tree,pine:pine,tower:tower,house:house,flower:flower,base:base,tileBase:tileBase,building:building,garden:garden,icon:icon,rng:rng,DEP:DEP,ink:ink,LW:LW};
})(window);
