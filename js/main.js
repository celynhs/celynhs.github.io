{
const CONFIG = window.CONFIG || {};

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const local = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
const todo = t => '<span class="todo">' + t + '</span>';

/* contact config */
document.querySelectorAll('[data-phone]').forEach(d => {
  if (CONFIG.phone) { const a = document.createElement('a'); a.href = 'tel:' + CONFIG.phone.replace(/\s/g,''); a.textContent = CONFIG.phone; d.appendChild(a); }
  else if (local) d.innerHTML = todo('Add your phone number'); else { const dt = d.previousElementSibling; if (dt && dt.tagName === 'DT') dt.remove(); if (d.parentElement.tagName === 'DIV' && d.parentElement.parentElement.classList.contains('facts')) d.parentElement.remove(); else d.remove(); }
});
const waMsg = encodeURIComponent("Hi Jocelin, I saw your portfolio and I'd like to talk about a data project.");
document.querySelectorAll('[data-wa]').forEach(a => {
  if (CONFIG.whatsapp) a.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + waMsg;
  else if (local) { a.removeAttribute('href'); a.innerHTML = 'WhatsApp: ' + todo('add your number'); } else a.remove();
});
document.querySelectorAll('[data-kobo]').forEach(a => { if (CONFIG.koboLink) a.href = CONFIG.koboLink; else a.remove(); });
document.querySelectorAll('[data-loom]').forEach(p => {
  const url = p.dataset.loom === 'ngo' ? CONFIG.loomNgo : CONFIG.loomBiz;
  if (url) { p.querySelector('[data-loom-link]').href = url; return; }
  const k = p.id; p.remove(); document.querySelectorAll('.rail a[href="#' + k + '"]').forEach(l => l.parentElement.remove());
});
document.querySelectorAll('[data-sheet]').forEach(a => { const u = CONFIG[a.dataset.sheet]; if (u) a.href = u; });
document.querySelectorAll('[data-live]').forEach(a => { const u = CONFIG[a.dataset.live]; if (u) a.href = u; });
document.querySelectorAll('.reflinks a').forEach(a => { if (/^https?:/.test(a.getAttribute('href'))) { a.target = '_blank'; a.rel = 'noopener'; } });
/* nav state + progress */
const nav = document.getElementById('nav'), bar = document.getElementById('progress');
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('scrolled', y > 30);
  bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
};
addEventListener('scroll', onScroll, {passive: true}); onScroll();
const spyLinks = [...document.querySelectorAll('[data-spy]')];
const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) spyLinks.forEach(l => l.classList.toggle('on', l.dataset.spy === e.target.id));
}), {rootMargin: '-45% 0px -50% 0px'});
['top','quiz','ngo','business','contact'].forEach(id => secObs.observe(document.getElementById(id)));
/* chapter sub-nav spy */
document.querySelectorAll('[data-subnav]').forEach(sn => {
  const links = [...sn.querySelectorAll('a')];
  const o = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-35% 0px -60% 0px'});
  links.forEach(l => { const t = document.querySelector(l.getAttribute('href')); if (t) o.observe(t); });
});

/* count-up numbers */
const countUp = el => {
  const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1400;
  if (reduce) { el.textContent = end.toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec}); return; }
  const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = (end * e).toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec}); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};

/* reveal on scroll */
const rvObs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(countUp);
  rvObs.unobserve(e.target);
}), {threshold: .12, rootMargin: '0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

/* spotlight + magnetic buttons */
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.spot'); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
if (!reduce && matchMedia('(pointer:fine)').matches) document.querySelectorAll('.mag').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect();
    b.style.transform = 'translate(' + ((e.clientX - r.left - r.width/2) * .18) + 'px,' + ((e.clientY - r.top - r.height/2) * .25) + 'px)'; });
  b.addEventListener('pointerleave', () => b.style.transform = '');
});

/* floating quiz dock */
const dock = document.getElementById('dock'); let dockOff = false, quizSeen = false;
const quizEl = document.getElementById('quiz');
const dockObs = new IntersectionObserver(es => es.forEach(e => { quizSeen = e.isIntersecting; dock.classList.toggle('show', !dockOff && !quizSeen); }), {threshold: .25});
setTimeout(() => { dockObs.observe(quizEl); if (!dockOff && !quizSeen) dock.classList.add('show'); }, 1200);
document.getElementById('dockX').addEventListener('click', () => { dockOff = true; dock.classList.remove('show'); });
/* sample-case scrollspy */
document.querySelectorAll('.case').forEach(cs => {
  const links = [...cs.querySelectorAll('.rail a')];
  const o = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-40% 0px -55% 0px'});
  cs.querySelectorAll('.panel').forEach(p => o.observe(p));
});

