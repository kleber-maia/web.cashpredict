/* Native disclosures and progressive navigation, no remote runtime. */
document.documentElement.classList.add('js');
const button = document.querySelector('.menu');
const navigation = document.getElementById('navigation');
if (button && navigation) {
  button.hidden = false;
  const close = () => { button.setAttribute('aria-expanded','false'); navigation.classList.remove('is-open'); button.querySelector('span').textContent = '+'; };
  button.addEventListener('click', () => {
    const opened = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded',String(!opened));
    navigation.classList.toggle('is-open',!opened);
    button.querySelector('span').textContent = opened ? '+' : '−';
  });
  document.addEventListener('click', event => {
    if (button.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) close();
  });
  const desktop = window.matchMedia('(min-width: 1051px) and (min-aspect-ratio: 1/1)');
  if (desktop.addEventListener) desktop.addEventListener('change', close);
  navigation.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { close(); button.focus(); } });
}
const reveal = (hash = location.hash) => {
  let id; try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
  const target = id && document.getElementById(id);
  const details = target && target.closest('details');
  if (details) details.open = true;
};
window.addEventListener('hashchange', () => reveal());
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link) reveal(link.getAttribute('href'));
});
reveal();

// Native scroll timelines animate whole frames. Older browsers get a single entrance.
// Content stays visible without JavaScript, IntersectionObserver, or motion.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  let targets = '.tour-section h2, .grid h2, .guide li, .pricing h3, .closing h2, .closing .badge, .forecast';
  if (!window.CSS?.supports('animation-timeline:view()')) {
    targets += ', .screens article, .pair a, .devices .screen-link, .horizon-scale';
  }
  document.querySelectorAll(targets).forEach(element => observer.observe(element));
}

function setupHorizon() {
  const tour = document.querySelector('#tour');
  const playback = document.querySelector('#playback');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia(tour.querySelector('source').media);
  let requested = !reduced.matches && !navigator.connection?.saveData;
  let visible = true;

  function syncPlayback() {
    if (visible && requested && !document.hidden) {
      tour.play().catch(error => {
        if (error.name !== 'AbortError') requested = false;
      });
    } else {
      tour.pause();
    }
  }

  function showState() {
    playback.setAttribute('aria-label', tour.paused ? 'Play demo' : 'Pause demo');
    playback.classList.toggle('playing', !tour.paused);
  }

  tour.addEventListener('play', showState);
  tour.addEventListener('pause', showState);
  tour.addEventListener('playing', () => { tour.classList.add('ready'); });
  tour.addEventListener('error', () => {
    tour.classList.remove('ready');
    playback.hidden = true;
  });
  playback.hidden = false;
  playback.addEventListener('click', () => {
    requested = tour.paused;
    syncPlayback();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      requested = false;
      syncPlayback();
    }
  });
  portrait.addEventListener('change', () => {
    const time = tour.currentTime;
    tour.classList.remove('ready');
    playback.hidden = false;
    tour.load();
    if (time) tour.currentTime = time;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  if (window.IntersectionObserver) new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.01;
    syncPlayback();
  }, {threshold: 0.01}).observe(tour);
  else syncPlayback();

  const dates = document.querySelector('#dates');
  const point = document.querySelector('#point');
  const path = document.querySelector('.trajectory');
  const balance = document.querySelector('.forecast output');
  const buttons = Array.from(dates.children);
  // Distances along the stepped path, including its two vertical legs.
  const offsets = [0];
  for (let i = 1; i < buttons.length; i++) {
    const prev = buttons[i - 1].dataset, next = buttons[i].dataset;
    offsets.push(offsets[i - 1] + Math.abs(next.x - prev.x) + Math.abs(next.y - prev.y));
  }
  const amounts = buttons.map(button => Number(button.dataset.cash.replace(/\D/g, '')));
  let position = offsets[buttons.findIndex(button => button.matches('[aria-pressed=true]'))];
  let frame;
  const currency = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});
  // Keep a single announcement for assistive technology during the count.
  const display = document.createElement('span');
  display.setAttribute('aria-hidden', 'true');
  const spoken = document.createElement('span');
  spoken.className = 'spoken-balance';
  display.textContent = spoken.textContent = balance.textContent;
  balance.replaceChildren(display, spoken);
  function render(distance) {
    position = distance;
    // Count only on the vertical leg of each step, also when reversing mid-flight.
    const i = Math.max(1, offsets.findIndex(stop => stop >= distance));
    const height = Math.abs(buttons[i].dataset.y - buttons[i - 1].dataset.y);
    const fraction = height ? Math.max(0, 1 - (offsets[i] - distance) / height) : 1;
    const value = amounts[i - 1] + (amounts[i] - amounts[i - 1]) * fraction;
    const pt = path.getPointAtLength(distance);
    point.setAttribute('cx', pt.x);
    point.setAttribute('cy', pt.y);
    display.textContent = currency.format(value);
  }
  function select(button, animate) {
    cancelAnimationFrame(frame);
    const end = offsets[buttons.indexOf(button)];
    const start = position;
    document.querySelector('#day').textContent = button.dataset.day;
    spoken.textContent = button.dataset.cash;
    for (const option of buttons) option.setAttribute('aria-pressed', option === button);
    if (!animate || start === end) return render(end);
    const begin = performance.now();
    const duration = Math.abs(start - end) > 400 ? 650 : 460;
    function step(now) {
      const t = Math.min(1, Math.max(0, (now - begin) / duration));
      const progress = t * t * (3 - 2 * t);
      render(t === 1 ? end : start + (end - start) * progress);
      if (t < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }
  dates.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => select(button, !reduced.matches));
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) select(dates.querySelector('[aria-pressed=true]'), false);
  });
  document.querySelector('.hint').hidden = false;

  const viewer = document.querySelector('#viewer');
  const zoom = document.querySelector('#zoom');
  const enlarged = zoom.querySelector('img');
  function setZoom(active) {
    enlarged.classList.toggle('zoomed', active);
    zoom.setAttribute('aria-label', active ? 'Zoom out' : 'Zoom in');
    viewer.scrollTo(0, 0);
  }
  if (viewer.showModal) {
    for (const link of document.querySelectorAll('.screen-link')) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        document.querySelector('#screen-name').textContent = link.dataset.title;
        enlarged.alt = link.querySelector('.app-screen').alt;
        enlarged.src = link.href;
        viewer.showModal();
        setZoom(false);
      });
    }
    zoom.addEventListener('click', () => setZoom(!enlarged.classList.contains('zoomed')));
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }
}
document.addEventListener('DOMContentLoaded', setupHorizon);
