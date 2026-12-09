'use strict';
const progress = document.querySelector('#progress');
function updateProgress(){
 const max = document.documentElement.scrollHeight - window.innerHeight;
 if(progress) progress.style.width = (max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)+'%';
}
window.addEventListener('scroll',updateProgress,{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();
const links = [...document.querySelectorAll('.toc a')];
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(entry.isIntersecting){
       links.forEach(link=>{
         if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');
         else link.removeAttribute('aria-current');
       });
     }
   }
 },{rootMargin:'-20% 0px -55% 0px'});
 document.querySelectorAll('.chapter').forEach(section=>observer.observe(section));
}
