/* MosinPortfolio: content lists and interactions.
   Edit the CONTENT section to change the ticker words, projects and skills. */
{
/* ================= CONTENT ================= */

// Ticker band: skill names, scrolled in a loop.
const tickerWords = ['Web design', 'Front-end', 'UI / UX', 'Interaction', 'Branding', 'Framer', 'Motion'];

// Selected work, shown as stacking case-study cards.
// image: path to a screenshot (e.g. 'img/work/project-one.jpg'). Leave '' to show a teal/amber placeholder.
// url:   link to the case study. '#work' until real case studies exist.
const work = [
  { title: 'Project one',   year: '2026', category: 'Web design · Development', description: 'A short line on the client, the problem, and what you designed and built for them.', image: '', url: '#work' },
  { title: 'Project two',   year: '2025', category: 'Branding · Website',       description: 'A short line on the client, the problem, and what you designed and built for them.', image: '', url: '#work' },
  { title: 'Project three', year: '2025', category: 'UI / UX · App',            description: 'A short line on the client, the problem, and what you designed and built for them.', image: '', url: '#work' },
  { title: 'Project four',  year: '2024', category: 'E-commerce · Front-end',   description: 'A short line on the client, the problem, and what you designed and built for them.', image: '', url: '#work' }
];

// Skills slider cards.
const skills = [
  { title: 'Web design', chips: ['Layouts', 'Typography', 'Responsive'] },
  { title: 'Front-end',  chips: ['HTML & CSS', 'JavaScript', 'Animation'] },
  { title: 'UI / UX',    chips: ['Wireframes', 'Prototypes', 'User flows'] },
  { title: 'Branding',   chips: ['Logos', 'Colour', 'Brand kits'] }
];

/* ================= SETUP ================= */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

// Placeholder art for projects without a screenshot.
const placeholderArt = [
  'linear-gradient(140deg,#123b38,#0f1d22 60%),radial-gradient(circle at 75% 30%,#2DD4BF,transparent 45%)',
  'radial-gradient(circle at 30% 70%,#F5A524,transparent 50%),linear-gradient(160deg,#3a2a10,#12171a 70%)',
  'radial-gradient(circle at 70% 70%,#2DD4BF,transparent 40%),radial-gradient(circle at 25% 25%,#F5A524,transparent 38%),#10181b',
  'linear-gradient(200deg,#F5A524 0%,transparent 45%),linear-gradient(20deg,#0f3a35,#0c1114 70%)'
];
// Slowly turning glow behind each skill card.
const skillGlow = [
  'conic-gradient(from 0deg,#2DD4BF,transparent,#F5A524,transparent,#2DD4BF)',
  'conic-gradient(from 90deg,#F5A524,transparent,#2DD4BF,transparent,#F5A524)',
  'conic-gradient(from 180deg,#2DD4BF,transparent 40%,#1a8f82,transparent)',
  'conic-gradient(from 270deg,#F5A524,transparent 40%,#b86f00,transparent)'
];

/* ================= HERO: split the name into letters ================= */
document.querySelectorAll('[data-split]').forEach((el, li) => {
  el.innerHTML = [...el.textContent].map((c, i) =>
    `<span class="ch" style="animation-delay:${.15 + li * .18 + i * .05}s">${esc(c)}</span>`).join('');
});

/* ================= TICKER ================= */
// One "unit" always has an even number of words, so solid/outline keeps alternating across the loop seam.
const track = document.getElementById('track');
const unitWords = tickerWords.length % 2 ? tickerWords.concat(tickerWords) : tickerWords;
const unit = unitWords.map((w, i) => `<span${i % 2 ? ' class="o"' : ''}>${esc(w)}</span>`).join('');
const buildTicker = () => {
  track.innerHTML = unit;
  const unitWidth = track.scrollWidth || 1;
  // Each half of the track must be at least as wide as the screen, or a gap shows.
  const repeat = Math.max(1, Math.ceil(innerWidth / unitWidth));
  const half = unit.repeat(repeat);
  track.innerHTML = half + half;
  track.style.animationDuration = (38 * repeat) + 's'; // same speed whatever the repeat count
};
buildTicker();
if (document.fonts) document.fonts.ready.then(buildTicker);

/* ================= WORK: stacking case-study cards ================= */
document.getElementById('rows').innerHTML = work.map((w, i) => {
  const media = w.image
    ? `<img class="art" src="${esc(w.image)}" alt="" loading="lazy">`
    : `<div class="art" style="background:${placeholderArt[i % placeholderArt.length]}"></div><small>Project screenshot</small>`;
  return `
<a class="cs" href="${esc(w.url || '#work')}">
 <div class="media">${media}</div>
 <div class="txt"><span class="yr">${esc(w.year)}</span><h3>${esc(w.title)}</h3><p class="cat">${esc(w.category)}</p><p class="d">${esc(w.description)}</p>
  <span class="go"><i>${arrow}</i>View case study</span></div>
 <span class="shade" aria-hidden="true"></span>
</a>`;
}).join('');
const csCards = [...document.querySelectorAll('.cs')];

/* ================= SKILLS SLIDER ================= */
const slider = document.getElementById('slider');
slider.innerHTML = skills.map((s, i) =>
  `<article class="card" style="--bgc:${skillGlow[i % skillGlow.length]}"><span class="n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3><ul>${s.chips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
const cards = [...slider.children];
const count = document.getElementById('count');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
let cur = 0;
const padLeft = () => parseFloat(getComputedStyle(slider).paddingLeft);
const setCurrent = i => {
  cur = i;
  count.textContent = `[${i + 1}/${cards.length}]`;
  prev.disabled = i === 0;
  next.disabled = i === cards.length - 1;
};
const go = n => {
  const i = Math.max(0, Math.min(cards.length - 1, n));
  slider.scrollTo({ left: cards[i].offsetLeft - slider.offsetLeft - padLeft(), behavior: reduce ? 'auto' : 'smooth' });
  setCurrent(i);
};
prev.addEventListener('click', () => go(cur - 1));
next.addEventListener('click', () => go(cur + 1));
slider.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
});
slider.addEventListener('scroll', () => {
  const pl = padLeft();
  const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 2;
  let best = 0, bestDist = Infinity;
  cards.forEach((c, i) => {
    const d = Math.abs(c.offsetLeft - slider.offsetLeft - pl - slider.scrollLeft);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  setCurrent(atEnd ? cards.length - 1 : best);
}, { passive: true });
setCurrent(0);

/* ================= ABOUT: statement words ================= */
const st = document.getElementById('state');
const hl = st.dataset.hl.split(',');
st.innerHTML = st.textContent.split(' ').map(w =>
  `<span class="w${hl.some(h => w.toLowerCase().startsWith(h)) ? ' hl' : ''}">${esc(w)}</span>`).join(' ');
const ws = [...st.querySelectorAll('.w')];

/* ================= REVEALS + COUNT-UP ================= */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  io.unobserve(e.target);
  e.target.querySelectorAll('.cnt').forEach(c => {
    const to = +c.dataset.to;
    if (reduce) { c.textContent = to; return; }
    const t0 = performance.now(), dur = 1600;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur);
      c.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    c.textContent = 0;
    requestAnimationFrame(step);
  });
}), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ================= SCROLL-LINKED EFFECTS (once per frame) ================= */
const header = document.getElementById('top');
const big = document.getElementById('big');
const shades = csCards.map(c => c.querySelector('.shade'));
const update = () => {
  ticking = false;
  const vh = innerHeight;
  header.classList.toggle('solid', scrollY > 40);

  // Statement: light words in order as it scrolls through the screen.
  const r = st.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
  const lit = reduce ? ws.length : Math.round(p * ws.length);
  ws.forEach((w, i) => w.classList.toggle('on', i < lit));

  // Work cards: darken a card as the next one slides over it (to brightness ~.55).
  csCards.forEach((c, i) => {
    const n = csCards[i + 1];
    if (!n || reduce) return;
    const a = c.getBoundingClientRect(), b = n.getBoundingClientRect();
    const cover = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
    shades[i].style.opacity = (cover * .45).toFixed(3);
  });

  // Contact: "LET'S TALK." grows from .82 to 1 as it scrolls in.
  if (!reduce) {
    const bb = big.getBoundingClientRect();
    const q = Math.min(1, Math.max(0, (vh - bb.top) / vh));
    big.style.transform = `scale(${.82 + q * .18})`;
    big.style.opacity = .35 + q * .65;
  }
};
let ticking = false;
const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
update();

/* ================= CUSTOM CURSOR + MAGNETIC BUTTONS (desktop, fine pointer) ================= */
const ring = document.getElementById('cur'), dot = document.getElementById('dot');
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  }, { passive: true });
  const loop = () => {
    cx += (mx - cx) * .18; cy += (my - cy) * .18;
    ring.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener('pointerover', e => { ring.classList.toggle('big', !!e.target.closest('a,button')); });
  document.querySelectorAll('.mag').forEach(m => {
    m.addEventListener('pointermove', e => {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    m.addEventListener('pointerleave', () => { m.style.transform = ''; });
  });
} else {
  ring.style.display = dot.style.display = 'none';
}
}
