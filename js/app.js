async function closeBook() {
  if (busy || !reading) return;
  busy = true; reading = false;
  sfx('pop');
  $('#overlay').classList.remove('show'); await sleep(750);
  envEl.classList.remove('out'); await sleep(900);
  envEl.classList.remove('open'); await sleep(1100);
  await carryAway(S[idx].vehicle);
  idx = (idx + 1) % S.length;
  if (idx === 0) { await finale(); return; }
  await showEnv(850);
}
async function finale() {
  const f = $('#finale'); f.classList.add('show'); sfx('magic');
  const fire = () => {
    if (!f.classList.contains('show')) return;
    const x = rnd(.12, .88) * AW(), y = rnd(.12, .62) * AH();
    burst(x, y, 14, pick([POOL.love, POOL.flower, POOL.cute]), 150);
    if (Math.random() < .5) ribbons(x, y, 16);
    finale.t = setTimeout(fire, rnd(500, 950));
  };
  fire();
}
$('#againBtn').addEventListener('click', async () => {
  $('#finale').classList.remove('show'); clearTimeout(finale.t);
  await sleep(700); await showEnv(850);
});
$('#closeBtn').addEventListener('click', closeBook);

/* muat foto lebih dulu supaya tidak muncul tiba-tiba */
S.forEach(s => {
  const urls = [...(s.foto || []).map(p => p.src), s.strip && s.strip.src, ...((s.strip && s.strip.fotos) || [])];
  urls.filter(Boolean).forEach(u => { new Image().src = u; });
});
const tipUpd = () => { $('#tip').style.display = isPortrait() ? 'block' : 'none'; };
tipUpd(); matchMedia('(orientation:portrait) and (pointer:coarse)').addEventListener?.('change', tipUpd);
$('#intro').addEventListener('click', async () => {
  ensureAudio(); sfx('magic');
  burst(AW() / 2, AH() / 2, 22, POOL.mix, 220); ribbons(AW() / 2, AH() / 2, 28);
  $('#intro').classList.add('gone');
  await sleep(900); showEnv(200);
});
/* jejak kilau saat jari/mouse digeser */
let lastTrail = 0;
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' && !e.buttons && e.pressure === 0) return;
  const n = performance.now(); if (n - lastTrail < 70) return; lastTrail = n;
  burst(...toApp(e.clientX, e.clientY), 1, ['✨', '💗', '🌸', '⭐'], 28);
}, { passive: true });
/* foto bergoyang kalau diketuk */
$('#book').addEventListener('pointerdown', e => {
  const f = e.target.closest('.pol'); if (!f || RM) return;
  f.animate([{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '6deg' }, { rotate: '-3deg' }, { rotate: '0deg' }], { duration: 550 });
  burst(...toApp(e.clientX, e.clientY), 8, POOL.love, 90);
});
