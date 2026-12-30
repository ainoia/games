/* 현재 게임의 자체 배경음악을 배움 놀이터 공통 일시정지 메뉴에 연결한다.
   공통 메뉴 모양은 menu.js 그대로. 기존 음원과 효과음은 보존한다. */
(function(){
  var W=window,D=document,PREF='baeum-music',paused=false,btn=null,touched=false;
  var enabled=function(){try{return localStorage.getItem(PREF)!=='0'}catch(e){return true}};
  W.__baeumOwnMusic=true;
  W.__baeumBgmEnabled=function(){return enabled()&&!paused&&!D.hidden};
  function audio(){return D.getElementById('bgm')}
  function sync(){
    var a=audio();if(!a)return;
    a.muted=!enabled();
    if(paused||D.hidden||!enabled()){a.pause();return}
    if(touched&&typeof W.__baeumPlayOwnMusic==='function')W.__baeumPlayOwnMusic();
  }
  function label(){if(btn)btn.setLabel('배경음악 '+(enabled()?'끄기':'켜기'))}
  function add(){
    if(btn||!W.BaeumMenu)return;
    btn=W.BaeumMenu.add('',function(){
      try{localStorage.setItem(PREF,enabled()?'0':'1')}catch(e){}
      touched=true;label();sync();
    },'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0');
    label();
  }
  W.addEventListener('baeum-menu-ready',add);
  W.addEventListener('baeum-menu-open',function(){paused=true;label();});
  W.addEventListener('baeum-menu-close',function(){paused=false;sync()});
  W.addEventListener('baeum-menu-leave',function(){paused=true;sync()});
  D.addEventListener('visibilitychange',sync);
  W.addEventListener('storage',function(e){if(e.key===PREF){label();sync()}});
  D.addEventListener('pointerdown',function(e){if(!e.isTrusted)return;if(!touched){touched=true;sync()}},{capture:true,passive:true});
  D.addEventListener('keydown',function(e){if(!e.isTrusted)return;if(!touched){touched=true;sync()}},{capture:true});
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){var a=audio();if(a)a.muted=!enabled();add()});else add();
})();