/* quiz with skip logic */
const OPTIONS = {
  ngo: [
    {v:'ngo-survey', t:'Survey design', s:'A KoboToolbox survey with skip logic and validation'},
    {v:'ngo-clean', t:'Data cleaning', s:'Fix messy or duplicate data, with a log of changes'},
    {v:'ngo-summary', t:'Analytics summary', s:'Findings written up for your board or funder'},
    {v:'ngo-dashboard', t:'Dashboard', s:'Indicators against targets, updated as data comes in'}
  ],
  biz: [
    {v:'biz-dashboard', t:'Dashboard', s:'Sales, margin and stock on one screen'},
    {v:'biz-excel', t:'Analytics summary', s:'An Excel analysis plus a plain-English summary'},
    {v:'biz-clean', t:'Data cleaning', s:'Combine and fix POS, Shopify or Xero exports'}
  ]
};
const PKG = {
  ngo: {name:'KoboToolbox survey with validation and an M&E dashboard', sec:'ngo', pre:'ngo', free:'a free one-page draft of your indicators and survey questions'},
  biz: {name:'Business dashboard and clear insights from your Excel or CSV data', sec:'business', pre:'biz', free:'a free data health check of one export'}
};
const form = document.getElementById('quizForm'), wrap2 = document.getElementById('q2wrap'), box = document.getElementById('q2choices');
const err = document.getElementById('q2err'), res = document.getElementById('result'), hint = document.getElementById('q2hint');
const stepTxt = document.getElementById('stepTxt'), stepBar = document.getElementById('stepBar');
let who = null;
form.addEventListener('change', e => {
  if (e.target.name === 'who') {
    who = e.target.value;
    box.innerHTML = OPTIONS[who].map(o => '<label class="choice multi"><input type="checkbox" name="help" value="' + o.v + '"><span class="dot"></span><span><b>' + o.t + '</b><small>' + o.s + '</small></span></label>').join('');
    hint.textContent = who === 'biz' ? 'Pick as many as you like. Survey design is part of my NGO package, so it isn\'t listed here.' : 'Pick as many as you like.';
    wrap2.classList.add('open'); err.style.display = 'none'; res.style.display = 'none';
    stepTxt.textContent = 'Step 2 of 2'; stepBar.style.width = '55%';
  }
  if (e.target.name === 'help') { err.style.display = 'none'; stepBar.style.width = form.querySelector('input[name=help]:checked') ? '85%' : '55%'; }
});
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!who) return;
  const picked = [...form.querySelectorAll('input[name=help]:checked')].map(i => i.value);
  if (!picked.length) { err.style.display = 'block'; return; }
  const p = PKG[who], names = OPTIONS[who].filter(o => picked.includes(o.v)).map(o => o.t.toLowerCase());
  const list = names.join(', ').replace(/, ([^,]*)$/, ' and $1');
  res.innerHTML = '<h3>The right fit: ' + p.name + '</h3><p>It covers ' + list + '. Taking you to the offer now. From there, follow the steps: offer, samples, projects, then get in touch.</p><div style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn light" href="#' + p.pre + '-offer">See the offer</a><a class="btn ghost" href="#' + p.pre + '-samples">Matching samples</a></div>';
  res.style.display = 'block'; stepBar.style.width = '100%'; stepTxt.textContent = 'Done';
  document.querySelectorAll('.match').forEach(el => el.classList.remove('match'));
  document.querySelectorAll('.picked').forEach(el => el.classList.remove('show'));
  document.querySelectorAll('[data-k]').forEach(el => { if (picked.includes(el.dataset.k)) el.classList.add('match'); });
  const banner = document.getElementById(p.pre + '-picked');
  banner.innerHTML = '<b>You picked ' + list + '.</b> This package covers all of it. Your picks are marked in the offer and in the samples below.';
  banner.classList.add('show'); dockOff = true; dock.classList.remove('show');
  setTimeout(() => { const k = document.querySelector('#' + p.sec + ' .kicker'); scrollTo({top: k.getBoundingClientRect().top + scrollY - nav.offsetHeight - 28, behavior: reduce ? 'auto' : 'smooth'}); }, 1100);
});
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = document.querySelector(a.getAttribute('href')); if (!t || a.getAttribute('href') === '#') return;
  e.preventDefault(); t.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
}));

