/* 다각형 왕국: 도형 계산. 변 하나의 길이가 1이고, 각도는 화면에서 시계 방향이다. */
(function(W){
  var R=Math.PI/180,EPS=1e-6;
  /* d: 변의 방향, l: 변의 길이(없으면 모두 1) */
  var DEF={
    tri:{d:[0,120,240]},
    sq:{d:[0,90,180,270]},
    rh:{d:[0,60,180,240]},
    trap:{d:[0,120,180,240],l:[2,1,1,1]},
    pen:{d:[0,90,120,240,270]},
    rpen:{d:[0,72,144,216,288]},
    hex:{d:[0,60,120,180,240,300]},
    lhex:{d:[0,60,120,180,240,300],l:[2,1,1,2,1,1]},
    hep:{d:[0,30,90,120,210,240,270]},
    oct:{d:[0,45,90,135,180,225,270,315]}
  };
  var KO={3:'삼각형',4:'사각형',5:'오각형',6:'육각형',7:'칠각형',8:'팔각형'},SH={};
  Object.keys(DEF).forEach(function(k){
    var D=DEF[k],n=D.d.length,l=D.l||D.d.map(function(){return 1}),x=0,y=0,v=[],u=[],ang=[];
    D.d.forEach(function(a,i){v.push([x,y]);var c=Math.cos(a*R),s=Math.sin(a*R),t=180-((D.d[i]-D.d[(i+n-1)%n]+360)%360);ang.push(t);
      for(var j=0;j<l[i];j++)u.push({p:[x+c*j,y+s*j],a:a,in:j?180:t});x+=c*l[i];y+=s*l[i]});
    var A=0,cx=0,cy=0;v.forEach(function(p,i){var q=v[(i+1)%n],z=p[0]*q[1]-q[0]*p[1];A+=z;cx+=(p[0]+q[0])*z;cy+=(p[1]+q[1])*z});A/=2;cx/=6*A;cy/=6*A;
    v=v.map(function(p){return[p[0]-cx,p[1]-cy]});u.forEach(function(q){q.p=[q.p[0]-cx,q.p[1]-cy]});
    var eq=l.every(function(q){return q===l[0]}),ea=ang.every(function(q){return Math.abs(q-ang[0])<.01}),sym=360;
    for(var r=1;r<360;r++){if(v.every(function(p){var c=Math.cos(r*R),s=Math.sin(r*R),X=p[0]*c-p[1]*s,Y=p[0]*s+p[1]*c;return v.some(function(q){return Math.hypot(q[0]-X,q[1]-Y)<1e-3})})){sym=r;break}}
    SH[k]={k:k,n:n,name:KO[n],v:v,u:u,ang:ang,len:l,area:A,eqL:eq,eqA:ea,reg:eq&&ea,sym:sym,rad:Math.max.apply(0,v.map(function(p){return Math.hypot(p[0],p[1])})),
      inr:Math.min.apply(0,v.map(function(p,i){var q=v[(i+1)%n],L=Math.hypot(q[0]-p[0],q[1]-p[1]);return Math.abs(p[0]*q[1]-q[0]*p[1])/L}))};
  });
  function rot(p,r,x,y){var c=Math.cos(r*R),s=Math.sin(r*R);return[p[0]*c-p[1]*s+x,p[0]*s+p[1]*c+y]}
  function verts(t){return SH[t.s].v.map(function(p){return rot(p,t.r,t.x,t.y)})}
  function units(t){return SH[t.s].u.map(function(q){return rot(q.p,t.r,t.x,t.y)})}
  function segs(t){var u=units(t),n=u.length;return u.map(function(p,i){var q=u[(i+1)%n];return{a:p,b:q,mx:(p[0]+q[0])/2,my:(p[1]+q[1])/2,i:i}})}
  function area(P){var A=0;for(var i=0;i<P.length;i++){var p=P[i],q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]}return A/2}
  /* 볼록 다각형 두 개가 겹친 부분 */
  function clip(P,Q){var o=P;for(var i=0;i<Q.length&&o.length;i++){var a=Q[i],b=Q[(i+1)%Q.length],n=[],ex=b[0]-a[0],ey=b[1]-a[1];
      for(var j=0;j<o.length;j++){var p=o[j],q=o[(j+1)%o.length],sp=ex*(p[1]-a[1])-ey*(p[0]-a[0]),sq=ex*(q[1]-a[1])-ey*(q[0]-a[0]);
        if(sp>=0)n.push(p);if(sp>=0!==sq>=0){var t=sp/(sp-sq);n.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}
      o=n}return o}
  function over(s,t){var d=Math.hypot(s.x-t.x,s.y-t.y);if(d>SH[s.s].rad+SH[t.s].rad)return 0;var c=clip(verts(s),verts(t));return c.length>2?area(c):0}
  function has(t,x,y){var v=verts(t);for(var i=0;i<v.length;i++){var a=v[i],b=v[(i+1)%v.length];if((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])<-EPS)return false}return true}
  function norm(a){a=(a%360+360)%360;return a>180?a-360:a}
  /* 도형 s의 i번째 변을 변 g에 맞댄 자리 */
  function attach(s,i,g){var S=SH[s],ga=Math.atan2(g.a[1]-g.b[1],g.a[0]-g.b[0])/R,r=ga-S.u[i].a,p=rot(S.u[i].p,r,0,0);
    r=(r%360+360)%360;if(Math.abs(r-Math.round(r))<1e-6)r=Math.round(r)%360;return{s:s,r:r,x:g.b[0]-p[0],y:g.b[1]-p[1]}}
  function near(p,q){return Math.abs(p[0]-q[0])<2e-3&&Math.abs(p[1]-q[1])<2e-3}
  /* 붙이기 목록으로 모양 만들기: [도형] 또는 [도형, 몇 번째 조각, 그 조각의 변, 내 변] */
  function build(L,r0){var o=[];L.forEach(function(q,i){o.push(i?attach(q[0],q[3]||0,segs(o[q[1]])[q[2]]):{s:q[0],x:0,y:0,r:r0||0})});return o}
  /* 조각들을 합친 모양의 둘레(길이 1인 변들) */
  function outline(T){var g=[];T.forEach(function(t){segs(t).forEach(function(s){var k=g.findIndex(function(h){return near(h.a,s.b)&&near(h.b,s.a)});if(k>=0)g.splice(k,1);else g.push(s)})});return g}
  function inside(t,T){var v=verts(t),A=0;T.forEach(function(q){if(Math.hypot(q.x-t.x,q.y-t.y)>SH[q.s].rad+SH[t.s].rad)return;var c=clip(v,verts(q));if(c.length>2)A+=area(c)});return A>SH[t.s].area-.01}
  function box(T){var a=[1e9,1e9,-1e9,-1e9];T.forEach(function(t){verts(t).forEach(function(p){a[0]=Math.min(a[0],p[0]);a[1]=Math.min(a[1],p[1]);a[2]=Math.max(a[2],p[0]);a[3]=Math.max(a[3],p[1])})});return a}
  function uniq(P){var o=[];P.forEach(function(p){if(!o.some(function(q){return near(p,q)}))o.push(p)});return o}
  /* 남은 자리를 채우는 방법 하나를 찾는다. T 채울 모양, P 놓은 조각, kinds {도형:개수}, opt {max, ok(조각들)} */
  function solve(T,P,kinds,opt){opt=opt||{};var pts=[],lim=Date.now()+(opt.ms||1500);
    T.concat(P).forEach(function(t){units(t).forEach(function(p){pts.push(p)});if(t.s==='hex')pts.push([t.x,t.y])});pts=uniq(pts);
    var sm=[],b=box(T),st=.21;for(var y=b[1]+.07;y<b[3];y+=st)for(var x=b[0]+.09+(Math.round(y/st)%2)*.1;x<b[2];x+=st)if(T.some(function(t){return has(t,x,y)})&&!P.some(function(t){return has(t,x,y)}))sm.push([x,y]);
    var ks=Object.keys(kinds).filter(function(k){return kinds[k]>0}).sort(function(p,q){return SH[q].area-SH[p].area}),C=[],by=sm.map(function(){return[]});
    if(opt.small)ks.reverse();
    ks.forEach(function(k){pts.forEach(function(p){for(var r=0;r<360;r+=30){var o=rot(SH[k].v[0],r,0,0),t={s:k,r:r,x:p[0]-o[0],y:p[1]-o[1]};
      if(C.some(function(c){return c.t.s===k&&Math.abs(c.t.x-t.x)<2e-3&&Math.abs(c.t.y-t.y)<2e-3&&Math.abs((c.t.r-r)%SH[k].sym)<.1}))continue;
      if(!inside(t,T)||P.some(function(q){return over(q,t)>.01}))continue;
      var m=[];sm.forEach(function(q,i){if(has(t,q[0],q[1]))m.push(i)});var c={t:t,m:m};C.push(c);m.forEach(function(i){by[i].push(c)})}})});
    var cov=new Uint8Array(sm.length),use={},sol=[],need=T.reduce(function(a,t){return a+SH[t.s].area},0)-P.reduce(function(a,t){return a+SH[t.s].area},0);
    function go(left){if(Date.now()>lim)return false;if(left<.02)return!opt.ok||opt.ok(P.concat(sol));
      if(opt.max!=null&&P.length+sol.length>=opt.max)return false;
      var bi=-1,bl=null;for(var i=0;i<sm.length;i++)if(!cov[i]){var l=by[i].filter(function(c){return(use[c.t.s]||0)<kinds[c.t.s]&&c.m.every(function(j){return!cov[j]})});if(!bl||l.length<bl.length){bl=l;bi=i;if(!l.length)return false}}
      if(bi<0)return false;
      for(var j=0;j<bl.length;j++){var c=bl[j];if(sol.some(function(q){return over(q,c.t)>.01}))continue;c.m.forEach(function(i){cov[i]=1});use[c.t.s]=(use[c.t.s]||0)+1;sol.push(c.t);
        if(go(left-SH[c.t.s].area))return true;sol.pop();use[c.t.s]--;c.m.forEach(function(i){cov[i]=0})}
      return false}
    var ok=go(need);return ok?sol:null}
  W.GEO={SH:SH,KO:KO,verts:verts,units:units,segs:segs,area:area,clip:clip,over:over,has:has,norm:norm,attach:attach,near:near,build:build,outline:outline,inside:inside,box:box,uniq:uniq,solve:solve,rot:rot};
})(typeof window!=='undefined'?window:globalThis);
