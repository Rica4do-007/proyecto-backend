/* DrillUp - 'Creating Routine' page. Saves with POST /app/tasks. */
var DR = [], DI = '';
function exSum(e) { var a = []; if (e.s && e.r) a.push(e.s + ' sets x ' + e.r + ' reps'); else if (e.r) a.push(e.r + ' reps'); else if (e.s) a.push(e.s + ' sets'); if (e.d) a.push(e.d); if (e.t) a.push('rest ' + e.t); return a.join(', ') || 'No structure set' }
function exList() { return DR.length ? DR.map(function (e, i) { return '<div class="exc"><div class="exi"' + (e.i ? ' style="background-image:url(' + e.i + ')"' : '') + '>' + (e.i ? '' : '\ud83c\udfcb\ufe0f') + '</div><div class="exn"><b>' + esc(e.n) + '</b><small>' + esc(exSum(e)) + '</small><button type="button" class="lnk" onclick="rmEx(' + i + ')">Remove</button></div></div>' }).join('') : '<p class="exe">Exercises you add will appear here.</p>' }
function rmEx(i) { DR.splice(i, 1); document.getElementById('exl').innerHTML = exList() }
function pickImg(inp) { var f = inp.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 360 / im.width), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); DI = c.toDataURL('image/jpeg', .7); document.getElementById('ep').innerHTML = '<img src="' + DI + '" alt="Selected image">' }; im.src = r.result }; r.readAsDataURL(f) }
function addEx() { var m = document.getElementById('cm2'), n = document.getElementById('en').value.trim(); if (!n) { m.textContent = 'Add a drill or exercise name.'; document.getElementById('en').focus(); return } var g = function (i) { return document.getElementById(i).value.trim() }; DR.push({ n: n, r: g('er'), s: g('es'), d: g('ed'), t: g('et'), i: DI }); DI = '';['en', 'er', 'es', 'ed', 'et', 'ei'].forEach(function (i) { document.getElementById(i).value = '' }); document.getElementById('ep').textContent = '+ Add image'; m.textContent = ''; document.getElementById('exl').innerHTML = exList() }
async function mkR() {
  var n = document.getElementById('rn').value.trim(), m = document.getElementById('cm2'), b = document.getElementById('mk');
  if (!n) { m.textContent = 'Give your routine a name.'; document.getElementById('rn').focus(); return }
  if (!DR.length) { m.textContent = 'Add at least one exercise.'; return }
  b.disabled = true; m.textContent = '';
  try {
    await api('/tasks', {
      method: 'POST', body: {
        title: n, description: DR.length + ' exercise' + (DR.length > 1 ? 's' : ''), image: DR[0].i || '',
        exercises: DR.map(function (e) { return { name: e.n, reps: e.r ? +e.r : undefined, sets: e.s ? +e.s : undefined, duration: e.d, rest: e.t, image: e.i } })
      }
    });
    location.hash = 'activity';
  } catch (err) { m.textContent = err.message; b.disabled = false }
}
V.create = function () { DR = []; DI = ''; return header('create') + '<div class="wrap"><h1 class="disp ttl" style="font-size:clamp(30px,5vw,48px);margin-bottom:28px">Creating Routine</h1><form class="cr" onsubmit="return false"><h2 class="crh">New</h2><label class="crl">Routine name<input id="rn" maxlength="60" placeholder="For example: Sprint day"></label><div class="crg"><div><label class="crl">Drill / Exercise name<input id="en" maxlength="60"></label><div class="crl">Drill / Exercise structure (optional)</div><div class="crs"><input id="er" type="number" min="0" placeholder="Repetitions" aria-label="Repetitions"><input id="es" type="number" min="0" placeholder="Sets" aria-label="Sets"><b>or</b><input id="ed" placeholder="Duration" aria-label="Duration"></div></div><div><div class="crl">Drill / Exercise image</div><label class="addimg"><input id="ei" type="file" accept="image/*" hidden onchange="pickImg(this)"><span id="ep">+ Add image</span></label><div class="crs" style="margin-top:14px"><input id="et" placeholder="Rest" aria-label="Rest"></div></div></div><p style="text-align:right;margin:14px 0"><button type="button" class="btn b" style="font-size:16px" onclick="addEx()">Add exercise</button></p><div class="crl">Workout exercises</div><div class="exl" id="exl">' + exList() + '</div><p id="cm2" aria-live="polite" style="color:#c8264a;font-weight:500;text-align:center"></p><div class="cra"><button type="button" class="cbtn" onclick="toAct()">Cancel</button><button type="button" class="btn" id="mk" onclick="mkR()">Create</button></div></form></div>' + footer() };
