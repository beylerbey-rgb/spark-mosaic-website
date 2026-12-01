(() => {
  const stage = document.getElementById('puzzle-stage');
  const button = document.getElementById('fullscreen-toggle');
  if (!stage || !button) return;
  let fallback = false;
  const active = () => document.fullscreenElement === stage || fallback;
  function sync() {
    const isActive = active();
    button.textContent = isActive ? '✕ Exit Full Screen' : '⛶ Full Screen';
    button.setAttribute('aria-label', isActive ? 'Exit puzzle full screen' : 'Enter puzzle full screen');
    button.setAttribute('aria-pressed', String(isActive));
    document.body.classList.toggle('puzzle-fullscreen-fallback',fallback);
    stage.classList.toggle('is-faux-fullscreen',fallback);
  }
  button.addEventListener('click',async () => {
    if(active()) {
      if(document.fullscreenElement === stage) {
        try { await document.exitFullscreen(); } catch(e) { console.warn('Could not exit fullscreen:', e); }
      } else { fallback=false; }
    } else if (typeof stage.requestFullscreen === 'function') {
      try { await stage.requestFullscreen(); }
      catch(e) { fallback=true; }
    } else { fallback=true; }
    sync();
  });
  document.addEventListener('fullscreenchange',sync);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && fallback){fallback=false;sync();}
  });
  sync();
})();
