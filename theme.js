/* Light/dark mode. Loaded in <head> so the saved choice applies before the page draws.
   Any <button data-theme-toggle> switches it. Without a saved choice, it follows the system. */
(function(){
  var KEY='tracker-theme', root=document.documentElement;
  try{var t=localStorage.getItem(KEY); if(t==='dark'||t==='light') root.setAttribute('data-theme',t);}catch(e){}
  function current(){
    var t=root.getAttribute('data-theme');
    if(t) return t;
    return window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  }
  function paint(){
    document.querySelectorAll('[data-theme-toggle]').forEach(function(b){
      b.textContent=current()==='dark'?'Light mode':'Dark mode';
    });
  }
  document.addEventListener('DOMContentLoaded',function(){
    paint();
    document.querySelectorAll('[data-theme-toggle]').forEach(function(b){
      b.addEventListener('click',function(){
        var next=current()==='dark'?'light':'dark';
        root.setAttribute('data-theme',next);
        try{localStorage.setItem(KEY,next);}catch(e){}
        paint();
      });
    });
  });
})();
