/* Efek visual: bunga, hati, pita, hujan kelopak, latar awan & bintang */
const POOL = {
  flower: ['🌸', '🌷', '🌼', '🌺', '💮'],
  love: ['💗', '💖', '💕', '🩷', '💘'],
  cute: ['✨', '🎀', '⭐', '🦋', '🍓'],
};
POOL.mix = [...POOL.flower, ...POOL.love, ...POOL.cute];
const RIB = ['#ff5c8a', '#ffd166', '#7bdff2', '#b79ced', '#ff9ec4', '#95e1a3', '#fff'];
function burst(x, y, n, pool, spread) {
  if (RM) return;
  const fx = $('#fx');
  for (let i = 0; i < n; i++) {
    const s = el('span', '', pick(pool || POOL.mix));
    s.style.cssText = `position:absolute;left:${x}px;top:${y}px;font-size:${rnd(14, 30)}px;will-change:transform`;
    fx.append(s);
    const a = rnd(0, Math.PI * 2), d = rnd(.35, 1) * (spread || 110);
    const dx = Math.cos(a) * d, dy = Math.sin(a) * d - 25, r = rnd(-160, 160);
    s.animate([
      { transform: 'translate(-50%,-50%) scale(.2) rotate(0)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.1) rotate(${r / 2}deg)`, opacity: 1, offset: .55 },
      { transform: `translate(calc(-50% + ${dx * 1.1}px),calc(-50% + ${dy + 50}px)) scale(.8) rotate(${r}deg)`, opacity: 0 }
    ], { duration: rnd(900, 1500), easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
  }
}
function ribbons(x, y, n) {
  if (RM) return;
  const fx = $('#fx');
  for (let i = 0; i < n; i++) {
    const c = el('div'); const w = rnd(6, 9), h = rnd(16, 26);
    c.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${pick(RIB)};border-radius:${Math.random() < .4 ? '50%' : '2px'};will-change:transform`;
    fx.append(c);
    const dx = rnd(-170, 170), up = rnd(110, 260), fall = rnd(120, 260);
    c.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * .6}px,${-up}px) rotate(${rnd(90, 360)}deg)`, opacity: 1, offset: .4, easing: 'ease-out' },
      { transform: `translate(${dx * 1.2}px,${fall}px) rotate(${rnd(360, 900)}deg)`, opacity: 0 }
    ], { duration: rnd(1700, 2700), easing: 'cubic-bezier(.3,.6,.5,1)' }).onfinish = () => c.remove();
  }
}
function rain(n) {
  if (RM) return;
  const fx = $('#fx');
  for (let i = 0; i < n; i++) {
    const s = el('span', '', pick([...POOL.flower, '💗', '✨']));
    s.style.cssText = `position:absolute;left:${rnd(0, 100)}%;top:-40px;font-size:${rnd(16, 30)}px`;
    fx.append(s);
    s.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${rnd(-60, 60)}px,${AH() + 60}px) rotate(${rnd(-300, 300)}deg)`, opacity: .8 }
    ], { duration: rnd(1800, 3200), delay: rnd(0, 900), easing: 'ease-in', fill: 'backwards' }).onfinish = () => s.remove();
  }
}
const isPortrait = () => matchMedia('(orientation:portrait) and (pointer:coarse)').matches;
const AW = () => isPortrait() ? innerHeight : innerWidth;
const AH = () => isPortrait() ? innerWidth : innerHeight;
const toApp = (x, y) => isPortrait() ? [y, innerWidth - x] : [x, y];
function appRect(e) {
  const r = e.getBoundingClientRect();
  if (!isPortrait()) return r;
  return { left: r.top, top: innerWidth - r.right, right: r.bottom, bottom: innerWidth - r.left, width: r.height, height: r.width };
}
function centerOf(e) { const r = appRect(e); return [r.left + r.width / 2, r.top + r.height / 2]; }
let taps = 0;
addEventListener('pointerdown', e => { ensureAudio(); $('#tapn').textContent = ++taps; if (!RM) $('#taps').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 250 }); burst(...toApp(e.clientX, e.clientY), 6, null, 70); }, { passive: true });

/* latar: kelopak jatuh + hati melayang */
(function () {
  const f = $('#fall');
  for (let i = 0; i < 18; i++) {
    const up = i % 3 === 0, s = el('i', up ? 'up' : '', up ? pick(['💗', '💕', '🩷']) : pick(['🌸', '🌸', '💮', '🌷']));
    s.style.left = rnd(0, 100) + '%';
    s.style.fontSize = rnd(14, 28) + 'px';
    s.style.animationDuration = rnd(10, 20) + 's';
    s.style.animationDelay = -rnd(0, 20) + 's';
    f.append(s);
  }
  for (let i = 0; i < 4; i++) { const c = el('i', 'cloud', '☁️'); c.style.setProperty('--t', rnd(8, 70) + '%'); c.style.fontSize = rnd(46, 90) + 'px'; c.style.animationDuration = rnd(45, 80) + 's'; c.style.animationDelay = -rnd(0, 60) + 's'; f.append(c); }
  for (let i = 0; i < 9; i++) { const c = el('i', 'tw', '✨'); c.style.setProperty('--t', rnd(5, 90) + '%'); c.style.setProperty('--l', rnd(3, 96) + '%'); c.style.fontSize = rnd(14, 26) + 'px'; c.style.animationDelay = -rnd(0, 3) + 's'; f.append(c); }
})();
