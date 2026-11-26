(() => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce && 'IntersectionObserver' in window){
    document.documentElement.classList.add('js-motion');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
    document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el);});
  }
  const tour=document.querySelector('#tour');
  if(!tour)return;
  // Independent Canva slot: never replaces the original tour or project film.
  const canvaSection=document.createElement('section');
  canvaSection.className='presentation-wrap canva-presentation';
  canvaSection.setAttribute('aria-labelledby','canva-heading');
  canvaSection.innerHTML='<p class="eyebrow">A SEPARATE PERSPECTIVE</p><h2 id="canva-heading">The Canva presentation.</h2><p class="muted">A dedicated presentation, separate from the project film above.</p><div class="canva-frame"><video controls playsinline preload="metadata" hidden aria-label="Canva presentation"></video><div class="canva-placeholder"><span class="eyebrow">AL SHARQ INDUSTRIAL CITY</span><h3>Another view.<br><em>Coming soon.</em></h3><p>The Canva presentation will appear here when available.</p></div></div><p class="video-note" role="status" hidden></p>';
  document.querySelector('.presentation-wrap').after(canvaSection);
  canvaSection.querySelector('.eyebrow').textContent='DISCOVER AL SHARQ';
  canvaSection.querySelector('#canva-heading').textContent='A closer look at the city.';
  canvaSection.querySelector('.muted').textContent='Explore another perspective on Al Sharq Industrial City.';
  canvaSection.querySelector('.canva-placeholder p').textContent='A new presentation is coming soon.';
  canvaSection.querySelector('video').setAttribute('aria-label','Al Sharq city presentation');
  const canvaVideo=canvaSection.querySelector('video');
  const canvaUrl=window.AL_SHARQ?.canvaVideoUrl;
  // Keep the second video slot configured, but don't advertise unfinished content.
  if(!canvaUrl){canvaSection.hidden=true;canvaSection.style.display='none';}
  if(canvaUrl){
    canvaVideo.src=canvaUrl;canvaVideo.hidden=false;
    canvaSection.querySelector('.canva-placeholder').hidden=true;
    canvaVideo.addEventListener('error',()=>{
      canvaVideo.hidden=true;canvaSection.querySelector('.canva-placeholder').hidden=false;
      const note=canvaSection.querySelector('[role="status"]');note.hidden=false;note.textContent='The presentation could not load. Please try again later.';
    });
  }
  const video=document.querySelector('#project-video');
  const url=window.AL_SHARQ?.videoUrl;
  if(url){video.src=url;video.hidden=false;tour.hidden=true;document.querySelector('.chapter-grid').hidden=true;document.querySelector('.video-note').hidden=true;document.querySelector('#presentation-type').textContent='THE PROJECT FILM';video.addEventListener('error',()=>{video.hidden=true;tour.hidden=false;document.querySelector('.chapter-grid').hidden=false;const note=document.querySelector('.video-note');note.hidden=false;note.textContent='The project film could not load. You can watch the animated overview below.';document.querySelector('#presentation-type').textContent='ANIMATED MASTERPLAN OVERVIEW';});}
  const scenes=[['01 / THE BIGGER PICTURE','Room to<br><em>look ahead.</em>','A new perspective on the land.'],['02 / FIND YOUR PERSPECTIVE','Every plot.<br><em>A possibility.</em>','Explore the land. Discover the possibilities.'],['03 / YOUR NEXT CHAPTER','Your next move.<br><em>Starts here.</em>','Open the masterplan and find your place.']];
  const start=document.querySelector('#tour-start'),pause=document.querySelector('#tour-pause'),controls=document.querySelector('.tour-controls'),chapters=[...document.querySelectorAll('[data-chapter]')];
  let elapsed=0,running=false,last=0,frame=0,scene=-1;
  function render(){const next=Math.min(2,Math.floor(elapsed/8));if(next!==scene){scene=next;tour.dataset.scene=scene;document.querySelector('#scene-label').textContent=scenes[scene][0];document.querySelector('#scene-title').innerHTML=scenes[scene][1];document.querySelector('#scene-description').textContent=scenes[scene][2];chapters.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===scene)));}document.querySelector('#tour-time').textContent=`00:${String(Math.floor(elapsed)).padStart(2,'0')} / 00:24`;document.querySelector('#tour-progress').style.width=(elapsed/24*100)+'%';}
  function tick(time){if(!running)return;if(last)elapsed=Math.min(24,elapsed+(time-last)/1000);last=time;render();if(elapsed>=24){running=false;pause.textContent='Replay';pause.setAttribute('aria-label','Replay presentation');return;}frame=requestAnimationFrame(tick);}
  function play(at){if(typeof at==='number')elapsed=at;else if(elapsed>=24)elapsed=0;cancelAnimationFrame(frame);running=true;last=0;start.hidden=true;controls.hidden=false;pause.textContent='Pause';pause.setAttribute('aria-label','Pause presentation');render();frame=requestAnimationFrame(tick);}
  function stop(){running=false;cancelAnimationFrame(frame);pause.textContent='Resume';pause.setAttribute('aria-label','Resume presentation');}
  start.addEventListener('click',()=>play());pause.addEventListener('click',()=>running?stop():play());document.querySelector('#tour-restart').addEventListener('click',()=>play(0));chapters.forEach(el=>el.addEventListener('click',()=>play(Number(el.dataset.chapter)*8)));document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop();});
})();
