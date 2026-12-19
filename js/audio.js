/* Musik latar (mp3) dan efek suara kecil */
let ac = null, master = null, muted = false, song = null;
function ensureAudio() {
  const A = window.AudioContext || window.webkitAudioContext;
  if (A && !ac) { ac = new A(); master = ac.createGain(); master.connect(ac.destination); }
  if (ac && ac.state === 'suspended') ac.resume();
  if (!song) {
    song = new Audio(CONFIG.lagu); song.loop = true; song.volume = 0; song.muted = muted;
    song.play().then(() => {
      toast('🎵 Musik menyala (tombol kanan atas untuk mematikan)');
      let v = 0; const t = setInterval(() => { v = Math.min(.9, v + .05); song.volume = v; if (v >= .9) clearInterval(t); }, 120);
    }).catch(() => { song = null; });
  } else if (song.paused && !document.hidden) song.play().catch(() => {});
}
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 2600); }
$('#mute').addEventListener('click', e => {
  e.stopPropagation(); if (!song) { ensureAudio(); return; }
  muted = !muted; song.muted = muted; if (master) master.gain.value = muted ? 0 : 1;
  $('#mute').textContent = muted ? '🔇' : '🎵'; $('#mute').classList.toggle('off', muted);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (song && !song.paused) { song._was = true; song.pause(); } ac && ac.suspend(); }
  else { ac && ac.resume(); if (song && song._was) { song._was = false; song.play().catch(() => {}); } }
});
function sfx(kind) {
  if (!ac || muted) return;
  const t = ac.currentTime;
  const seq = kind === 'magic' ? [[659, 0], [784, .07], [988, .14], [1319, .22]] : [[523, 0], [784, .07]];
  seq.forEach(([f, d]) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.12, t + d + .01); g.gain.exponentialRampToValueAtTime(.001, t + d + .35);
    o.connect(g); g.connect(master); o.start(t + d); o.stop(t + d + .4);
  });
}
/* not musik melayang dari tombol musik */
setInterval(() => {
  if (RM || !song || song.paused || muted) return;
  const r = appRect($('#mute')), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const n = el('span', '', pick(['♪', '♫', '♬'])); n.style.cssText = `position:absolute;left:${x}px;top:${y}px;font-size:${rnd(18, 28)}px;color:#ff5c8a;text-shadow:0 0 6px #fff;font-weight:700`;
  $('#fx').append(n);
  n.animate([{ transform: 'translate(-50%,0) rotate(0)', opacity: 1 }, { transform: `translate(${-rnd(40, 120)}px,${rnd(40, 90)}px) rotate(${rnd(-30, 30)}deg)`, opacity: 0 }], { duration: 2200, easing: 'ease-out' }).onfinish = () => n.remove();
}, 1300);
