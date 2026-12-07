/* DrillUp - shared layout: icons, header, footer, drawer menu, toast. */
var I = {
  menu: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  glob: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16.500 0 19M12 2.5c-3 3-3 16.500 0 19"/></svg>',
  user: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="9.500" r="3"/><path d="M6 18.500c1.500-3 10.500-3 12 0"/></svg>',
  help: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="9.500"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 16.500v.5"/></svg>',
  srch: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.500"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>',
  chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 9 7 7 7-7"/></svg>',
  plus: '<svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 4v16M4 12h16"/></svg>',
  arr: '<svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
  star: '<svg width="40" height="40" viewBox="0 0 24 24" fill="#fd5a3a" stroke="#fd5a3a" stroke-width="1.500"><path d="m12 3 2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 17l-5.600 3 1.300-6.200L3 9.500l6.300-.7z"/></svg>'
};
function header(route, over) {
  var base = route.split('-')[0];
  var acct = loggedIn ? '<button aria-label="Account" onclick="location.hash=\'profile\'">' + I.user + '</button>' : '<button class="pill" onclick="location.hash=\'auth\'">Sign Up</button>';
  return '<header class="' + (over ? 'over' : '') + '"><div class="top"><button class="menu" aria-label="Menu" aria-controls="dr" onclick="menu(1)">' + I.menu + '</button><a class="logo" href="#home"><img src="/logo/drillup.png" alt="" width="35" height="35">DRILLUP</a><div class="sw"><span>' + I.srch + '</span><input class="search" aria-label="Search" type="search"></div><div class="ic"><button aria-label="Language">' + I.glob + '</button>' + acct + '<button aria-label="Help">' + I.help + '</button></div></div><nav>' +
    NAV.map(function (n) { return '<a href="#' + n[0] + '"' + (n[0] == base ? ' aria-current="page"' : '') + '>' + n[1] + I.chev + '</a>' }).join('') + '</nav>' + drawer() + '</header>';
}
function footer() {
  return '<footer><div class="in"><div class="fc"><div><h4>Discover</h4><p>Drill Library<br>Gym Exercises<br>Training Dashboard<br>Scheduling</p></div><div><h4>Contacts</h4><p>reach@drillup.com<br>+1 (555) 012-3456<br>Athlete Hub, Suite 4</p></div><div><h4>Social</h4><div class="soc"><i style="background:#1877f2"></i><i style="background:linear-gradient(45deg,#f9a03f,#d6249f,#5b51d8)"></i><i style="background:#f00"></i></div></div><div><h4>Location</h4><p>123 Performance Way<br>Athlete District, NY<br>United States</p></div></div><div class="fl">DRILLUP</div><div class="fb"><b>DrillUp</b><span>\u00a9 2026 DrillUp. All rights reserved.</span></div></div></footer>';
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
function hs() { var h = document.querySelector('header'); if (h) h.classList.toggle('scrolled', window.scrollY > 20) }
window.addEventListener('scroll', hs, { passive: true });
function drawer() { var L = [['home', 'Home'], ['about', 'About Us'], ['services', 'Services'], ['activity', 'Activity'], ['library', 'Video Library'], 0, ['contact', 'Contact Us'], ['help', 'Help Center'], ['legal', 'Legal'], 0, ['profile', 'Account Settings']]; return '<div class="scrim" onclick="menu(0)"></div><aside class="drawer" id="dr" aria-label="Menu"><div class="dh2"><span class="logo" style="color:var(--or)"><img src="/logo/drillup.png" alt="" width="30" height="30">DRILLUP</span><button class="x" aria-label="Close menu" onclick="menu(0)">\u2715</button></div>' + L.map(function (l) { return l ? '<a href="#' + l[0] + '" onclick="menu(0)">' + l[1] + '</a>' : '<hr>' }).join('') + (loggedIn ? '<hr><button class="lo" onclick="logout()">Log out</button>' : '') + '</aside>' }
function menu(n) { var h = document.querySelector('header'); if (!h) return; h.classList.toggle('open', !!n); var b = h.querySelector('.menu'); if (b) b.setAttribute('aria-expanded', !!n) }
document.addEventListener('keydown', function (e) { if (e.key == 'Escape') menu(0) });
function toCreate() { location.hash = 'create' } function toAct() { location.hash = 'activity' }
function logout() { setToken(null); ME = null; W = null; if (!location.hash || location.hash == '#home') go(); else location.hash = 'home' }
function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove() }, 3500) }
