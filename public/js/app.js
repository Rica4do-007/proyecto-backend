/* DrillUp - router. Pages are hash routes (#home, #activity...). */
var PROTECTED = { activity: 1, create: 1, profile: 1 };
var AFTER = {
  activity: function () { loadW() },
  library: function () { VT = 'Custom feed'; loadV() },
  profile: function () { if (!ME) loadMe() }
};
function go() {
  var r = (location.hash || '#home').slice(1), base = r.split('-')[0];
  if (PROTECTED[base] && !loggedIn) { location.hash = 'auth'; return }
  if (base == 'auth' && loggedIn) { location.hash = 'activity'; return }
  document.getElementById('app').innerHTML = (V[base] || V.home)(r);
  window.scrollTo(0, 0); hs();
  if (AFTER[base]) AFTER[base](r);
}
window.addEventListener('hashchange', go);
document.addEventListener('click', function (e) {
  var b = e.target.closest('[role=tab]'); if (!b) return;
  b.parentNode.querySelectorAll('[role=tab]').forEach(function (x) { x.setAttribute('aria-selected', x == b) });
  var g = document.getElementById('vg'); if (g && !b.dataset.m) { VT = b.textContent; g.innerHTML = vids(VT) }
});
go();
