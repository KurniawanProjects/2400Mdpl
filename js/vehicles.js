/* Amplop dibawa pergi: roket, drone, UFO, balon */
const css = (e, o) => Object.assign(e.style, o);
function geo(kind) {
  const r = appRect(envEl);
  const g = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, ew: r.width, eh: r.height };
  let s = Math.min(1, r.width / 300);
  if (kind === 'rocket') s = Math.min(s, (AH() - r.bottom + 40) / 175);
  else s = Math.min(s, (r.top - 6) / ({ drone: 125, ufo: 135, balloon: 165 }[kind]));
  g.s = Math.max(.45, s); return g;
}
function rigAt(g) { const r = el('div', 'rig'); css(r, { left: g.cx + 'px', top: g.cy + 'px' }); $('#app').append(r); return r; }
function child(rig, cls) { const d = el('div', 'abs ' + (cls || '')); rig.append(d); return d; }
function liftOff(rig, kf, dur, easing) {
  const o = { duration: dur, easing, fill: 'forwards' };
  return Promise.all([rig.animate(kf, o).finished, envEl.animate(kf, o).finished]);
}
const ROCKET = `<svg viewBox="0 0 60 140" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
<g class="flame"><path d="M21 98 Q30 142 39 98Z" fill="#ffa63d"/><path d="M25 98 Q30 124 35 98Z" fill="#fff3a0"/></g>
<path d="M12 68 L-2 98 L12 92Z M48 68 L62 98 L48 92Z" fill="#ff5c8a"/>
<path d="M30 2 C44 22 48 40 48 60 L48 92 L12 92 L12 60 C12 40 16 22 30 2Z" fill="#fff" stroke="#ff5c8a" stroke-width="3"/>
<path d="M30 2 C37 12 41 20 43 28 L17 28 C19 20 23 12 30 2Z" fill="#ff5c8a"/>
<circle cx="30" cy="54" r="9" fill="#9bd8ff" stroke="#ff5c8a" stroke-width="3"/><circle cx="27" cy="51" r="2.5" fill="#fff"/>
<rect x="21" y="92" width="18" height="7" rx="2" fill="#ffd54f"/></svg>`;
const DRONE = `<svg viewBox="0 0 160 64" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
<ellipse class="prop" cx="26" cy="9" rx="23" ry="3.5" fill="#cfe8ff" opacity=".9"/><ellipse class="prop" cx="134" cy="9" rx="23" ry="3.5" fill="#cfe8ff" opacity=".9"/>
<rect x="24" y="11" width="4" height="15" rx="2" fill="#5b3345"/><rect x="132" y="11" width="4" height="15" rx="2" fill="#5b3345"/>
<path d="M26 25 L56 31 M134 25 L104 31" stroke="#5b3345" stroke-width="4" stroke-linecap="round"/>
<rect x="50" y="22" width="60" height="28" rx="14" fill="#ff8fb1" stroke="#fff" stroke-width="3"/>
<text x="80" y="42" font-size="16" text-anchor="middle">💗</text><circle cx="80" cy="54" r="5" fill="#5b3345"/></svg>`;

async function carryRocket(g) {
  const rig = rigAt(g), vh = child(rig); vh.innerHTML = ROCKET;
  const sv = vh.firstChild; css(sv, { position: 'absolute', width: 70 * g.s + 'px', left: -35 * g.s + 'px', top: g.eh / 2 - 2 + 'px', overflow: 'visible' });
  await vh.animate([{ transform: `translateY(${AH()}px)` }, { transform: 'translateY(0)' }], { duration: 950, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }).finished;
  sfx('pop'); await sleep(250);
  const smoke = setInterval(() => { const f = appRect(sv.querySelector('.flame')); burst(f.left + f.width / 2, f.bottom, 2, ['☁️', '💨', '✨'], 40); }, 90);
  sfx('magic');
  const up = -(AH() + 420);
  await liftOff(rig, [{ transform: 'translateY(0)' }, { transform: 'translateY(10px) rotate(-1.5deg)', offset: .12 }, { transform: `translateY(${up * .35}px) rotate(2deg)`, offset: .55 }, { transform: `translateY(${up}px) rotate(0)` }], 1500, 'cubic-bezier(.5,0,.8,.5)');
  clearInterval(smoke); rig.remove();
}

