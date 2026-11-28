/* Homepage: the workbook index swaps the dashboard beside it, and the chapter buttons seek the walkthrough video.
   Without script, the index rows are plain links and the first build's dashboard shows. */
(function initWorkIndex() {
  var list = document.querySelector('[data-work-index]');
  var shot = document.querySelector('[data-preview-shot]');
  if (!list || !shot) return;
  var img = shot.querySelector('img');
  var question = document.querySelector('[data-preview-q]');
  var cue = document.querySelector('[data-preview-cue]');
  var links = Array.prototype.slice.call(list.querySelectorAll('a[data-img]'));
  if (!img || !links.length) return;
  var current = links.filter(function(a) { return a.classList.contains('is-active'); })[0] || links[0];

  function show(link) {
    if (!link || link === current) return;
    current.classList.remove('is-active');
    link.classList.add('is-active');
    current = link;
    img.src = link.getAttribute('data-img');
    img.alt = link.getAttribute('data-alt') || '';
    shot.href = link.getAttribute('href');
    if (question) question.textContent = link.getAttribute('data-q') || '';
    if (cue) {
      cue.textContent = link.getAttribute('data-cue') || 'View dashboard';
      cue.href = link.getAttribute('href');
    }
  }

  links.forEach(function(link) {
    link.addEventListener('mouseenter', function() { show(link); });
    link.addEventListener('focus', function() { show(link); });
  });

  // Load the other dashboards once the page is idle, so the swap is instant.
  function warm() {
    links.forEach(function(a) {
      var pre = new Image();
      pre.decoding = 'async';
      pre.src = a.getAttribute('data-img');
    });
  }
  if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 2500 });
  else window.setTimeout(warm, 1200);
})();

(function initChapters() {
  var video = document.getElementById('case-video');
  var list = document.querySelector('[data-chapters]');
  if (!video || !list) return;
  var buttons = Array.prototype.slice.call(list.querySelectorAll('button[data-t]'));
  var starts = buttons.map(function(b) { return parseFloat(b.getAttribute('data-t')) || 0; });

  function mark() {
    var t = video.currentTime || 0;
    var at = -1;
    if (t > 0 || !video.paused) {
      starts.forEach(function(start, i) { if (t + 0.05 >= start) at = i; });
    }
    buttons.forEach(function(b, i) {
      if (i === at) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  function jump(t) {
    if (video.readyState >= 1) {
      video.currentTime = t;
    } else {
      video.addEventListener('loadedmetadata', function() { video.currentTime = t; }, { once: true });
    }
    var playing = video.play();
    if (playing && typeof playing.catch === 'function') playing.catch(function() {});
    mark();
  }

  buttons.forEach(function(b, i) { b.addEventListener('click', function() { jump(starts[i]); }); });
  video.addEventListener('timeupdate', mark);
  video.addEventListener('seeked', mark);
})();