/* ===== 3-page sales dashboard (figures from github.com/celynhs/Sales-Analysis) ===== */
const DASH = {
  monthly: [["2024-01",105885],["2024-02",97071],["2024-03",114177],["2024-04",102162],["2024-05",107433],["2024-06",100705],["2024-07",113481],["2024-08",109072],["2024-09",100182],["2024-10",103371],["2024-11",104820],["2024-12",107019],["2025-01",102674],["2025-02",95825],["2025-03",103350],["2025-04",101301],["2025-05",112485],["2025-06",110785],["2025-07",104881],["2025-08",105342],["2025-09",102617],["2025-10",106754],["2025-11",114139],["2025-12",100295],["2026-01",107851],["2026-02",64513],["2026-03",71398],["2026-04",75205],["2026-05",75175],["2026-06",70144]],
  weekday: [["Mon",-4.8],["Tue",-4.9],["Wed",-7.8],["Thu",-6.0],["Fri",1.0],["Sat",9.6],["Sun",13.0]],
  cat: [["Electronics",36,51],["Accessories",37,16],["Home Office",6,13],["Wearables",6,13],["Gaming",3,6],["Stationery",11,2]],
  top: [["Headphones",292],["Office Chair",288],["Tablet",244],["Smart Watch",224],["Microphone",203],["Mechanical Keyboard",195],["Bluetooth Speaker",184],["Gaming Controller",173]],
  rfm: [["Champions",22,32],["Loyal",22,25],["At risk",17,20],["Promising",10,6],["Needs attention",7,4],["Hibernating",23,12]],
  leak: [["2024-01",14.0],["2024-02",16.0],["2024-03",11.8],["2024-04",13.3],["2024-05",14.2],["2024-06",14.5],["2024-07",13.1],["2024-08",17.1],["2024-09",14.6],["2024-10",13.3],["2024-11",15.4],["2024-12",16.7],["2025-01",15.4],["2025-02",12.5],["2025-03",14.5],["2025-04",13.4],["2025-05",14.7],["2025-06",13.5],["2025-07",13.4],["2025-08",14.1],["2025-09",15.6],["2025-10",15.0],["2025-11",10.8],["2025-12",15.2],["2026-01",18.0],["2026-02",14.8],["2026-03",16.7],["2026-04",13.7],["2026-05",14.1],["2026-06",13.3]],
  leaktype: [["Refund owed to customer",268,"53%"],["Payment not collected",118,"23%"],["Refunded after delivery",101,"20%"],["Normal cancellation or return",17,"3%"]],
  disc: [["0%",1.87,74.6],["5%",1.90,71.6],["10%",1.89,68.9],["15%",1.88,65.0],["20%",1.87,61.4],["30%",1.88,56.1]]
};
const pairBars = (rows, a, b) => '<div class="lg"><span><i class="ca"></i>' + a + '</span><span><i class="cb"></i>' + b + '</span></div>' +
  rows.map(r => '<div class="pb"><span>' + r[0] + '</span><div><i class="ca" style="--w:' + r[1] + '%"></i><em>' + r[1] + '%</em></div><div><i class="cb" style="--w:' + r[2] + '%"></i><em>' + r[2] + '%</em></div></div>').join('');
const hBars = (rows, unit) => { const mx = Math.max(...rows.map(r => r[1]));
  return rows.map(r => '<div class="hb"><span>' + r[0] + '</span><i><b style="--w:' + (r[1] / mx * 100) + '%"></b></i><em>' + r[1] + unit + (r[2] ? ' · ' + r[2] : '') + '</em></div>').join(''); };
const vBars = rows => { const mx = Math.max(...rows.map(r => Math.abs(r[1])));
  return '<div class="vbw">' + rows.map(r => '<div class="vc"><div class="up">' + (r[1] > 0 ? '<i style="--h:' + (r[1] / mx * 100) + '%"></i>' : '') + '</div><div class="dn">' + (r[1] < 0 ? '<i style="--h:' + (-r[1] / mx * 100) + '%"></i>' : '') + '</div><em>' + (r[1] > 0 ? '+' : '') + Math.round(r[1]) + '%</em><span>' + r[0] + '</span></div>').join('') + '</div>'; };
