/* DrillUp - login/register page and account settings (/app/auth). */
var ME = null;
function inv(f) { var e = f.e.value.trim(); if (!e) return false; document.getElementById('pl').insertAdjacentHTML('beforeend', '<div class="row"><div><b>' + esc(e) + '</b><small>Invited, can view progress</small></div><button class="lnk" data-rm>Remove</button></div>'); f.reset(); return false }
document.addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (b) b.closest('.row').remove() });
function acctPanel() {
  var m = ME || {}, since = m.createdAt ? new Date(m.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '';
  return '<h1 class="ttl" style="font-size:40px">Account Settings</h1><p>View and update your account details, profile and more.</p>' +
    '<div class="two"><form class="card" onsubmit="saveInfo(event);return false"><h2 style="font-size:28px;margin-bottom:24px">Account Info</h2>' +
    '<label class="field">First Name<input id="fn" maxlength="40" value="' + esc(m.firstName || '') + '" placeholder="Enter your first name"></label>' +
    '<label class="field">Last Name<input id="ln" maxlength="40" value="' + esc(m.lastName || '') + '" placeholder="Enter your last name"></label>' +
    '<button class="btn" style="font-size:16px">Save changes</button></form>' +
    '<div class="card" style="border-top:6px solid var(--blu);min-height:260px"><h3 style="font-size:18px">Account Security</h3><p style="color:var(--mute);font-size:14px">Sessions use a secure token that expires after 1 hour.<br>Member since ' + esc(since) + '</p></div></div>' +
    '<form class="card" style="margin-top:26px" onsubmit="savePw(event);return false"><h2 style="font-size:28px;margin-bottom:24px">Login Info</h2>' +
    '<label class="field" style="font-weight:400">Account email<input type="email" value="' + esc(m.email || '') + '" readonly></label>' +
    '<label class="field" style="font-weight:400">Current password<input id="cp" type="password" autocomplete="current-password" required></label>' +
    '<label class="field" style="font-weight:400">New password<input id="np" type="password" autocomplete="new-password" minlength="6" required></label>' +
    '<button class="btn" style="font-size:16px">Update password</button></form>' +
    '<div class="card" style="margin-top:26px;border-top:6px solid #d92d4f"><h2 style="font-size:28px;margin-bottom:12px">Remove Account</h2><p style="margin-top:0">Permanently delete your account, workouts and schedule. This cannot be undone.</p>' +
    '<label class="field" style="font-weight:400">Confirm your password<input id="rp" type="password" autocomplete="current-password"></label>' +
    '<p id="rm" aria-live="polite" style="color:#c8264a;font-weight:500;margin:0 0 14px"></p><button class="btn dng" onclick="rmAcc(this)">Remove account</button></div>';
}
function pn(t) {
  var h1 = function (x, s) { return '<h1 class="ttl" style="font-size:40px">' + x + '</h1><p>' + s + '</p>' }; var P = {
    account: acctPanel(),
    devices: h1('Devices', 'Devices signed in to your account.') + '<div class="card"><div class="row"><div><b>Chrome on Windows</b><small>This device, active now</small></div></div><div class="row"><div><b>iPhone 15</b><small>Last active 2 days ago</small></div><button class="lnk" data-rm>Sign out</button></div><div class="row"><div><b>iPad Air</b><small>Last active 3 weeks ago</small></div><button class="lnk" data-rm>Sign out</button></div></div>',
    'data-privacy': h1('Data-Privacy', 'Choose how DrillUp uses your information.') + '<div class="card">' + [['Share workout progress with my coaches', 1], ['Personalized video recommendations', 1], ['Product news and offers by email', 0]].map(function (x) { return '<label class="tgl"><span>' + x[0] + '</span><input type="checkbox"' + (x[1] ? ' checked' : '') + '></label>' }).join('') + '<p style="margin:18px 0 0"><button class="btn" style="font-size:16px">Download my data</button></p></div>',
    'people-sharing': h1('People-Sharing', 'People who can see your training progress.') + '<div class="card" id="pl"><div class="row"><div><b>Carlos Arroyo</b><small>Coach, can view progress</small></div><button class="lnk" data-rm>Remove</button></div></div><form class="sb" onsubmit="return inv(this)"><input name="e" type="email" required placeholder="Invite by email" aria-label="Email"><button class="btn" style="font-size:16px">Invite</button></form>',
    payments: h1('Payments', 'Saved methods and billing history.') + '<div class="card"><div class="row"><div><b>Visa ending 4242</b><small>Default, expires 08/28</small></div><button class="lnk" data-rm>Remove</button></div></div><div class="card" style="margin-top:22px"><h2 style="font-size:22px">Billing history</h2><div class="row"><span>Virtual Coaching Sessions</span><b>$29.99</b></div><div class="row"><span>Nutrition Guides</span><b>$14.99</b></div></div>'
  }; return P[t] || P.account
}
V.profile = function (r) { var t = r.split('-').slice(1).join('-') || 'account'; var side = [['account', 'Account Settings'], ['devices', 'Devices'], ['data-privacy', 'Data-Privacy'], ['people-sharing', 'People-Sharing'], ['payments', 'Payments']].map(function (l, i) { return '<a href="#profile' + (i ? '-' + l[0] : '') + '"' + (l[0] == t ? ' aria-current="page"' : '') + '>' + l[1] + '</a>' + (i == 0 ? '<hr>' : '') }).join(''); return header(r) + '<div class="layout prof"><aside class="side"><div class="avc"><svg width="64" height="64" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="7" r="4"/><path d="M4 20c0-3.500 3.500-6 8-6s8 2.500 8 6z"/></svg></div><div class="h" style="text-align:center;margin-bottom:12px">' + esc(ME ? ME.email : '') + '</div>' + side + '<hr><button class="lo" onclick="logout()">Log out</button></aside><main>' + pn(t) + '</main></div>' + footer() };
async function loadMe() { try { ME = (await api('/auth/me')).user; go() } catch (e) { toast(e.message) } }
async function saveInfo(e) { e.preventDefault(); try { var d = await api('/auth/me', { method: 'PUT', body: { firstName: document.getElementById('fn').value.trim(), lastName: document.getElementById('ln').value.trim() } }); ME = d.user; toast('Profile saved') } catch (err) { toast(err.message) } }
async function savePw(e) { e.preventDefault(); var f = e.target; try { await api('/auth/me', { method: 'PUT', body: { currentPassword: document.getElementById('cp').value, newPassword: document.getElementById('np').value } }); f.reset(); toast('Password updated') } catch (err) { toast(err.message) } }
async function rmAcc(b) {
  var p = document.getElementById('rp'), m = document.getElementById('rm');
  if (!p.value) { p.focus(); m.textContent = 'Enter your password to confirm.'; return }
  if (!b.dataset.s) { b.dataset.s = 1; b.textContent = 'Click again to permanently remove'; m.textContent = 'This will delete your account and workouts. This cannot be undone.'; return }
  b.disabled = true;
  try { await api('/auth/me', { method: 'DELETE', body: { password: p.value } }); setToken(null); ME = null; W = null; toast('Your account was removed'); location.hash = 'home' }
  catch (err) { m.textContent = err.message; b.disabled = false; delete b.dataset.s; b.textContent = 'Remove account' }
}

/* ---- login / register ---- */
var AM = 'login';
function authFields() {
  var reg = AM == 'register';
  return (reg ? '<label class="field">First name<input id="af1" maxlength="40" autocomplete="given-name"></label><label class="field">Last name<input id="af2" maxlength="40" autocomplete="family-name"></label>' : '') +
    '<label class="field">Email<input id="ae" type="email" required autocomplete="email"></label>' +
    '<label class="field">Password<input id="ap" type="password" required minlength="6" autocomplete="' + (reg ? 'new-password' : 'current-password') + '"></label>' +
    '<p id="aerr" class="fe" aria-live="polite"></p><button class="btn" id="ab" style="font-size:18px">' + (reg ? 'Create account' : 'Log in') + '</button>';
}
function authMode(m) { AM = m; var f = document.getElementById('af'); if (f) f.innerHTML = authFields(); document.querySelectorAll('#atabs [role=tab]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.m == m) }) }
V.auth = function () {
  AM = 'login';
  return header('auth') + '<div class="wrap" style="max-width:520px"><div class="card" style="border-top:6px solid var(--or)"><h1 class="disp" style="font-size:26px;margin-bottom:10px">Welcome to DrillUp</h1>' +
    '<div class="tabs" id="atabs" role="tablist"><button role="tab" data-m="login" aria-selected="true" onclick="authMode(\'login\')">Log in</button><button role="tab" data-m="register" aria-selected="false" onclick="authMode(\'register\')">Create account</button></div>' +
    '<form id="af" onsubmit="submitAuth(event);return false">' + authFields() + '</form></div></div>' + footer();
};
async function submitAuth(e) {
  e.preventDefault();
  var err = document.getElementById('aerr'), b = document.getElementById('ab'), em = document.getElementById('ae').value.trim(), pw = document.getElementById('ap').value;
  err.textContent = ''; b.disabled = true;
  try {
    if (AM == 'register') {
      await api('/auth/register', { method: 'POST', body: { email: em, password: pw, firstName: document.getElementById('af1').value.trim(), lastName: document.getElementById('af2').value.trim() } });
    }
    var d = await api('/auth/login', { method: 'POST', body: { email: em, password: pw } });
    setToken(d.token); ME = null; W = null; location.hash = 'activity';
  } catch (x) { err.textContent = x.message; b.disabled = false }
}
