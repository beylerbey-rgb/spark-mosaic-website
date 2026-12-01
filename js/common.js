const nav=document.querySelector('.main-nav');
const toggle=document.querySelector('.menu-toggle');
toggle?.addEventListener('click',()=>{
  const opened=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(opened));
});
// Homepage has no active menu item. Subpages highlight Free Puzzles.
if(document.querySelector('.puzzle-detail, .gallery-intro')){
  document.querySelector('[data-nav="puzzles"]')?.classList.add('active');
}
