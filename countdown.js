(function(){
  var T1=new Date('2026-12-06T20:00:00+09:00').getTime();
  var END=new Date('2026-12-12T23:00:00+09:00').getTime();
  function pad(n){return n<10?'0'+n:''+n}
  function tick(){
    var now=Date.now(), els=document.querySelectorAll('[data-countdown]');
    els.forEach(function(el){
      var d=el.querySelector('[data-d]'),h=el.querySelector('[data-h]'),m=el.querySelector('[data-m]'),s=el.querySelector('[data-s]'),lab=el.querySelector('[data-label]');
      if(now>=END){el.classList.add('is-over');if(lab)lab.textContent='セミナーは終了しました';return}
      if(now>=T1){el.classList.add('is-live');if(lab)lab.textContent='ただいま開催中';return}
      var r=Math.floor((T1-now)/1000);
      if(d)d.textContent=Math.floor(r/86400);
      if(h)h.textContent=pad(Math.floor(r%86400/3600));
      if(m)m.textContent=pad(Math.floor(r%3600/60));
      if(s)s.textContent=pad(r%60);
      el.classList.add('is-ready');
    });
  }
  tick(); setInterval(tick,1000);
})();
