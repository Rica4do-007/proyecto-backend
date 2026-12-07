/* DrillUp - video library, loaded from GET /app/videos. */
var VD=[],VT='Custom feed';
function vc(v){var c=SC[v[0]];return '<article class="vid" tabindex="0" role="button" aria-label="Play '+v[2]+'" data-u="'+(v[5]||'')+'" data-t="'+v[2].replace(/"/g,'&quot;')+'"><div class="th" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')"><span class="play">\u25b6</span><span class="dur">'+v[3]+'</span></div><div class="vm"><b>'+v[2]+'</b><small>'+v[4]+', '+v[1]+'</small></div></article>'}
function vids(t){return SP.map(function(s){var l=VD.filter(function(v){return v[0]==s&&(t=='Custom feed'||v[1]==t)});return l.length?'<h2 class="sp">'+s+'<small>'+l.length+' videos</small></h2><div class="grid3">'+l.map(vc).join('')+'</div>':''}).join('')||'<p class="empty">No videos yet</p>'}
async function loadV(){
  try{var d=await api('/videos');VD=d.map(function(v){return[v.sport,v.category,v.title,v.duration,v.coach,v.url||'']})}
  catch(e){toast(e.message)}
  var g=document.getElementById('vg');if(g)g.innerHTML=vids(VT);
}

// Reproductor: al hacer clic en una tarjeta se abre el video de YouTube en un modal
function ytId(u){var m=String(u||'').match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);return m?m[1]:''}
function closeP(){var m=document.getElementById('pm');if(m)m.remove();document.body.style.overflow=''}
function openP(u,t){
  var id=ytId(u);closeP();
  var body=id
    ?'<div class="pf"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+t+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><a class="pl" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Video not playing? Watch on YouTube \u2197</a>'
    :'<p class="empty">No video available for this drill yet.</p>';
  var d=document.createElement('div');d.id='pm';d.className='pm';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML='<div class="pb"><button class="px" aria-label="Close">\u2715</button><h3>'+t+'</h3>'+body+'</div>';
  d.addEventListener('click',function(e){if(e.target===d||e.target.classList.contains('px'))closeP()});
  document.body.appendChild(d);document.body.style.overflow='hidden';
}
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.vid[data-u]');if(c)openP(c.dataset.u,c.dataset.t)});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape')closeP();
  else if(e.key==='Enter'&&e.target.classList&&e.target.classList.contains('vid'))openP(e.target.dataset.u,e.target.dataset.t);
});
