/* 배움 놀이터 반 나누기: 다른 반이 해도 4학년 3반 기록과 섞이지 않게 한다
   - 번호로 들어가는 게임의 <head> 안, 게임 코드보다 앞에 <script src="../class.js"></script> 한 줄을 넣는다.
   - 게임은 window.__baeumClass(반 코드 4자리)와 window.__baeumClassName(반 이름)을 쓴다.
   - 4303(4학년 3반)은 예전 저장 자리를 그대로 쓴다. 다른 반은 태블릿 안의 기록도 반마다 나누어 둔다.
   - 다른 반이 만든 방 코드는 서버의 rooms/classes/코드 에 적힌다. */
(function(){
  if(window.BaeumClass)return;
  var D=document,W=window,ME='baeum-class',HOME={c:'4303',n:'4학년 3반'},SP=Storage.prototype,g0=SP.getItem,s0=SP.setItem,r0=SP.removeItem;
  var DB=(typeof W.__DB==='string'&&/^https?:\/\/[^/]+\/?$/.test(W.__DB)?W.__DB.replace(/\/$/,''):'https://class-games-f8f6f-default-rtdb.asia-southeast1.firebasedatabase.app')+'/rooms/classes/';
  var LS=null;try{LS=W.localStorage}catch(e){}
  var cur=null;try{cur=JSON.parse(g0.call(LS,ME))}catch(e){}
  if(!cur||!/^\d{4}$/.test(cur.c))cur=null;
  /* 반 코드가 생기기 전부터 쓰던 태블릿은 4학년 3반 것이다 */
  if(!cur&&LS)try{for(var i=0;i<LS.length;i++)if(/^(skyArchitect|graph-truck|rule-temple|dotking|dongne|kkoma|gyoryu-(save|names)|townhall|magnet-n|magicIsland\.(v2|last)|biolab-n|sbt-(p|last)|eg_|pc_|haesol)/.test(LS.key(i))){cur=HOME;break}if(cur)s0.call(LS,ME,JSON.stringify(cur))}catch(e){cur=cur||null}
  var C=cur?cur.c:'0000';
  W.__baeumClass=C;W.__baeumClassName=cur?cur.n:'우리 반';
  if(C!=='4303'){var P='c'+C+'|',fix=function(t,k){k=String(k);return t===LS&&k!==ME?P+k:k};
    SP.getItem=function(k){return g0.call(this,fix(this,k))};SP.setItem=function(k,v){return s0.call(this,fix(this,k),v)};SP.removeItem=function(k){return r0.call(this,fix(this,k))};
    if(/\/village-solver\//.test(location.pathname))try{LS.setItem('haesol-room',JSON.stringify(C))}catch(e){}}

  function api(c,m,b){var a=new AbortController(),t=setTimeout(function(){a.abort()},8000);return fetch(DB+c+'.json',{method:m||'GET',body:b,cache:'no-store',signal:a.signal}).then(function(r){clearTimeout(t);if(!r.ok){var e=new Error('server');e.s=r.status;throw e}return r.json()})}
  var B='"IBM Plex Sans KR","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
  var s=null,host=null,opened=false;
  function el(t,a,x){var e=D.createElement(t);for(var k in a||{})if(k==='on')e.onclick=a[k];else e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
  function layer(o){host.style.cssText='all:initial;position:fixed;z-index:'+(o?2147483200:2147482500)+';left:0;top:0;width:0;height:0'}
  /* 색과 모양은 guide.js가 알려 주는 그 게임의 일시정지 창 모양을 따른다. guide.js가 없으면 기본 모양으로 나온다 */
  var ready=false;
  function dress(){var g=W.BaeumGuide;if(!s||!opened||!g||!g.skin)return;var T=g.skin(s);
    s.getElementById('th').textContent='#c{'+T.c+T.vars+'}#v{background:'+T.v+'}button{'+T.b+'}button.p{'+T.p+'}input{border-color:var(--hd)}h2{color:var(--tt)}.big{color:var(--hd)}.t{border-color:var(--ln);color:inherit}.m{color:'+(T.dark?'#ffc2b0':'#a82a16')+'}';
    g.font(T.f,s.getElementById('c').textContent+STO+'방을찾고있어요잠깐만기다려주세',function(f){s.getElementById('c').style.fontFamily=f});show()}
  function show(){ready=true;s.getElementById('c').style.opacity=''}
  function build(){host=el('div',{id:'baeum-class'});layer(false);s=host.attachShadow({mode:'open'});
    s.innerHTML='<style>*{box-sizing:border-box}[hidden]{display:none!important}#v{position:fixed;inset:0;background:rgba(18,22,34,.72);display:grid;place-items:center;padding:12px;overflow:auto}'
     +'#c{width:min(480px,100%);background:#fffdf6;color:#22314a;border-radius:20px;padding:22px;word-break:keep-all;font:400 18px/1.55 '+B+'}form,.g{display:grid;gap:14px}h2{margin:0;font-weight:400;font-size:27px;line-height:1.25}p{margin:0}label{display:grid;gap:5px;font-weight:700;font-size:17px}'
     +'input{width:100%;height:56px;border:2px solid #8593a8;border-radius:12px;background:#fff;color:#22314a;padding:0 14px;font:400 23px/1 '+B+'}input.k{text-align:center;font-size:32px;letter-spacing:.25em}input:focus-visible,button:focus-visible{outline:4px solid #f0b93a;outline-offset:2px}'
     +'button{min-height:54px;border-radius:12px;border:2px solid #c9d1dd;background:#fff;color:#22314a;padding:6px 16px;font-family:inherit;font-weight:400;font-size:20px;line-height:1.25;cursor:pointer;touch-action:manipulation}button.p{background:#1f5fa8;border-color:#1f5fa8;color:#fff}button:disabled{opacity:.5}'
     +'.r{display:flex;gap:10px;flex-wrap:wrap}.r button{flex:1 1 130px}.m{color:#b3341f;font-weight:700;min-height:28px}.big{font-weight:400;font-size:58px;line-height:1.1;letter-spacing:.12em;text-align:center;color:#174a85}.t{border-top:2px solid #e3e7ee;padding-top:14px;display:grid;gap:8px;font-size:17px;color:#51607a}</style><style id="th"></style><div id="v" hidden><div id="c" role="dialog" aria-modal="true" aria-label="우리 반"></div></div>';
    ['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','touchend','wheel','click','input','change','submit'].forEach(function(t){host.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
    D.documentElement.appendChild(host)}
  ['keydown','keyup','keypress'].forEach(function(t){W.addEventListener(t,function(e){if(!opened)return;e.stopImmediatePropagation();if(t==='keydown'&&e.key==='Escape'&&cur)hide()},true)});
  function page(){var c=s.getElementById('c');c.textContent='';for(var i=0;i<arguments.length;i++)c.appendChild(arguments[i]);opened=true;layer(true);s.getElementById('v').hidden=false;
    /* 게임 모양을 아직 받지 못했으면 아주 잠깐 기다렸다가 보인다 */
    if(!ready){c.style.opacity='0';setTimeout(show,700)}dress();var f=c.querySelector('input,button.p');if(f)f.focus({preventScroll:true})}
  function hide(){opened=false;layer(false);s.getElementById('v').hidden=true}
  function pick(o){try{s0.call(LS,ME,JSON.stringify(o))}catch(e){return false}location.reload();return true}
  var STO='이 태블릿에 반 코드를 저장할 수 없어요. 브라우저의 시크릿 모드를 끄고 다시 해 주세요.';
  function row(){var r=el('div',{class:'r'});[].forEach.call(arguments,function(b){if(b)r.appendChild(b)});return r}
  function field(l,a){var L=el('label',{},l),i=el('input',a);L.appendChild(i);L.i=i;return L}

  /* 다른 반: 빈 방 코드를 하나 얻는다. 이미 쓰는 숫자는 건너뛴다 */
  function room(n,left){var c=String(1000+Math.floor(Math.random()*9000));if(c===HOME.c)return room(n,left);
    return api(c).then(function(r){if(r){if(left<1)throw new Error('full');return room(n,left-1)}return api(c,'PUT',JSON.stringify({n:n,t:Date.now()})).then(function(){return{c:c,n:n}})})}
  function why(x){return x.s===401||x.s===403?'서버가 방 만들기를 허락하지 않았어요. 배움 놀이터를 만든 선생님께 알려 주세요.':'서버에 연결하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'}
  function wait(m,on){m.textContent=on?'잠깐만 기다려 주세요…':'';s.querySelectorAll('button').forEach(function(b){b.disabled=on})}

  function enter(){if(!host)build();var g=el('div',{class:'g'}),m=el('p',{class:'m',role:'status'});
    g.appendChild(el('h2',{},'어느 반이에요?'));if(cur)g.appendChild(el('p',{},'지금은 '+label(cur)+'이에요.'));
    g.appendChild(el('button',{class:'p',on:function(){if(!pick(HOME))m.textContent=STO}},HOME.n));
    g.appendChild(el('button',{on:code},'다른 반: 방 코드 넣기'));
    g.appendChild(el('button',{on:function(){wait(m,true);room('혼자 하기',20).then(function(o){if(!pick(o)){wait(m,false);m.textContent=STO}},function(x){wait(m,false);m.textContent=why(x)})}},'다른 반: 코드 없이 혼자 하기'));
    g.appendChild(m);var t=el('div',{class:'t'});t.appendChild(el('span',{},'다른 반 선생님은 방을 만들어 코드를 알려 주세요.'));
    t.appendChild(el('button',{on:function(){wait(m,true);room('다른 반',20).then(done,function(x){wait(m,false);m.textContent=why(x)})}},'다른 반 선생님: 방 만들기'));g.appendChild(t);
    if(cur)g.appendChild(el('button',{on:hide},'닫기'));page(g)}
  function label(o){return o.n==='다른 반'?'방 '+o.c:o.n}
  function code(){var f=el('form'),k=field('방 코드 숫자 4자리',{class:'k',inputmode:'numeric',maxlength:'4',autocomplete:'off'}),m=el('p',{class:'m',role:'status'}),ok=el('button',{class:'p'},'들어가기');
    f.appendChild(el('h2',{},'방 코드를 넣어요'));f.appendChild(el('p',{},'선생님이 알려 주신 숫자를 넣어요.'));f.appendChild(k);f.appendChild(m);f.appendChild(row(el('button',{type:'button',on:enter},'뒤로'),ok));
    f.onsubmit=function(e){e.preventDefault();var c=k.i.value.trim();if(!/^\d{4}$/.test(c)){m.textContent='숫자 4자리를 모두 넣어 주세요.';return}
      if(c===HOME.c){m.textContent='4학년 3반은 뒤로 가서 「4학년 3반」을 눌러 주세요.';return}ok.disabled=true;m.textContent='방을 찾고 있어요…';
      api(c).then(function(r){ok.disabled=false;if(!r||r.n!=='다른 반'){m.textContent='그런 방이 없어요. 숫자를 다시 확인해 주세요.';return}if(!pick({c:c,n:r.n}))m.textContent=STO},function(x){ok.disabled=false;m.textContent=why(x)})};page(f)}
  function done(o){var g=el('div',{class:'g'}),m=el('p',{class:'m',role:'status'});g.appendChild(el('h2',{},'방을 만들었어요'));g.appendChild(el('p',{class:'big'},o.c));
    g.appendChild(el('p',{},'칠판에 적어 주세요. 아이들은 「다른 반: 방 코드 넣기」를 눌러 이 숫자를 넣어요.'));g.appendChild(el('p',{},'한 번 넣으면 번호로 들어가는 다른 게임에서도 같은 방으로 들어가요.'));
    g.appendChild(m);g.appendChild(el('button',{class:'p',on:function(){if(!pick(o))m.textContent=STO}},'이 방으로 시작하기'));page(g)}
  W.BaeumClass={cur:cur,label:cur?label(cur):'',open:enter,dress:dress};
  function start(){if(!host)build();if(!cur)enter()}
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
