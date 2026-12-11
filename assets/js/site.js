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

// Reveal only copy and small cards, never device artwork or its ancestors.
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
  document.querySelectorAll('.guide h2, .pricing h2, .trust h2').forEach(element => observer.observe(element));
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
  dates.hidden = false;
  for (const button of dates.children) {
    button.addEventListener('click', () => {
      const {day, cash, x, y} = button.dataset;
      document.querySelector('#day').textContent = day;
      document.querySelector('output').textContent = cash;
      point.setAttribute('cx', x);
      point.setAttribute('cy', y);
      for (const option of dates.children) option.setAttribute('aria-pressed', option === button);
    });
  }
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
