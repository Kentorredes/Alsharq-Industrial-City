(() => {
  const art = document.querySelector('.hero .plan-art');
  if (!art) return;
  const slides = [
    ['factory', 'Industry', 'الصناعة'],
    ['warehouse', 'Warehousing', 'المستودعات'],
    ['transport', 'Transport & logistics', 'النقل والخدمات اللوجستية'],
    ['housing', 'Workforce housing', 'سكن العمال'],
    ['government', 'Government services', 'الخدمات الحكومية'],
    ['commercial', 'Commercial opportunities', 'الفرص التجارية']
  ];
  const original = art.querySelector('img');
  const frame = document.createElement('div');
  frame.className = 'hero-slides';
  frame.setAttribute('role', 'region');
  frame.setAttribute('aria-roledescription', 'carousel');
  const images = slides.map(([file, en], i) => {
    const img = document.createElement('img');
    img.src = `assets/${file}.webp?v=city-gallery-20261202`;
    img.alt = en;
    img.className = i === 0 ? 'active' : '';
    img.setAttribute('aria-hidden', String(i !== 0));
    img.decoding = 'async';
    frame.append(img);
    return img;
  });
  original.replaceWith(frame);
  const caption = art.querySelector('.plan-caption');
  caption.replaceChildren();
  const label = document.createElement('span');
  const controls = document.createElement('span');
  controls.className = 'hero-slider-controls';
  const previous = document.createElement('button');
  const next = document.createElement('button');
  const count = document.createElement('span');
  previous.textContent = '‹';
  next.textContent = '›';
  controls.append(previous, count, next);
  caption.append(label, controls);
  let current = 0, outgoing = -1, timer, ready = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const arabic = () => document.documentElement.lang === 'ar';
  function update() {
    const ar = arabic();
    images.forEach((img, i) => {
      img.classList.toggle('active', i === current);
      img.classList.toggle('previous', i === outgoing);
      img.setAttribute('aria-hidden', String(i !== current));
      img.alt = slides[i][ar ? 2 : 1];
    });
    frame.setAttribute('aria-label', ar ? 'اكتشف مدينة الشرق' : 'Discover Al Sharq');
    label.textContent = slides[current][ar ? 2 : 1];
    count.textContent = `${String(current + 1).padStart(2, '0')} / 06`;
    previous.setAttribute('aria-label', ar ? 'الصورة السابقة' : 'Previous image');
    next.setAttribute('aria-label', ar ? 'الصورة التالية' : 'Next image');
  }
  function schedule() {
    clearInterval(timer);
    if (ready && !reducedMotion.matches && !document.hidden)
      timer = setInterval(() => move(1), 5000);
  }
  function move(step) {
    if (!ready) return;
    outgoing = current;
    current = (current + step + slides.length) % slides.length;
    update();
  }
  previous.onclick = () => { move(-1); schedule(); };
  next.onclick = () => { move(1); schedule(); };
  let touchX, touchY;
  frame.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; touchY = e.changedTouches[0].clientY; }, {passive:true});
  frame.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientX - touchX;
    const vertical = e.changedTouches[0].clientY - touchY;
    if (Math.abs(delta) > 45 && Math.abs(delta) > Math.abs(vertical)) { move(delta < 0 ? 1 : -1); schedule(); }
  }, {passive:true});
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  // Listen only to deliberate language changes. Watching the lang attribute
  // loops with language.js, which rewrites it after slider text mutations.
  window.addEventListener('site-language-change', update);
  update();
  // Decode every photo before starting so a transition never reveals an
  // image that the browser has not finished preparing.
  Promise.all(images.map(img => img.decode().catch(() => {}))).then(() => {
    ready = true;
    schedule();
  });
})();