async function carryDrone(g) {
  const { s, ew, eh } = g, rig = rigAt(g), vh = child(rig);
  const barY = -eh / 2 - 12 * s, cab = 40 * s, barW = ew + 30;
  const d = el('div', 'abs'); d.innerHTML = DRONE; css(d, { left: -80 * s + 'px', top: barY - cab - 58 * s + 'px', width: 160 * s + 'px' }); d.firstChild.style.width = '100%'; vh.append(d);
  const cable = el('div', 'abs'); css(cable, { left: '-1.5px', top: barY - cab + 'px', width: '3px', height: cab + 'px', background: '#5b3345' }); vh.append(cable);
  const bar = el('div', 'abs'); css(bar, { left: -barW / 2 + 'px', top: barY + 'px', width: barW + 'px', height: 8 * s + 'px', background: '#5b3345', borderRadius: '6px' }); vh.append(bar);
  const arms = [-1, 1].map(sd => {
    const a = el('div', 'abs'); css(a, { top: barY + 'px', left: (sd < 0 ? -barW / 2 : barW / 2 - 8 * s) + 'px', width: 8 * s + 'px', height: eh * .55 + 'px', background: '#ff5c8a', borderRadius: '5px' });
    const f = el('div', 'abs'); css(f, { bottom: '0', [sd < 0 ? 'left' : 'right']: '0', width: 18 * s + 'px', height: 8 * s + 'px', background: '#ff5c8a', borderRadius: '5px' }); a.append(f);
    a.animate([{ transform: `translateX(${sd * -14 * s}px)` }, { transform: `translateX(${sd * -14 * s}px)` }], { duration: 1, fill: 'forwards' });
    vh.append(a); return [a, sd];
  });
  vh.animate([{ transform: `translateY(${-(g.cy + 260)}px)` }, { transform: 'translateY(0)' }], { duration: 1000, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'forwards' });
  await sleep(1150); sfx('pop');
  await Promise.all(arms.map(([a, sd]) => a.animate([{ transform: `translateX(${sd * -14 * s}px)` }, { transform: `translateX(${sd * 6 * s}px)` }], { duration: 420, easing: 'ease-out', fill: 'forwards' }).finished));
  burst(g.cx, g.cy - eh / 2, 6, POOL.cute, 60); await sleep(250); sfx('magic');
  const W = AW(), H = AH();
  await liftOff(rig, [{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(0,12px) rotate(0)', offset: .1 }, { transform: `translate(${W * .05}px,${-H * .25}px) rotate(-4deg)`, offset: .45 }, { transform: `translate(${W * .18}px,${-H - 300}px) rotate(6deg)` }], 1800, 'cubic-bezier(.45,0,.7,.6)');
  rig.remove();
}

async function carryUfo(g) {
  const { s, eh, ew } = g, rig = rigAt(g), vh = child(rig);
  const uy = -eh / 2 - 62 * s;
  const beam = el('div', 'abs'); css(beam, { left: -ew * .55 + 'px', top: uy + 30 * s + 'px', width: ew * 1.1 + 'px', height: eh / 2 + 62 * s - 30 * s + eh / 2 + 24 + 'px', clipPath: 'polygon(32% 0,68% 0,100% 100%,0 100%)', background: 'linear-gradient(rgba(200,255,235,.95),rgba(200,255,235,.12))', opacity: 0, transformOrigin: '50% 0' });
  const u = el('div', 'abs', '🛸'); css(u, { left: '-60px', width: '120px', textAlign: 'center', top: uy - 54 * s + 'px', fontSize: 92 * s + 'px', lineHeight: 1, filter: 'drop-shadow(0 4px 6px rgba(80,0,60,.35))' });
  vh.append(beam, u);
  await vh.animate([{ transform: `translateY(${-(g.cy + 220)}px) rotate(-12deg)` }, { transform: 'translateY(0) rotate(0)' }], { duration: 950, easing: 'cubic-bezier(.2,.9,.3,1.2)', fill: 'forwards' }).finished;
  u.animate([{ translate: '0 0' }, { translate: '0 -5px' }, { translate: '0 0' }], { duration: 900, iterations: Infinity });
  sfx('magic');
  await beam.animate([{ opacity: 0, transform: 'scaleY(.1)' }, { opacity: 1, transform: 'scaleY(1)' }], { duration: 450, fill: 'forwards' }).finished;
  const sp = setInterval(() => burst(g.cx + rnd(-ew * .3, ew * .3), g.cy + rnd(-eh / 2, eh / 2), 1, ['✨', '💗', '⭐'], 40), 120);
  await envEl.animate([{ transform: 'translateY(0) rotate(0) scale(1)', opacity: 1 }, { transform: `translateY(-${eh / 2 + 62 * s}px) rotate(540deg) scale(.12)`, opacity: 1, offset: .9 }, { transform: `translateY(-${eh / 2 + 62 * s}px) rotate(560deg) scale(.05)`, opacity: 0 }], { duration: 1700, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }).finished;
  clearInterval(sp);
  beam.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
  burst(g.cx, g.cy + uy, 10, POOL.cute, 90); sfx('pop');
  await vh.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${AW() * .6}px,${-AH() * .8}px) scale(.3) rotate(20deg)` }], { duration: 800, easing: 'cubic-bezier(.6,0,1,.6)', fill: 'forwards' }).finished;
  rig.remove();
}

async function carryBalloon(g) {
  const { s, eh } = g, rig = rigAt(g), vh = child(rig);
  const ax = 0, ay = -eh / 2, R = 24 * s;
  const cols = ['#ff8fb1', '#ffd166', '#7bdff2', '#b79ced', '#95e1a3'];
  const pos = [[-64, -96], [-26, -134], [16, -114], [56, -98], [-4, -86]];
  const items = pos.map(([dx, dy], i) => {
    const bx = dx * s, by = ay + dy * s;
    const vx = ax - bx, vy = ay - (by + R * 1.2), len = Math.hypot(vx, vy), th = Math.atan2(-vx, vy) * 180 / Math.PI;
    const st = el('div', 'abs'); css(st, { left: bx + 'px', top: by + R * 1.2 + 'px', width: '2px', height: len + 'px', background: 'rgba(90,50,70,.55)', transformOrigin: '0 0', transform: `rotate(${th}deg)`, opacity: 0 });
    const b = el('div', 'abs'); css(b, { left: bx - R + 'px', top: by - R * 1.2 + 'px', width: 2 * R + 'px', height: 2.4 * R + 'px', borderRadius: '50% 50% 48% 48%/ 55% 55% 45% 45%', background: `radial-gradient(circle at 32% 28%,#fff 0 8%,${cols[i]} 40%,color-mix(in srgb,${cols[i]} 70%,#a04 ) 100%)`, boxShadow: 'inset -3px -4px 6px rgba(0,0,0,.12)', transformOrigin: '50% 100%', transform: 'scale(0)' });
    vh.append(st, b); return [b, st];
  });
  for (const [b, st] of items) { b.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.15)', offset: .7 }, { transform: 'scale(1)' }], { duration: 380, fill: 'forwards' }); st.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' }); sfx('pop'); await sleep(170); }
  burst(g.cx, g.cy - eh / 2 - 60 * s, 14, [...POOL.love, '🎀'], 120); ribbons(g.cx, g.cy - eh / 2 - 60 * s, 20);
  await sleep(500); sfx('magic');
  const W = AW(), H = AH(), up = -(H + 450);
  vh.animate([{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }], { duration: 700, direction: 'alternate', iterations: 5, easing: 'ease-in-out' });
  await liftOff(rig, [{ transform: 'translate(0,0)' }, { transform: 'translate(0,8px)', offset: .08 }, { transform: `translate(${W * .04}px,${up * .3}px)`, offset: .4 }, { transform: `translate(${-W * .03}px,${up * .65}px)`, offset: .7 }, { transform: `translate(${W * .05}px,${up}px)` }], 3300, 'cubic-bezier(.4,0,.7,.6)');
  rig.remove();
}
async function carryAway(kind) {
  const g = geo(kind);
  await ({ rocket: carryRocket, drone: carryDrone, ufo: carryUfo, balloon: carryBalloon }[kind] || carryBalloon)(g);
  envEl.remove();
}
