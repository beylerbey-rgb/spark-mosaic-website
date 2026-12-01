/* Shared puzzle detail viewer. All content and order come from puzzles.json. */
(() => {
  const $ = id => document.getElementById(id);
  const image=$('puzzle-image'), position=$('puzzle-position'), title=$('puzzle-title');
  const panel=$('answer-panel'), toggle=$('answer-toggle');
  const frame=document.querySelector('.puzzle-image-frame');
  image.addEventListener('load',()=>{
    if(image.naturalWidth && image.naturalHeight)
      frame.style.setProperty('--puzzle-aspect',image.naturalWidth+' / '+image.naturalHeight);
  });
  const nav = [['prev-puzzle',-1],['next-puzzle',1],['fullscreen-prev',-1],['fullscreen-next',1]];
  let items=[], current=-1, busy=false;
  const href = p => 'puzzle.html?id='+encodeURIComponent(p.id);
  const urlId = () => new URLSearchParams(location.search).get('id');
  const itemImage = p => '../'+(p.display || p.image).replace(/^\//,'');
  const cache=new Map();
  function preload(p){
    if(!p) return Promise.resolve();
    if(cache.has(p.id)) return cache.get(p.id);
    const request=new Promise((resolve,reject)=>{
      const img=new Image(); img.onload=()=>resolve(img); img.onerror=reject;
      img.src=itemImage(p); if(img.complete && img.naturalWidth) resolve(img);
    }); cache.set(p.id,request); return request;
  }
  function render(index, changeUrl=false){
    if(index<0 || index>=items.length) return;
    current=index; const p=items[index];
    if(changeUrl) history.pushState({id:p.id},'',href(p));
    document.title=p.title+' | SparkMosaic';
    position.textContent='Puzzle '+(index+1)+' of '+items.length;
    title.textContent=p.title;
    frame.style.removeProperty('--puzzle-aspect');
    image.src=itemImage(p); image.alt=p.title;
    $('answer-heading').textContent=p.answer ? 'Answer: '+p.answer : 'Answer not yet available';
    $('answer-text').textContent=p.explanation || (p.answer ? '' : 'A solution is not available yet.');
    panel.hidden=true; toggle.textContent='Show Answer'; toggle.setAttribute('aria-expanded','false');
    nav.forEach(([id,delta])=>{
      const link=$(id), target=items[index+delta];
      link.href=target ? href(target) : 'index.html';
      link.textContent=delta<0 ? (target?'‹ Previous Puzzle':'‹ All Puzzles') : (target?'Next Puzzle ›':'All Puzzles ›');
    });
    preload(items[index+1]).catch(()=>{});
    preload(items[index-1]).catch(()=>{});
  }
  async function go(index){
    if(busy || index===current || index<0 || index>=items.length) return;
    busy=true;
    try{ await preload(items[index]); render(index,true); }
    catch(e){ location.assign(href(items[index])); }
    finally{busy=false;}
  }
  nav.forEach(([id,delta])=>$(id).addEventListener('click',e=>{
    const target=current+delta;
    if(e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || target<0 || target>=items.length) return;
    e.preventDefault(); go(target);
  }));
  toggle.addEventListener('click',()=>{
    panel.hidden=!panel.hidden;
    toggle.textContent=panel.hidden?'Show Answer':'Hide Answer';
    toggle.setAttribute('aria-expanded',String(!panel.hidden));
  });
  window.addEventListener('popstate',()=>{
    const index=items.findIndex(p=>p.id===urlId());
    if(index>=0) render(index);
  });
  document.addEventListener('keydown',e=>{
    if(!document.fullscreenElement && !$('puzzle-stage').classList.contains('is-faux-fullscreen'))return;
    if(e.target.matches('input,textarea,select,[contenteditable]'))return;
    if(e.key==='ArrowRight'){e.preventDefault();go(current+1);}
    if(e.key==='ArrowLeft'){e.preventDefault();go(current-1);}
  });
  window.SPARK_PUZZLES_PROMISE.then(data=>{
    items=data;
    const requested=urlId(), index=requested ? items.findIndex(p=>p.id===requested) : 0;
    if(index<0 || !items.length){position.textContent='Puzzle not found';title.textContent='Puzzle not found';toggle.hidden=true;image.hidden=true;return;}
    render(index);
  }).catch(error=>{position.textContent='Could not load puzzles';title.textContent='Puzzle unavailable';toggle.hidden=true;console.error(error);});
})();
