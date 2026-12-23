/* RC28: independent Learning Hub public feedback, using TUVYAN's existing Giscus installation. */
(function(){
  'use strict';
  const box=document.querySelector('.el-feedback');
  if(!box)return;
  const button=box.querySelector('[data-feedback-load]');
  const status=box.querySelector('[data-feedback-status]');
  const fallback=box.querySelector('[data-feedback-online]');
  const host=box.querySelector('.giscus');
  if(!button||!status||!host)return;
  if(location.protocol!=='https:'||location.hostname!=='tuvyan.github.io')return;
  fallback.hidden=true;
  button.hidden=false;
  let timeout;
  function failed(){
    clearTimeout(timeout);
    status.textContent='The comment service could not be loaded. You can still open TUVYAN Discussions using the link below.';
    button.hidden=true;
  }
  button.addEventListener('click',function(){
    if(button.disabled)return;
    button.disabled=true;button.textContent='Loading comments…';
    status.textContent='Connecting to the public discussion…';
    const script=document.createElement('script');
    const config={
      repo:'tuvyan/tuvyan.github.io','repo-id':'R_kgDOVQUVmA',
      category:'General','category-id':'DIC_kwDOVQUVmM4DJ0UG',
      mapping:'specific',term:box.dataset.feedbackTerm,strict:'1',
      'reactions-enabled':'1','emit-metadata':'0','input-position':'top',
      theme:'light',lang:'en',loading:'lazy'
    };
    Object.keys(config).forEach(key=>script.setAttribute('data-'+key,config[key]));
    script.src='https://giscus.app/client.js';script.async=true;script.crossOrigin='anonymous';
    script.addEventListener('error',failed);
    script.addEventListener('load',function(){
      clearTimeout(timeout);
      status.textContent='';button.hidden=true;
    });
    timeout=setTimeout(failed,15000);
    box.appendChild(script);
  });
})();
