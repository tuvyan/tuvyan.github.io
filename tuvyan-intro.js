/* RC26 — progressive enhancement; no autoplay until requested */
(function(){
  'use strict';
  document.querySelectorAll('.tv-tour').forEach(function(tour){
    const slides=Array.from(tour.querySelectorAll('.tv-slide'));
    const controls=tour.querySelector('.tv-controls');
    if(!slides.length||!controls)return;
    const prev=controls.querySelector('[data-prev]'),next=controls.querySelector('[data-next]'),play=controls.querySelector('[data-play]'),status=controls.querySelector('[data-status]'),bar=controls.querySelector('progress');
    let index=0,timer=null;
    function show(n){
      index=Math.max(0,Math.min(slides.length-1,n));
      slides.forEach((slide,i)=>{slide.hidden=i!==index;});
      prev.disabled=index===0;next.disabled=index===slides.length-1;
      status.textContent='Slide '+(index+1)+' of '+slides.length;
      bar.max=slides.length;bar.value=index+1;
    }
    function stop(){if(timer!==null){clearInterval(timer);timer=null;}play.textContent='Play tour';play.setAttribute('aria-pressed','false');}
    function start(){
      if(index===slides.length-1)show(0);
      play.textContent='Pause tour';play.setAttribute('aria-pressed','true');
      timer=setInterval(function(){if(!tour.open||document.hidden){stop();return;}if(index===slides.length-1){stop();return;}show(index+1);if(index===slides.length-1)stop();},12000);
    }
    prev.addEventListener('click',()=>{stop();show(index-1);});
    next.addEventListener('click',()=>{stop();show(index+1);});
    play.addEventListener('click',()=>{if(timer!==null)stop();else start();});
    tour.addEventListener('toggle',()=>{if(!tour.open)stop();});
    tour.addEventListener('focusin',event=>{if(event.target.closest('.tv-slide'))stop();});
    tour.addEventListener('pointerenter',event=>{if(event.target.closest('.tv-slide'))stop();},true);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    show(0); controls.hidden=false;
  });
})();
