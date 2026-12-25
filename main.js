{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
const S = SITE;

/* ---------- ภาพประกอบ ---------- */
const me = `<img src="${esc(S.photo)}" alt="${esc(S.name)}">`;
const R = (x, y, w, h, f, r = 3, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" opacity="${o}"/>`;
const draw = {
  code: f => R(62, 46, 276, 184, '#1d1d1e', 14) + R(62, 72, 276, 6, '#3b3b3d') + ['#86868b', '#c1c2c7', '#6e6f72'].map((c, i) => `<circle cx="${82 + i * 18}" cy="60" r="5" fill="${c}"/>`).join('')
    + [[0, 46, '#86868b', 70, '#fff'], [18, 62, f, 44, '#c1c2c7'], [36, 84, '#fff', 34, f], [36, 40, '#c1c2c7', 78, '#97989d'], [18, 54, f, 0, f], [0, 30, '#86868b', 0, f]].map(([x, a, c, b, d], i) => R(82, 95 + i * 21, 8, 7, '#5c5c5f', 3) + R(104 + x, 94 + i * 21, a, 9, c, 4) + (b ? R(112 + x + a, 94 + i * 21, b, 9, d, 4) : '')).join('')
    + R(262, 158, 100, 84, '#fff', 14) + `<path fill="none" stroke="#1d1d1e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M292 184l-14 16 14 16M332 184l14 16-14 16M318 180l-12 40"/>`,
  talk: f => R(52, 58, 196, 112, f, 22) + `<path fill="${f}" d="M84 160h46l-46 38z"/>` + R(78, 88, 140, 11, '#fff', 5) + R(78, 110, 112, 11, '#fbfcffaa', 5) + R(78, 132, 76, 11, '#fbfcffaa', 5)
    + R(166, 146, 182, 92, '#1d1d1e', 22) + `<path fill="#1d1d1e" d="M318 226h-46l46 36z"/><circle class="dot" cx="212" cy="192" r="11" fill="#c1c2c7"/><circle class="dot" cx="257" cy="192" r="11" fill="#c1c2c7"/><circle class="dot" cx="302" cy="192" r="11" fill="#c1c2c7"/>`,
  laser: f => R(92, 92, 216, 122, '#f1f2fa', 14) + R(92, 178, 216, 36, '#c6c7cd', 12) + `<path fill="#1d1d1e" d="M126 92h148l-14 30H140z"/>` + R(150, 48, 100, 58, '#fff', 3) + [0, 1, 2].map(i => R(164, 60 + i * 13, [72, 54, 64][i], 5, '#c0c1c7')).join('') + R(118, 188, 164, 12, '#1d1d1e', 4) + `<path fill="#fff" d="M136 196h128l14 48H122z"/>` + R(146, 212, 92, 5, f) + R(146, 224, 70, 5, '#c0c1c7') + `<circle cx="284" cy="146" r="7" fill="#6e6f72"/>` + R(56, 246, 288, 7, '#1d1d1e33', 3),
  fuser: f => R(52, 96, 296, 34, '#555558', 17) + R(52, 100, 296, 8, '#808084', 4) + R(52, 140, 296, 36, f, 18) + R(52, 145, 296, 8, '#fbfcff55', 4) + R(34, 84, 26, 120, '#c6c7cd', 5) + R(340, 84, 26, 120, '#c6c7cd', 5) + [47, 353].map(x => `<circle cx="${x}" cy="113" r="7" fill="#1d1d1e"/><circle cx="${x}" cy="158" r="7" fill="#1d1d1e"/>`).join('') + R(60, 186, 280, 26, '#1d1d1e', 5) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => R(74 + i * 30, 192, 14, 14, '#3b3b3d')).join('') + `<path fill="none" stroke="#c1c2c7" stroke-width="6" stroke-linecap="round" d="M353 206c0 34-40 22-46 50"/>`,
  ink: f => [['#3e3e40', 56], ['#323234', 132], ['#86868b', 208], ['#c1c2c7', 284]].map(([c, x], i) => R(x, 92, 60, 120, '#fbfcffcc', 10) + R(x + 6, [128, 146, 118, 158][i], 48, 212 - [128, 146, 118, 158][i] - 6, c, 6) + R(x + 20, 78, 20, 18, '#1d1d1e', 4) + `<path fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" d="M${x + 30} 80C${x + 30} 44 ${200 + (i - 1.5) * 12} 66 ${200 + (i - 1.5) * 12} 34"/>`).join('') + R(166, 20, 68, 20, '#1d1d1e', 5) + R(40, 220, 320, 14, f, 5),
  clone: f => [54, 236].map((x, i) => R(x, 84, 110, 144, i ? f : '#97989d', 10) + R(x + 14, 100, 82, 62, '#fff', 4) + R(x + 24, 112, 46, 7, '#2a2a2b') + R(x + 24, 126, 62, 5, '#bebfc4') + R(x + 24, 138, 54, 5, '#bebfc4') + [0, 1, 2, 3, 4].map(j => R(x + 22 + j * 14, 212, 9, 16, '#c1c2c7', 1)).join('')).join('')
    + `<path fill="none" stroke="#c1c2c7" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M178 156h42M206 140l16 16-16 16"/>` + R(54, 252, 292, 10, '#505053', 5) + R(54, 252, 190, 10, '#c1c2c7', 5),
  update: f => R(70, 52, 260, 170, '#1e1e1f', 10) + R(79, 61, 242, 146, '#fff', 3) + R(79, 61, 44, 146, f, 2) + R(140, 82, 110, 11, '#1e1e1f') + R(140, 104, 156, 6, '#c0c1c7') + R(140, 118, 128, 6, '#c0c1c7') + R(140, 156, 160, 14, '#e1e2e9', 7) + R(140, 156, 108, 14, f, 7) + R(140, 180, 60, 6, '#c0c1c7')
    + `<path fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M101 150v-32M89 129l12-12 12 12"/><path fill="#1e1e1f" d="M180 222h40l6 26h-52z"/>` + R(148, 246, 104, 9, '#1e1e1f', 4),
  hospital: f => R(44, 60, 196, 134, '#1e1e1f', 9) + R(52, 68, 180, 112, '#fff', 3) + R(52, 68, 180, 18, f, 2) + `<path fill="${f}" d="M82 102h16v14h14v16H98v14H82v-14H68v-16h14z"/><path fill="none" stroke="#323234" stroke-width="4" stroke-linejoin="round" d="M124 128h20l8-22 14 42 10-20h42"/>` + R(66, 158, 150, 7, '#d4d5db')
    + `<path fill="#1e1e1f" d="M124 194h36l6 30h-48z"/>` + R(100, 222, 84, 8, '#1e1e1f', 4) + R(272, 100, 74, 60, '#fff', 2) + R(282, 112, 40, 5, '#c0c1c7') + R(282, 124, 54, 5, '#c0c1c7') + R(256, 142, 106, 62, '#f5f6fd', 9) + R(256, 178, 106, 26, '#bebfc5', 9) + R(270, 190, 78, 40, '#fff', 2) + R(280, 204, 48, 5, f) + R(280, 215, 58, 5, '#c0c1c7') + `<circle cx="346" cy="158" r="5" fill="#6e6f72"/>` + R(30, 230, 340, 6, '#afb0b6', 3),
  network: f => `<g class="wifi" fill="none" stroke="${f}" stroke-width="13" stroke-linecap="round"><path d="M136 88a92 92 0 0 1 128 0M160 114a58 58 0 0 1 80 0"/></g><circle cx="200" cy="140" r="11" fill="${f}"/><g class="cable" fill="none" stroke-width="7" stroke-linecap="round"><path stroke="#c1c2c7" d="M107 206C107 262 60 250 48 310"/><path stroke="#86868b" d="M155 206C155 260 128 262 124 310"/><path stroke="${f}" d="M203 206C203 262 244 262 250 310"/><path stroke="#fff" d="M251 206C251 256 330 250 338 310"/></g><g class="flow" fill="none" stroke-width="3" stroke-linecap="round"><path stroke="#fff" d="M107 206C107 262 60 250 48 310"/><path stroke="#fff" d="M155 206C155 260 128 262 124 310"/><path stroke="#fff" d="M203 206C203 262 244 262 250 310"/><path stroke="#fff" d="M251 206C251 256 330 250 338 310"/></g>`
    + R(56, 168, 288, 58, '#f1f2fa', 8) + R(56, 212, 288, 14, '#bebfc4', 7) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => R(74 + i * 24, 184, 18, 18, '#2a2a2b', 3)).join('') + [107, 155, 203, 251].map(x => R(x - 9, 184, 18, 26, '#97989d', 3)).join('') + [0, 1, 2].map(i => `<circle class="led" cx="${290 + i * 16}" cy="193" r="5" fill="${i == 2 ? '#c1c2c7' : '#6e6f72'}"/>`).join(''),
  court: f => `<path fill="${f}" d="M60 116L200 44L340 116Z"/><path fill="#4a4a4c" d="M200 44L340 116H262Z"/><circle cx="200" cy="90" r="13" fill="#ecedf4"/>` + R(68, 116, 264, 16, '#ecedf4', 0) + [84, 136, 188, 240, 292].map(x => R(x, 132, 24, 92, '#ecedf4', 0) + R(x + 16, 132, 8, 92, '#b9babf', 0)).join('') + R(60, 224, 280, 13, '#ecedf4', 0) + R(46, 237, 308, 13, '#b9babf', 0)
    + R(140, 158, 120, 78, '#1d1d1e', 7) + R(147, 165, 106, 60, '#323234', 3) + `<path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M182 196l13 13 25-28"/>` + R(124, 236, 152, 9, '#3b3b3d', 4),
  desk: f => R(66, 70, 82, 158, '#1d1d1e', 8) + R(76, 82, 62, 12, '#3b3b3d') + R(76, 100, 62, 12, '#3b3b3d') + `<circle cx="107" cy="140" r="11" fill="${f}"/>` + [0, 1, 2, 3].map(i => R(82, 172 + i * 11, 50, 5, '#3b3b3d')).join('') + R(170, 70, 172, 118, '#1d1d1e', 8) + R(178, 78, 156, 100, '#fff', 3)
    + [0, 1, 2].map(i => `<circle cx="198" cy="${100 + i * 28}" r="9" fill="${i < 2 ? '#6e6f72' : f}"/>` + (i < 2 ? `<path d="M194 ${100 + i * 28}l3 4 6-8" fill="none" stroke="#fff" stroke-width="2.5"/>` : '') + R(216, 96 + i * 28, [96, 74, 86][i], 8, '#d1d2d9')).join('') + `<path fill="#1d1d1e" d="M242 188h28l5 24h-38z"/>` + R(170, 212, 144, 16, '#f2f3fa', 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => R(177 + i * 15, 216, 10, 7, '#b5b5bb', 2)).join('') + R(324, 211, 20, 17, '#f2f3fa', 8) + R(40, 228, 320, 7, '#222223', 3)
};
const art = p => `<span class="art" style="background:${esc(p.bg)}">${p.image ? `<img src="${esc(p.image)}" alt="" style="object-position:${esc(p.pos || 'center')}">` : `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${draw[p.art](esc(p.fg))}</svg>`}</span>`;

