/* ============================================================================
 *  main.js — renders your personality from data.js.
 * ========================================================================== */

const S = window.SITE;
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const two = (n) => String(n).padStart(2, '0');
const count = (arr) => `[ ${two(arr.length)} ]`;

/* ---- Identity ------------------------------------------------------------- */
document.title = S.name;
$('#brand').innerHTML = `${esc(S.name)}<span class="sq"></span>`;
$('#footer-copy').textContent = `© ${new Date().getFullYear()} ${S.name}`;

// Hero name — highlight the chosen word.
const first = S.name.split(' ')[0];
const hlWord = S.highlight || first;
$('#hero-name').innerHTML = `${esc(first)}`.replace(
  new RegExp(`(${hlWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i'),
  '<span class="hl">$1</span>'
) + '.';

// Hero kicker, headline, tags, intro
$('#hero-kicker').textContent = [S.role, S.location].filter(Boolean).join('  —  ');
$('#hero-headline').textContent = S.headline || '';
const tagWrap = $('#hero-tags');
(S.tags || []).forEach((t) => tagWrap.appendChild(el('span', 'tag', esc(t))));
const intro = $('#hero-intro');
(S.intro || []).forEach((p) => intro.appendChild(el('p', null, esc(p))));

// Résumé button (optional)
if (S.resumeUrl) {
  const r = $('#hero-resume');
  r.href = S.resumeUrl; r.style.display = ''; r.target = '_blank'; r.rel = 'noopener';
}

/* ---- Email + social ------------------------------------------------------- */
const mailto = `mailto:${S.email}`;
$('#contact-email').href = mailto;
$('#contact-email-text').textContent = S.email;

const moreWrap = $('#contact-more');
[
  ['GitHub', S.links.github],
  ['LinkedIn', S.links.linkedin],
  ['Letterboxd', S.links.letterboxd],
  ['Email', mailto],
].forEach(([label, href]) => {
  if (!href) return;
  const a = el('a', 'pill', esc(label));
  a.href = href;
  if (label !== 'Email') { a.target = '_blank'; a.rel = 'noopener'; }
  moreWrap.appendChild(a);
});

/* ---- Work — project cards ------------------------------------------------- */
$('#work-count').textContent = count(S.projects);
const wg = $('#work-grid');
// Featured first, then the rest.
const orderedProjects = [...S.projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
orderedProjects.forEach((p, i) => {
  const href = p.demo || p.link || '';
  const card = el(href ? 'a' : 'div', 'work-card reveal');
  if (href) { card.href = href; card.target = '_blank'; card.rel = 'noopener'; }
  const tech = (p.tech || []).map((t) => `<span>${esc(t)}</span>`).join('');
  card.innerHTML = `
    <div class="work-top">
      <span class="work-num">${two(i + 1)}</span>
      ${href ? '<span class="work-arrow">↗</span>' : ''}
    </div>
    <div class="work-name">${esc(p.name)}</div>
    <p class="work-blurb">${esc(p.blurb)}</p>
    <div class="work-tech">${tech}</div>`;
  wg.appendChild(card);
});

/* ---- Experience ----------------------------------------------------------- */
$('#exp-count').textContent = count(S.experience);
const eg = $('#exp-list');
S.experience.forEach((job) => {
  const points = (job.highlights || []).map((h) => `<li>${esc(h)}</li>`).join('');
  const item = el('div', 'exp-item reveal');
  item.innerHTML = `
    <div class="exp-head">
      <div class="exp-role">${esc(job.role)} <span class="co">· ${esc(job.company)}</span></div>
      <div class="exp-period">${esc(job.period)}</div>
    </div>
    <p class="exp-summary">${esc(job.summary)}</p>
    ${points ? `<ul class="exp-points">${points}</ul>` : ''}`;
  eg.appendChild(item);
});

/* ---- Movies --------------------------------------------------------------- */
$('#movies-count').textContent = count(S.movies);
const mg = $('#movies-grid');
S.movies.forEach((m, i) => {
  const c = el('div', 'card reveal');
  c.innerHTML = `
    <div class="num">${two(i + 1)}</div>
    <div class="card-title">${esc(m.title)}</div>
    ${m.year ? `<div class="card-meta">${esc(m.year)}</div>` : ''}
    <div class="card-note">${esc(m.note || '')}</div>`;
  mg.appendChild(c);
});

/* ---- Shows ---------------------------------------------------------------- */
$('#shows-count').textContent = count(S.shows);
const sg = $('#shows-grid');
S.shows.forEach((s, i) => {
  const c = el('div', 'card reveal');
  c.innerHTML = `
    <div class="num">${two(i + 1)}</div>
    <div class="card-title">${esc(s.title)}</div>
    ${s.year ? `<div class="card-meta">${esc(s.year)}</div>` : ''}
    <div class="card-note">${esc(s.note || '')}</div>`;
  sg.appendChild(c);
});

/* ---- Food (menu rows) ----------------------------------------------------- */
$('#food-count').textContent = count(S.food);
const fm = $('#food-menu');
S.food.forEach((f) => {
  const row = el('div', 'menu-row reveal');
  row.innerHTML = `
    <span class="m-name">${esc(f.name)}</span>
    <span class="m-lead"></span>
    <span class="m-note">${esc(f.note || '')}</span>`;
  fm.appendChild(row);
});

/* ---- Hobbies (blocks) ----------------------------------------------------- */
$('#hobbies-count').textContent = count(S.hobbies);
const hg = $('#hobbies-grid');
S.hobbies.forEach((h, i) => {
  const b = el('div', 'block reveal');
  b.innerHTML = `
    <div class="b-num">${two(i + 1)}</div>
    <div class="b-name">${esc(h.name)}</div>
    <div class="b-note">${esc(h.note || '')}</div>`;
  hg.appendChild(b);
});

/* ---- Mobile menu ---------------------------------------------------------- */
const navLinks = $('#nav-links');
$('#menu-toggle').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ---- Header hairline on scroll -------------------------------------------- */
const header = $('#header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---- Active nav link ------------------------------------------------------ */
// Each section maps to the nav link that should light up when it's in view.
const linkFor = (href) => navLinks.querySelector(`a[href="${href}"]`);
const sectionToLink = {
  work: linkFor('#work'),
  experience: linkFor('#experience'),
  beyond: linkFor('#beyond'),
  movies: linkFor('#beyond'),
  shows: linkFor('#beyond'),
  food: linkFor('#beyond'),
  hobbies: linkFor('#beyond'),
  contact: linkFor('#contact'),
};
const navObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      navLinks.querySelectorAll('a').forEach((a) => a.classList.remove('active'));
      const link = sectionToLink[e.target.id];
      if (link) link.classList.add('active');
    }
  }),
  { rootMargin: '-45% 0px -50% 0px' }
);
Object.keys(sectionToLink).forEach((id) => {
  const s = document.getElementById(id);
  if (s) navObserver.observe(s);
});

/* ---- Scroll reveal -------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries, obs) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } }),
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((n) => revealObserver.observe(n));
