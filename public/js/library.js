/* DrillUp - video library, loaded from GET /app/videos. */
var VD = [], VT = 'Custom feed';
function vc(v) { var c = SC[v[0]]; return '<article class="vid"><div class="th" style="background:linear-gradient(135deg,' + c[0] + ',' + c[1] + ')"><span class="play">\u25b6</span><span class="dur">' + v[3] + '</span></div><div class="vm"><b>' + v[2] + '</b><small>' + v[4] + ', ' + v[1] + '</small></div></article>' }
function vids(t) { return SP.map(function (s) { var l = VD.filter(function (v) { return v[0] == s && (t == 'Custom feed' || v[1] == t) }); return l.length ? '<h2 class="sp">' + s + '<small>' + l.length + ' videos</small></h2><div class="grid3">' + l.map(vc).join('') + '</div>' : '' }).join('') || '<p class="empty">No videos yet</p>' }
async function loadV() {
  try { var d = await api('/videos'); VD = d.map(function (v) { return [v.sport, v.category, v.title, v.duration, v.coach] }) }
  catch (e) { toast(e.message) }
  var g = document.getElementById('vg'); if (g) g.innerHTML = vids(VT);
}
