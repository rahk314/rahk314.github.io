const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};
nav.addEventListener('click',closeMenu);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()});
const dialog=document.querySelector('dialog');
document.querySelectorAll('.zoom').forEach(btn=>btn.addEventListener('click',()=>{
  const img=btn.querySelector('img');dialog.querySelector('img').src=img.src;
  dialog.querySelector('img').alt=img.alt;dialog.querySelector('p').innerText=btn.closest('figure').querySelector('figcaption').innerText;dialog.showModal();
}));
if(dialog){dialog.querySelector('button').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()}};
const viewer=document.querySelector('[data-model]');
if(viewer){
 const load=()=>{const script=document.createElement('script');script.src=document.querySelector('[data-viewer]').dataset.viewer;document.body.appendChild(script)};
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){load();observer.disconnect()}},{rootMargin:'250px'});observer.observe(viewer)
 }else load()
}
