/* Upwork reviews: a rail that scrolls by touch, wheel and keyboard on its own; the buttons move it a page at a time
   and wrap at either end, and the counter shows the page. Without script, the rail still scrolls. */
function initTestimonialCarousel() {
  var viewport = document.getElementById('tst-viewport');
  var track = document.getElementById('tst-track');
  var prev = document.querySelector('.tst-prev');
  var next = document.querySelector('.tst-next');
  var counter = document.getElementById('tst-counter');
  if (!viewport || !track || !prev || !next) return;

  var cards = track.querySelectorAll('.tst');
  if (!cards.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function step() {
    var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    return cards[0].getBoundingClientRect().width + gap;
  }

  function perView() {
    return Math.max(1, Math.round((viewport.clientWidth + 1) / step()));
  }

  function pageCount() {
    return Math.max(1, Math.ceil(cards.length / perView()));
  }

  function currentPage() {
    var max = viewport.scrollWidth - viewport.clientWidth;
    if (max > 0 && viewport.scrollLeft >= max - 2) return pageCount() - 1;
    var first = Math.round(viewport.scrollLeft / step());
    return Math.min(pageCount() - 1, Math.floor(first / perView()));
  }

  function update() {
    if (counter) counter.textContent = (currentPage() + 1) + ' / ' + pageCount();
  }

  function goTo(page) {
    var pages = pageCount();
    var target = ((page % pages) + pages) % pages;
    var left = Math.min(target * perView() * step(), viewport.scrollWidth - viewport.clientWidth);
    viewport.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
  }

  prev.addEventListener('click', function() { goTo(currentPage() - 1); });
  next.addEventListener('click', function() { goTo(currentPage() + 1); });

  var ticking = false;
  viewport.addEventListener('scroll', function() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function() { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