/* ---------- ใส่เนื้อหา ---------- */
document.title = `${S.name} IT Support`;
$$('[data-t=name]').forEach(e => e.textContent = S.name);
$('#place').innerHTML = S.location.map(esc).join('<br>');
$('#role').innerHTML = S.role.map(esc).join('<br>');
$('#me').innerHTML = $('#ava').innerHTML = me;
$('#track').innerHTML = `<span>${esc(S.name)} —</span>`.repeat(4);
const words = window.Intl?.Segmenter ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(S.intro)].map(w => w.segment) : [S.intro];
$('#intro').innerHTML = words.map((w, i) => w.trim() ? `<span style="transition-delay:${i * 22}ms">${esc(w)}</span><wbr>` : ' ').join('');
$('#about1').textContent = S.about;
$('#list').innerHTML = S.jobs.map((p, i) => `<li><button data-i="${i}"><span class="th">${art(p)}</span><strong>${esc(p.place)}</strong><span>${esc(p.time)}</span></button></li>`).join('');
$('#serv').innerHTML = S.skills.map(([a, b, p]) => `<div>${p ? art(p) : ''}<h3>${esc(a)}</h3><ul>${b.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('');
$('#edu').innerHTML = S.education.map(([a, b, c, d]) => `<li><h3>${esc(b)}</h3><div><p>${esc(a)}</p><p>${esc(c)}</p>${d ? `<p>${esc(d)}</p>` : ''}</div></li>`).join('');
$$('.soc').forEach(e => e.innerHTML = !S.socials.length ? 'อุบลราชธานี ประเทศไทย' : S.socials.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(''));
const P = S.jobs, shot = (u, alt = '') => `<span class="art"><img src="${esc(u)}" alt="${esc(alt)}"></span>`;
$$('.row').forEach((r, i) => r.innerHTML = S.slides.slice(i * 4, i * 4 + 4).map(u => u.art ? art(u) : shot(u)).join(''));
$('#grid').innerHTML = S.works.map((w, i) => `<li><button data-i="${i}">${w.images[0] ? shot(w.images[0]) : art(w)}<strong>${esc(w.title)}</strong><span>${esc(w.type)}</span></button></li>`).join('');
$('#peek>div').innerHTML = P.map(art).join('');
$('#tel').hidden = !S.phone; $('#mail').textContent = S.email; $('#mail').href = 'mailto:' + S.email;
$('#tel').textContent = S.phone; $('#tel').href = 'tel:' + S.phone.replace(/[^\d+]/g, '');
const tick = () => $('#clock').textContent = new Date().toLocaleTimeString('th-TH', { timeZone: S.timezone, hour: '2-digit', minute: '2-digit' }) + ' น.';
tick(); setInterval(tick, 10000);

/* ---------- หน้าโหลดคำทักทาย ---------- */
if (!calm && !location.hash) {
  const l = document.createElement('div'); l.id = 'load'; l.setAttribute('aria-hidden', 'true'); l.textContent = S.hello[0]; document.body.append(l);
  S.hello.forEach((h, i) => setTimeout(() => l.textContent = h, i ? 450 + i * 140 : 0));
  setTimeout(() => l.classList.add('go'), 700 + S.hello.length * 140);
  setTimeout(() => l.remove(), 1800 + S.hello.length * 140);
}

/* ---------- เมนู ---------- */
const root = document.documentElement, burger = $('#burger'), menu = $('#menu');
const toggle = on => { root.classList.toggle('open', on); menu.inert = !on; burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'ปิดเมนู' : 'เปิดเมนู'); };
burger.onclick = () => toggle(!root.classList.contains('open'));
$('#shade').onclick = () => toggle(false);
menu.onclick = e => { if (e.target.closest("a")) toggle(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { toggle(false); burger.focus(); } });

/* ---------- รายละเอียดผลงาน ---------- */
const box = $('#case'), list = $('#list');
const show = (cover, title, text, rows, url, more = []) => {
  root.classList.remove('peek');
  $('#cart').innerHTML = cover; $('#ct').textContent = title; $('#cx').textContent = text;
  $('#case dl').innerHTML = rows.map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
  $('#cu').hidden = !url; if (url) $('#cu').href = url;
  $('#more').innerHTML = more.map((u, i) => `<img src="${esc(u)}" alt="${esc(title)} ภาพที่ ${i + 2}">`).join('');
  box.showModal(); box.scrollTop = 0;
};
list.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const p = P[b.dataset.i]; box.classList.toggle('wide', false); $('#cu').textContent = 'เปิดเว็บไซต์'; show(art(p), p.place, p.text, [['ตำแหน่ง', p.role], ['ระยะเวลา', p.time]], p.url);
};
$('#grid').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const w = S.works[b.dataset.i]; show(w.images[0] ? shot(w.images[0], w.title) : art(w), w.title, w.text, [['ประเภทงาน', w.type], ...(w.rows || [])], w.url, w.images.slice(1)); box.classList.toggle('wide', !!w.wide); $('#cu').textContent = w.link || 'เปิดเว็บไซต์';
};
$('#shut').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };

$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(S.email); $('#said').textContent = 'คัดลอกอีเมลแล้ว'; }
  catch { $('#said').textContent = 'คัดลอกไม่สำเร็จ อีเมลคือ ' + S.email; }
};

/* ---------- เมาส์: ภาพตัวอย่างและปุ่มแม่เหล็ก ---------- */
let mx = 0, my = 0, px = 0, py = 0, vx = 0, vy = 0;
if (mouse) {
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  list.addEventListener('pointerover', e => {
    const b = e.target.closest('button'); if (!b || innerWidth <= 760) return;
    if (!root.classList.contains('peek')) { px = vx = e.clientX; py = vy = e.clientY; }
    $('#peek>div').style.translate = `0 ${-330 * b.dataset.i}px`; root.classList.add('peek');
  });
  list.addEventListener('pointerleave', () => root.classList.remove('peek'));
  if (!calm) $$('[data-mag]').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), k = .3; el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * k}px,${(e.clientY - r.top - r.height / 2) * k}px)`; });
    el.addEventListener('pointerleave', () => { const from = el.style.transform; el.style.transform = ''; el.animate([{ transform: from }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.3,1.7,.5,1)' }); });
  });
}