const discRows = rows => '<div class="dt2"><div class="dh"><span>Discount</span><span>Units per order</span><span>Revenue per order</span></div>' +
  rows.map(r => '<div class="dr"><span>' + r[0] + '</span><div><i class="ca" style="--w:' + (r[1] / 2.2 * 100) + '%"></i><em>' + r[1].toFixed(2) + '</em></div><div><i class="cb" style="--w:' + (r[2] / 80 * 100) + '%"></i><em>' + r[2].toFixed(1) + '</em></div></div>').join('') + '</div>';
const put = (k, html) => document.querySelectorAll('[data-chart="' + k + '"]').forEach(el => el.innerHTML = html);
put('weekday', vBars(DASH.weekday));
put('cat', pairBars(DASH.cat, 'Orders', 'Revenue'));
put('top', hBars(DASH.top, 'K'));
put('rfm', pairBars(DASH.rfm, 'Buyers', 'Revenue'));
put('leaktype', hBars(DASH.leaktype, 'K'));
put('disc', discRows(DASH.disc));

const lineCharts = [];
const lineChart = (svg, data, o) => {
  let shown = reduce;
  const drawL = () => {
    const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
    const pl = 40, pr = 10, pt = 12, pb = 24, n = data.length, vals = data.map(d => d[1]);
    const x = i => pl + i * (W - pl - pr) / (n - 1), y = v => pt + (1 - (v - o.min) / (o.max - o.min)) * (H - pt - pb);
    const d = vals.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
    const grid = o.ticks.map(v => '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="var(--line2)" stroke-dasharray="2 4"/><text x="' + (pl - 7) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="var(--faint)">' + o.fmt(v) + '</text>').join('');
    const fs = '" font-size="11" fill="var(--faint)"';
    const lab = '<text x="' + pl + '" y="' + (H - 5) + fs + '>Jan 2024</text><text x="' + (W - pr) + '" y="' + (H - 5) + fs + ' text-anchor="end">Jun 2026</text>' + (W > 360 ? '<text x="' + x(24) + '" y="' + (H - 5) + fs + ' text-anchor="middle">Jan 2026</text>' : '');
    const mark = o.mark != null ? '<line x1="' + x(o.mark - .5) + '" x2="' + x(o.mark - .5) + '" y1="' + pt + '" y2="' + (H - pb) + '" stroke="#d4a800" stroke-dasharray="3 3"/>' : '';
    const avg = o.avg != null ? '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(o.avg) + '" y2="' + y(o.avg) + '" stroke="var(--faint)" stroke-width="1"/><text x="' + (pl + 4) + '" y="' + (H - pb - 6) + '" font-size="11" fill="var(--soft)">Grey line: average ' + o.fmt(o.avg) + '</text>' : '';
    const dots = vals.map((v, i) => '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="2.6" fill="var(--blue2)"><title>' + data[i][0] + ': ' + o.fmt(v) + '</title></circle>').join('');
    svg.innerHTML = grid + mark + avg + '<path d="' + d + '" fill="none" stroke="var(--blue2)" stroke-width="2.2" stroke-linejoin="round" class="ln"/>' + '<g class="dts" style="opacity:' + (shown ? 1 : 0) + ';transition:opacity .5s 1.2s">' + dots + '</g>' + lab;
    const ln = svg.querySelector('.ln'), L = ln.getTotalLength();
    if (!shown) { ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L; }
  };
  const reveal = () => { if (shown) return; shown = true; const ln = svg.querySelector('.ln'); if (!ln) return;
    ln.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)'; requestAnimationFrame(() => ln.style.strokeDashoffset = 0);
    svg.querySelector('.dts').style.opacity = 1; };
  new ResizeObserver(drawL).observe(svg);
  new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && svg.clientWidth) { setTimeout(reveal, 150); } }), {threshold: .3}).observe(svg);
  lineCharts.push(reveal);
};
lineChart(document.querySelector('[data-chart="monthly"]'), DASH.monthly, {min: 0, max: 125000, ticks: [0, 60000, 120000], fmt: v => Math.round(v / 1000) + 'K', mark: 25});
lineChart(document.querySelector('[data-chart="leak"]'), DASH.leak, {min: 0, max: 20, ticks: [0, 10, 20], fmt: v => (Math.round(v * 10) / 10) + '%', avg: 14.4});

/* dashboard page tabs */
const pbi = document.getElementById('pbi');
pbi.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => {
  pbi.querySelectorAll('.seg button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
  pbi.querySelectorAll('.dpage').forEach(pg => pg.classList.toggle('on', pg.dataset.page === b.dataset.page));
}));

}
