/* DrillUp - API client. Every request to the Express backend goes through api(). */
var API = '/app';
var loggedIn = false;
function token() { try { return localStorage.getItem('du_token') } catch (e) { return null } }
function setToken(t) { try { if (t) localStorage.setItem('du_token', t); else localStorage.removeItem('du_token') } catch (e) { } loggedIn = !!t }
loggedIn = !!token();

async function api(path, opt) {
  opt = opt || {};
  var h = { 'Content-Type': 'application/json' };
  if (token()) h.Authorization = 'Bearer ' + token();
  var r;
  try {
    r = await fetch(API + path, { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined });
  } catch (e) { throw new Error('Cannot reach the server. Check your connection.') }
  var d = null; try { d = await r.json() } catch (e) { }
  if (r.status === 401 && token()) {      /* expired or invalid token */
    setToken(null);
    if (typeof toast === 'function') toast('Your session expired. Please log in again.');
    location.hash = 'auth';
  }
  if (!r.ok) {
    var m = (d && (d.mensaje || d.message)) || 'Request failed';
    if (d && d.error && typeof d.error === 'string' && d.mensaje && d.error !== d.mensaje) m = d.error.replace(/^[A-Za-z]+ validation failed: /, '');
    var e = new Error(m); e.status = r.status; throw e;
  }
  return d;
}
