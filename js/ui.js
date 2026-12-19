/* Tampilan: amplop, buku surat, pergantian halaman */
function buildEnv(step) {
  const e = el('div', 'env pre');
  e.setAttribute('role', 'button'); e.tabIndex = 0;
  e.setAttribute('aria-label', 'Buka amplop');
  e.style.setProperty('--e1', step.warna[0]); e.style.setProperty('--e2', step.warna[1]); e.style.setProperty('--rb', step.pita);
  e.innerHTML =
    '<div class="env-back"></div><div class="mini"></div><div class="front"></div>' +
    '<div class="flapw"><div class="flap"></div></div>' +
    '<div class="ribbon"><div class="rh"></div><div class="rv"></div><div class="bow">' +
    '<i class="t t1"></i><i class="t t2"></i><i class="lp l"></i><i class="lp r"></i><i class="k"></i></div></div>';
  const tag = el('div', 'tag', step.label);
  e.append(tag);
  e.addEventListener('click', openCurrent);
  e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openCurrent(); } });
  return e;
}

async function showEnv(wait) {
  envEl = buildEnv(S[idx]);
  $('#stage').append(envEl);
  await frame();
  envEl.classList.remove('pre');
  await sleep(Math.max(wait, 1000));
  { const [lx, ly] = centerOf(envEl); burst(lx, ly + envEl.offsetHeight / 2, 8, ['💗', '✨', '🌸'], 90); sfx('pop'); }
  busy = false;
  $('#hint').classList.remove('hide');
}

function heartPh(txt) { const d = el('div'); d.append(document.createTextNode('💗')); d.append(el('span', '', txt)); return d; }
function photo(p, fallback) {
  const f = el('figure', 'pol'); f.style.setProperty('--ar', p.ar || 1.33);
  const box = el('div', 'ph');
  if (p.src) { box.style.setProperty('--src', `url("${p.src}")`); const im = new Image(); im.src = p.src; im.alt = ''; box.append(im); } else box.append(heartPh(fallback));
  f.append(box);
  if (p.caption) f.append(el('figcaption', '', p.caption));
  return f;
}

function dragScroll(pg) {
  const ta = () => { pg.style.touchAction = isPortrait() ? 'none' : ''; };
  ta(); matchMedia('(orientation:portrait) and (pointer:coarse)').addEventListener?.('change', ta);
  let down = false, lastY = 0, v = 0, lastT = 0;
  pg.addEventListener('pointerdown', e => { if (!isPortrait()) return; down = true; lastY = toApp(e.clientX, e.clientY)[1]; v = 0; lastT = performance.now(); pg.setPointerCapture(e.pointerId); });
  pg.addEventListener('pointermove', e => {
    if (!down) return;
    const y = toApp(e.clientX, e.clientY)[1], dy = y - lastY, n = performance.now();
    pg.scrollTop -= dy; v = dy / Math.max(1, n - lastT); lastY = y; lastT = n;
  });
  const end = () => {
    if (!down) return; down = false;
    const step = () => { if (Math.abs(v) < .02) return; pg.scrollTop -= v * 16; v *= .94; requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  pg.addEventListener('pointerup', end); pg.addEventListener('pointercancel', end);
}
/* Halaman strip photo booth: gambar strip di kiri (foto diselipkan di bawahnya), pesan di kanan */
function renderStrip(step, book) {
  const l = el('div', 'page l'), r = el('div', 'page r msgpage');
  const box = el('div', 'stripbox'); box.style.aspectRatio = step.strip.ar;
  step.strip.slots.forEach((sl, i) => {
    const d = el('div', 'slot'); d.style.cssText = `left:${sl.x}%;top:${sl.y}%;width:${sl.w}%;height:${sl.h}%`;
    const src = (step.strip.fotos || [])[i];
    if (src) { const im = new Image(); im.src = src; im.alt = ''; d.append(im); }
    box.append(d);
  });
  const ov = new Image(); ov.src = step.strip.src; ov.alt = ''; ov.className = 'strip-overlay'; box.append(ov);
  l.append(box);
  const t = el('div', 'letter msg');
  const st = el('div', 'stamp'); st.append(el('b', '', '🌸'), el('small', '', step.label)); t.append(st);
  step.surat.forEach(x => t.append(el('p', '', fill(x))));
  [...t.children].forEach((c, k) => c.style.setProperty('--i', k));
  r.append(t);
  book.append(l, r, el('div', 'rings'));
}

function renderBook(step) {
  const b = $('#book'); b.innerHTML = ''; b.scrollTop = 0;
  if (step.tipe === 'strip') {
    renderStrip(step, b);
  } else {
    const l = el('div', 'page l'), r = el('div', 'page r');
    const ph = el('div', 'photos'); ph.dataset.n = Math.min(step.foto.length, 2);
    step.foto.forEach((p, i) => ph.append(photo(p, step.foto.length > 1 ? 'Foto ' + (i + 1) : 'Foto di sini')));
    l.append(ph);
    const t = el('div', 'letter');
    const st = el('div', 'stamp'); st.append(el('b', '', '🌸'), el('small', '', step.label)); t.append(st);
    t.append(el('p', 'salam', fill(step.salam)));
    step.surat.forEach(x => t.append(el('p', x.startsWith('✨') ? 'li' : '', fill(x))));
    t.append(el('p', 'end', fill(step.penutup)));
    [...t.children].forEach((c, k) => c.style.setProperty('--i', k));
    [...ph.children].forEach((c, k) => c.style.setProperty('--k', k));
    r.append(t); dragScroll(r);
    b.append(l, r, el('div', 'rings'));
  }
  [['🧸', 'auto', '-16px', '-16px', 'auto'], ['🎀', '-14px', 'auto', '-12px', 'auto'], ['🌷', 'auto', '-12px', 'auto', '-12px'], ['⭐', '-16px', 'auto', 'auto', '30%']].forEach(([em, t, bt, l, r], i) => {
    const s = el('span', 'sticker', em); s.style.cssText = `top:${t};bottom:${bt};left:${l};right:${r};animation-delay:${-i}s`; b.append(s);
  });
  $('#closeBtn').textContent = idx === S.length - 1 ? 'Satu hal lagi 💝' : 'Lipat surat & lanjut 💌';
}

async function openCurrent() {
  if (busy || reading) return;
  busy = true; $('#hint').classList.add('hide');
  ensureAudio();
  let [cx, cy] = centerOf(envEl);
  sfx('pop'); burst(cx, cy, 16, [...POOL.flower, ...POOL.love], 150);
  envEl.classList.add('open'); await sleep(1250);
  [cx, cy] = centerOf(envEl);
  sfx('magic'); ribbons(cx, cy - 40, 30); burst(cx, cy - 40, 10, POOL.cute, 130);
  envEl.classList.add('out'); await sleep(950);
  renderBook(S[idx]);
  $('#overlay').classList.add('show');
  rain(26);
  reading = true; busy = false;
}
