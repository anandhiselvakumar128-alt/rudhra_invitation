{
const I = window.INVITE, $$ = s => document.querySelectorAll(s);
const WORDS = ['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'];
const start = new Date(`${I.date}T${I.time || '00:00'}:00+05:30`);
const f = o => new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Kolkata', ...o}).format(start);
const F = {
  name: I.name, venue: I.venue, address: I.address, from: I.from,
  day: f({day:'numeric'}), month: f({month:'long'}), year: f({year:'numeric'}), weekday: f({weekday:'long'}),
  date: f({day:'numeric',month:'long',year:'numeric'}),
  time: I.time ? new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}).format(start) + ' onwards' : ''
};
// Stand-in picture until a real photo is supplied
const baby = m => `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="100" fill="var(--pb,#ffe3c2)"/><path d="M14 104c2-24 18-31 36-31s34 7 36 31z" fill="var(--pc,#ff7d66)"/><circle cx="25" cy="50" r="6" fill="#d99a6c"/><circle cx="75" cy="50" r="6" fill="#d99a6c"/><circle cx="50" cy="48" r="${25+m*.2}" fill="#e8ad7e"/><path d="M${30-m*.4} ${38+m*.4}C32 20 68 20 ${70+m*.4} ${38+m*.4}C62 30 54 ${34-m*.5} 48 29C44 35 36 32 ${30-m*.4} ${38+m*.4}z" fill="#33201a"/><path d="M50 26c-2-8 7-9 6-3" fill="none" stroke="#33201a" stroke-width="2.6" stroke-linecap="round"/>${m<2?'<path d="M36 50q4 3 8 0M56 50q4 3 8 0" fill="none" stroke="#33201a" stroke-width="2" stroke-linecap="round"/>':'<circle cx="40" cy="49" r="2.8" fill="#33201a"/><circle cx="60" cy="49" r="2.8" fill="#33201a"/>'}<circle cx="34" cy="57" r="4" fill="#e58a72" opacity=".7"/><circle cx="66" cy="57" r="4" fill="#e58a72" opacity=".7"/><path d="M43 58q7 ${4+m*.8} 14 0z" fill="#8c2f2b"/>${m>6?'<path d="M48 59h4v2.4h-4z" fill="#fff"/>':''}</svg>`;
// every picture has its own zoom and position. Without its own photo, the cover borrows month 11 and the first page month 1
const slot = {cover: {...I.cover}, first: {...I.firstPage}, family: {...I.familyPhoto}}, back = {cover: 11, first: 1};
for (let m = 1; m < 12; m++) { const p = I.photos[m-1]; slot[m] = typeof p === 'string' ? {photo: p} : {...p}; }
const key = e => e.dataset.s || e.dataset.m;
const frame = () => $$('.ph').forEach(e => { const s = slot[key(e)], c = e.firstElementChild; if (!c || !s) return;
  const img = c.tagName === 'IMG', x = img ? s.x??50 : 50, y = img ? s.y??50 : 50;
  c.style.objectPosition = c.style.transformOrigin = `${x}% ${y}%`; c.style.transform = `scale(${img ? s.zoom||1 : 1})`; });
const paint = () => { $$('.ph').forEach(e => {
  const k = key(e), m = +e.dataset.m, src = slot[k]?.photo || slot[back[k]]?.photo;
  if (!src) { e.innerHTML = baby(m); return; }
  if (e.firstElementChild?.getAttribute('src') === src) return;
  const i = new Image(); i.alt = k === 'family' ? `${I.name}'s family` : back[k] ? I.name : `${I.name} at ${m} month${m>1?'s':''}`; i.src = src; e.replaceChildren(i);
}); frame(); };
window.months = fn => I.captions.map((c,i) => fn(i+1, c, WORDS[i])).join('');
window.moonPath = (k,r) => { const x = r*Math.abs(1-2*k); return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${x} ${r} 0 0 ${k<.5?0:1} 0 ${-r}Z`; };
window.calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

window.begin = () => {
  $$('[data-f]').forEach(e => { e.textContent = F[e.dataset.f]; if (e.tagName === 'P' && !F[e.dataset.f]) e.hidden = true; });
  paint();
  $$('.map').forEach(a => a.href = I.map || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(I.venue+', '+I.address));
  $$('.map').forEach(a => { a.target='_blank'; a.rel='noopener'; });
  $$('.rv').forEach(b => { b.setAttribute('aria-label', 'Reveal the '+b.dataset.k);
    b.onclick = () => { b.classList.add('on'); b.setAttribute('aria-label', b.dataset.k+': '+b.querySelector('b').textContent); }; });
  const tick = () => { let s = Math.max(0, Math.floor((start - Date.now())/1000));
    const v = [s/86400, s/3600%24, s/60%60, s%60].map(Math.floor);
    $$('.count b').forEach((b,i) => b.textContent = String(v[i]).padStart(2,'0')); };
  tick(); setInterval(tick, 1000);
  const op = document.getElementById('op'), main = document.querySelector('main'), go = document.getElementById('go');
  main.inert = true;
  go.onclick = () => { if (document.body.classList.contains('open')) return;
    document.body.classList.add('open'); main.inert = false;
    window.onopening?.();
    setTimeout(() => { op.remove(); }, calm ? 0 : +(op.dataset.ms||1500)); };
};
}