/* ---------- การเคลื่อนไหวตามการเลื่อน ---------- */
const track = $('#track'), rows = $$('.row'), slides = $('.slides'), curve = $('.curve'), round = $('.curve i'), pic = $('#me');
let x = 0, dir = -1, last = scrollY, slide = 0, unit = 1, then = performance.now();
const size = () => unit = track.firstElementChild.getBoundingClientRect().width || 1;
size(); addEventListener('resize', size); document.fonts?.ready.then(size);
const frame = now => {
  const dt = Math.min(now - then, 50), y = scrollY, h = innerHeight; then = now;
  burger.classList.toggle('on', y > h * .6 || innerWidth <= 560 || root.classList.contains('open'));
  px += (mx - px) * .12; py += (my - py) * .12; vx += (mx - vx) * .22; vy += (my - vy) * .22;
  if (root.classList.contains('peek')) { $('#peek').style.transform = `translate(${px}px,${py}px)`; $('#view').style.transform = `translate(${vx}px,${vy}px)`; }
  if (!calm) {
    const d = y - last; if (Math.abs(d) > 1) dir = d > 0 ? -1 : 1;
    if (y < h * 1.2) { x += dir * dt * (.09 + Math.min(Math.abs(d), 60) * .006); x = ((x % unit) - unit) % unit; track.style.transform = `translateX(${x}px)`; pic.style.transform = `translateY(${y * .22}px)`; }
    const r = slides.getBoundingClientRect(), t = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h));
    slide += (t - slide) * .1; rows[0].style.transform = `translateX(${slide * -9}vw)`; rows[1].style.transform = `translateX(${slide * 9}vw)`;
    const c = curve.getBoundingClientRect(); round.style.transform = `scaleY(${1 - Math.max(0, Math.min(1, (h - c.top) / h)) * .75})`;
  }
  last = y; requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

const lead = $('#intro');
if (!calm && 'IntersectionObserver' in window) {
  lead.classList.add('wait');
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { lead.classList.remove('wait'); seen.disconnect(); } }, { threshold: .2 });
  seen.observe(lead);
}
}
