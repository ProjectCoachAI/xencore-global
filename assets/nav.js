/* Xencore Global: mobile menu. Labelled button, focus moves into the menu, Escape closes it and returns focus. */
(function () {
  var t = document.getElementById('xc-nav-toggle'), l = document.getElementById('xc-nav-links');
  if (!t || !l) return;
  function set(open) {
    l.classList.toggle('is-open', open);
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
    t.textContent = open ? 'Close' : 'Menu';
  }
  t.addEventListener('click', function () {
    var open = !l.classList.contains('is-open');
    set(open);
    if (open) { var f = l.querySelector('a'); if (f) f.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && l.classList.contains('is-open')) { set(false); t.focus(); }
  });
  l.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) {
    if (l.classList.contains('is-open') && !l.contains(e.target) && !t.contains(e.target)) set(false);
  });
  l.addEventListener('focusout', function (e) {
    if (l.classList.contains('is-open') && e.relatedTarget && !l.contains(e.relatedTarget) && e.relatedTarget !== t) set(false);
  });
  var mq = window.matchMedia('(min-width: 961px)');
  var reset = function () { set(false); };
  if (mq.addEventListener) mq.addEventListener('change', reset); else if (mq.addListener) mq.addListener(reset);
})();
