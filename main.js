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
    + [[0, 46, '#86868b', 70, '#fff'], [18, 62, f, 44, '#c1c2c7'], [36, 84, '#fff', 34, f], [36, 40, '#c1c2c7', 78, '#97989d'], [18, 54, f, 0, f], [0, 30, '#86868b', 0, f]].map(([x, a, c, b, d], i) => R(82, 95 + i * 21, 8, 7, '#5c5c5f', 3) + `<g class="type" style="--n:${i}">` + R(104 + x, 94 + i * 21, a, 9, c, 4) + (b ? R(112 + x + a, 94 + i * 21, b, 9, d, 4) : '') + '</g>').join('')
    + `<rect class="caret" x="140" y="198" width="3" height="11" fill="#fff" opacity="0"/><g class="tag">` + R(262, 158, 100, 84, '#fff', 14) + `<path fill="none" stroke="#1d1d1e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M292 184l-14 16 14 16M332 184l14 16-14 16M318 180l-12 40"/></g>`,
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
  // AI: ชิปที่มีตัวอักษร AI และแสงวิ่งช้า ๆ ตามเส้น
  ai: f => { const w = ['M148 118H96V74H52', 'M148 150H44', 'M148 182H96V226H52', 'M252 118H304V74H348', 'M252 150H356', 'M252 182H304V226H348', 'M176 98V44', 'M224 98V44', 'M176 202V256', 'M224 202V256'], l = c => w.map(d => `<path stroke="${c}" d="${d}"/>`).join('');
    return `<g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${l('#6e6f72')}</g><g class="flow slow" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${l('#fff')}</g>` + [[52, 74], [44, 150], [52, 226], [348, 74], [356, 150], [348, 226], [176, 44], [224, 44], [176, 256], [224, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${f}"/>`).join('')
      + R(142, 92, 116, 116, '#141415', 18) + R(154, 104, 92, 92, '#fff', 12) + `<path fill="none" stroke="#141415" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M168 176L188 124L208 176M175 160H201M229 124V176"/>`; },
  // ซ่อมคอม: เคสเปิดฝา พัดลมหมุน แรมเสียบลงช่อง ไขควงขันน็อต
  repair: f => { const fan = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3b3b3d"/><g class="fan">${[0, 90, 180, 270].map(a => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}q${r * .15} ${-r * .75} ${r * .72} ${-r * .5}q${-r * .1} ${r * .5} ${-r * .72} ${r * .5}" fill="${f}"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * .2}" fill="#fff"/></g>`;
    return R(40, 248, 320, 7, '#232325', 3) + R(72, 48, 206, 200, '#1d1d1e', 12) + R(84, 60, 182, 176, '#55585e', 5) + R(94, 70, 112, 122, '#2c2e32', 4) + R(214, 70, 42, 34, '#3b3b3d', 3) + [0, 1, 2].map(i => R(220, 77 + i * 8, 30, 3, '#86868b')).join('') + fan(130, 108, 27) + fan(235, 144, 20)
      + R(168, 118, 8, 50, '#1d1d1e', 2) + R(184, 118, 8, 50, '#1d1d1e', 2) + R(168, 100, 8, 62, '#c1c2c7', 2) + `<g class="ram">` + R(184, 100, 8, 62, '#fff', 2) + `</g>` + R(104, 150, 50, 7, '#86868b') + R(104, 164, 36, 7, '#6e6f72') + [0, 1, 2, 3].map(i => `<circle class="led" cx="${108 + i * 12}" cy="181" r="3" fill="#fff"/>`).join('')
      + R(94, 200, 78, 28, '#1d1d1e', 4) + R(102, 208, 40, 5, '#86868b') + R(102, 217, 28, 5, '#6e6f72') + `<circle cx="235" cy="209" r="10" fill="#c1c2c7"/><g class="screw"><path d="M229 209h12M235 203v12" stroke="#1d1d1e" stroke-width="3" stroke-linecap="round"/></g>`
      + `<g class="driver"><g transform="rotate(-52 235 209)">` + R(243, 206, 52, 6, '#d5d7da', 2) + R(293, 199, 60, 20, '#fff', 9) + R(305, 204, 40, 3, '#aeb0b6') + R(305, 211, 40, 3, '#aeb0b6') + `</g></g>`; },
  desk: f => R(66, 70, 82, 158, '#1d1d1e', 8) + R(76, 82, 62, 12, '#3b3b3d') + R(76, 100, 62, 12, '#3b3b3d') + `<circle cx="107" cy="140" r="11" fill="${f}"/>` + [0, 1, 2, 3].map(i => R(82, 172 + i * 11, 50, 5, '#3b3b3d')).join('') + R(170, 70, 172, 118, '#1d1d1e', 8) + R(178, 78, 156, 100, '#fff', 3)
    + [0, 1, 2].map(i => `<circle cx="198" cy="${100 + i * 28}" r="9" fill="${i < 2 ? '#6e6f72' : f}"/>` + (i < 2 ? `<path d="M194 ${100 + i * 28}l3 4 6-8" fill="none" stroke="#fff" stroke-width="2.5"/>` : '') + R(216, 96 + i * 28, [96, 74, 86][i], 8, '#d1d2d9')).join('') + `<path fill="#1d1d1e" d="M242 188h28l5 24h-38z"/>` + R(170, 212, 144, 16, '#f2f3fa', 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => R(177 + i * 15, 216, 10, 7, '#b5b5bb', 2)).join('') + R(324, 211, 20, 17, '#f2f3fa', 8) + R(40, 228, 320, 7, '#222223', 3)
};
const art = p => `<span class="art" style="background:${esc(p.bg)}">${p.image ? `<img src="${esc(p.image)}" alt="" style="object-position:${esc(p.pos || 'center')}">` : `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${draw[p.art](esc(p.fg))}</svg>`}</span>`;

/* ---------- เมนูและลิงก์ ---------- */
const page = document.body.dataset.page, P = S.jobs, W = S.works;
const menuItems = [['Home', 'index.html', 'home'], ['About', 'about.html', 'about'], ['Experience', 'experience.html', 'experience'], ['Projects', 'projects.html', 'projects'], ['Contact', 'contact.html', 'contact']];
const now = page === 'place' ? 'experience' : page;
const nav = extra => menuItems.map(([n, u, k]) => `<a href="${u}"${k === now ? ' aria-current="page"' : ''}${extra}>${n}</a>`).join('');
const placeUrl = p => `experience-${p.slug}.html`, workUrl = i => W.length > 1 ? `projects.html?w=${i + 1}` : 'projects.html';
const shot = (u, alt = '') => `<span class="art"><img src="${esc(u)}" alt="${esc(alt)}"></span>`;
const num = i => String(i + 1).padStart(2, '0');
const place = S.location[S.location.length - 1];

/* ---------- ชิ้นส่วนที่ใช้ซ้ำ ---------- */
const head = (title, lead = '') => `<section class="wrap page"><h1 class="title">${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</section>`;
const workGrid = () => `<ul id="grid">${W.map((w, i) => `<li><a href="${workUrl(i)}">${w.images[0] ? shot(w.images[0]) : art(w)}<strong>${esc(w.title)}</strong><span>${esc(w.type)}</span></a></li>`).join('')}</ul>`;
const meta = rows => `<dl class="meta">${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
const fact = (h, body) => `<div class="fact"><h2>${esc(h)}</h2>${body}</div>`;
const text = t => `<p>${esc(t)}</p>`;

/* ---------- เนื้อหาแต่ละหน้า ---------- */
const views = {
  home: () => `
<section id="home" class="hero">
  <div class="me" id="me">${me}</div>
  <div class="role"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 7v12H7"/></svg><p>${S.role.map(esc).join('<br>')}</p></div>
  <h1 class="big"><span class="sr">${esc(S.name)}</span><span id="track" aria-hidden="true">${`<span>${esc(S.name)} —</span>`.repeat(4)}</span></h1>
</section>
<section class="wrap intro"><p class="lead" id="intro"></p><div><p>${esc(S.about)}</p><a class="ball" href="about.html" data-mag><span>About me</span></a></div></section>
<ul class="wrap stats">${S.stats.map(([a, b, d]) => `<li><b>${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}</b><span>${esc(d)}</span></li>`).join('')}</ul>
<section class="wrap" id="work"><h2>ประสบการณ์ฝึกงาน</h2>
  <ul id="list">${P.map((p, i) => `<li><a href="${placeUrl(p)}" data-i="${i}"><span class="th">${art(p)}</span><strong>${esc(p.place)}</strong><span>${esc(p.time)}</span></a></li>`).join('')}</ul>
  <div class="more"><a class="pill" href="experience.html" data-mag>View all ↗</a></div></section>
<section class="wrap" id="works"><h2>ผลงานเด่น</h2>${workGrid()}</section>`,

  about: () => `${head('เกี่ยวกับผม', S.intro)}
<section class="wrap" id="school"><h2>ประวัติการศึกษา</h2><ul id="edu">${S.education.map(([a, b, c, d, now]) => `<li${now ? ' class="now"' : ''}><p class="lv">${esc(a)}${now ? `<span>${esc(now)}</span>` : ''}</p><h3>${esc(b)}</h3><p>${esc(c)}</p>${d ? `<p class="end">${esc(d)}</p>` : ''}</li>`).join('')}</ul></section>
<section class="wrap" id="goal"><h2>เป้าหมายอาชีพ</h2><div class="goal">${text(S.goal)}</div></section>
${S.journey ? `<section class="wrap" id="journey"><div class="side"><h2>เส้นทางอาชีพ</h2><p>ตั้งแต่ ปวส. จนถึงปัจจุบัน</p></div>
  <ol class="path">${S.journey.map(j => { const u = j.slug ? `experience-${j.slug}.html` : j.url; return `<li class="step${j.next ? ' future' : ''}"><p class="no">${esc(j.tag)}<span>${esc(j.when)}</span></p><h3>${u ? `<a href="${esc(u)}">${esc(j.title)} ↗</a>` : esc(j.title)}</h3><p>${esc(j.text)}</p></li>`; }).join('')}</ol></section>` : ''}
<section class="wrap" id="about"><h2>ทักษะความสามารถ</h2><div class="serv" id="serv">${S.skills.map(([a, b, p]) => `<div>${p ? art(p) : ''}<h3>${esc(a)}</h3><ul>${b.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section id="apps"><h2 class="wrap">โปรแกรมที่ใช้</h2>${S.apps.map(r => { const g = (hide = '') => `<ul class="group"${hide}>${r.map(([n, u]) => `<li><img src="${esc(u)}" alt=""><span>${esc(n)}</span></li>`).join('')}</ul>`; return `<div class="run"><div class="belt">${g()}${g(' aria-hidden="true"')}</div></div>`; }).join('')}</section>`,

  experience: () => `${head('ประสบการณ์ฝึกงาน', `ฝึกงานด้าน IT Support ${P.length} แห่ง ทั้งในโรงพยาบาลและศาล`)}
<section class="wrap exps">${P.map((p, i) => { const [n, unit] = p.time.split(' '); return `<a class="exp" href="${placeUrl(p)}" style="--i:${i}"><span class="photo"><img src="${esc(p.wide)}" alt=""${i ? ' loading="lazy"' : ''}></span>
  <div class="who"><span class="no">${num(i)} / ${num(P.length - 1)}</span><h2>${esc(p.place).replace('สรรพสิทธิ', 'สรรพ\u2060สิทธิ')}</h2><p class="job">${esc(p.role)}</p><p class="did">${esc(p.solved)}</p></div>
  <div class="foot"><p class="long"><b>${esc(n)}</b> ${esc(unit)}</p><span class="pill">ดูรายละเอียด ↗</span></div></a>`; }).join('')}</section>`,

  place: () => {
    const i = Math.max(0, P.findIndex(p => p.slug === document.body.dataset.slug)), p = P[i], n = P[(i + 1) % P.length];
    return `
<section class="wrap spot"><div class="blur" aria-hidden="true"><img src="${esc(p.wide)}" alt=""></div>
  <span class="no">${num(i)} / ${num(P.length - 1)}</span><h1 class="title">${esc(p.place)}</h1>
  ${meta([['ตำแหน่ง', p.role], ['ระยะเวลา', p.time]])}
  <div class="shot-big">${shot(p.wide, p.place)}</div></section>
<section class="wrap facts">${fact('หน้าที่รับผิดชอบ', text(p.text))}${p.solved ? fact('ปัญหาที่แก้ไข', text(p.solved)) : ''}${p.tools ? fact('เครื่องมือที่ใช้', `<ul class="chips">${p.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`) : ''}${p.learned ? fact('สิ่งที่ได้เรียนรู้', text(p.learned)) : ''}</section>
<a class="wrap next" href="${placeUrl(n)}">${art(n)}<span class="no">Next Experience ↗</span><b>${esc(n.place)}</b></a>`;
  },

  projects: () => {   // มีงานเดียว: เปิดหน้างานนั้นเลย   มีหลายงาน: แสดงหน้ารวม
    const k = +new URLSearchParams(location.search).get('w'), w = W.length === 1 ? W[0] : W[k - 1];
    if (!w) return `${head('ผลงาน')}<section class="wrap" id="works">${workGrid()}</section>`;
    const [first, ...rest] = w.rows || [];
    return `
<section class="wrap spot"><h1 class="title">${esc(w.title)}</h1>${meta([['ประเภทงาน', w.type], ...(first ? [first] : [])])}
  <div class="shot-big${w.wide ? ' web' : ''}">${w.images[0] ? shot(w.images[0], w.title) : art(w)}</div></section>
<section class="wrap facts">${fact('ภาพรวม', text(w.text))}${rest.map(([a, b]) => fact(a, text(b))).join('')}</section>
${w.images.slice(1).map(u => `<div class="wrap shot-big">${shot(u, w.title)}</div>`).join('')}`;
  },

  contact: () => ''
};

/* ---------- ประกอบหน้า ---------- */
$('main').innerHTML = views[page]();
$('main').insertAdjacentHTML('beforebegin', `
<header class="top"><a class="logo" href="index.html" data-mag><span>©</span> <span>${esc(S.name)}</span></a><nav aria-label="เมนูหลัก">${nav(' data-mag')}</nav></header>
<button id="burger" class="burger" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="menu" data-mag><i></i><i></i></button>
<div id="shade"></div>
<aside id="menu" inert><p>Menu</p><nav aria-label="เมนูด้านข้าง">${nav('')}</nav><div>${esc(place)} ประเทศไทย</div></aside>`);
$('main').insertAdjacentHTML('afterend', `
<footer id="contact"><div class="wrap in">
  <h2><span class="ava"><img src="images/avatar.webp" alt="${esc(S.name)}"></span>พร้อมร่วมงาน<br>กับทีมของคุณ</h2>${page === 'contact' && S.ready ? `
  <dl class="ready">${S.ready.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
  ${page === 'contact' ? '' : '<div class="line"><button class="ball blue" id="copy" data-mag><span>คัดลอกอีเมล</span></button></div>'}
  <div class="pills">${page === 'contact' ? '<button class="pill main" id="copy" data-mag><span>คัดลอกอีเมล</span></button>' : ''}<a class="pill" href="mailto:${esc(S.email)}" data-mag>${esc(S.email)}</a>${S.phone ? `<a class="pill" href="tel:${esc(S.phone.replace(/[^\d+]/g, ''))}" data-mag>${esc(S.phone)}</a>` : ''}${S.line ? `<a class="pill" href="${esc(S.line)}" target="_blank" rel="noopener noreferrer" data-mag>LINE ↗</a>` : ''}${S.instagram ? `<a class="pill" href="https://www.instagram.com/${esc(S.instagram)}/" target="_blank" rel="noopener noreferrer" data-mag>Instagram ↗</a>` : ''}${S.resume ? `<a class="pill" href="${esc(S.resume)}" download data-mag>ดาวน์โหลด Resume ↓</a>` : ''}</div>
  <p id="said" role="status"></p>
  <div class="end"><p>เวลาท้องถิ่น<br><b id="clock"></b></p><div class="soc">${S.socials.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div><p>${esc(place)} ประเทศไทย</p></div>
</div></footer>
<div id="veil" aria-hidden="true"><span></span></div>`);
if (page === 'home') document.body.insertAdjacentHTML('beforeend', `<div id="peek" aria-hidden="true"><div>${P.map(art).join('')}</div></div><div id="view" aria-hidden="true">ดูเพิ่ม</div>`);

const lead = $('#intro');
if (lead) {
  const words = window.Intl?.Segmenter ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(S.intro)].map(w => w.segment) : [S.intro];
  lead.innerHTML = words.map((w, i) => w.trim() ? `<span style="transition-delay:${i * 22}ms">${esc(w)}</span><wbr>` : ' ').join('');
}
const tick = () => $('#clock').textContent = new Date().toLocaleTimeString('th-TH', { timeZone: S.timezone, hour: '2-digit', minute: '2-digit' }) + ' น.';
tick(); setInterval(tick, 10000);

/* ---------- ม่านเปลี่ยนหน้า และหน้าโหลดคำทักทาย (เฉพาะครั้งแรกที่เข้าเว็บ) ---------- */
const root = document.documentElement, veil = $('#veil'), store = { get: k => { try { return sessionStorage[k]; } catch { return ''; } }, set: (k, v) => { try { v ? sessionStorage[k] = v : sessionStorage.removeItem(k); } catch {} } };
const from = store.get('go'); store.set('go', '');
if (from && !calm) {
  veil.firstElementChild.textContent = from; veil.classList.add('on');
  requestAnimationFrame(() => { root.classList.remove('cover'); veil.classList.add('out'); });
  setTimeout(() => veil.classList.remove('on', 'out'), 1200);
} else {
  root.classList.remove('cover');
  if (page === 'home' && !calm && !store.get('hi')) {
    const l = document.createElement('div'); l.id = 'load'; l.setAttribute('aria-hidden', 'true'); l.textContent = S.hello[0]; document.body.append(l);
    S.hello.forEach((h, i) => setTimeout(() => l.textContent = h, i ? 450 + i * 140 : 0));
    setTimeout(() => l.classList.add('go'), 700 + S.hello.length * 140);
    setTimeout(() => l.remove(), 1800 + S.hello.length * 140);
  }
}
store.set('hi', '1');
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || calm || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download') || !/\.html(\?|$)/.test(a.getAttribute('href'))) return;
  e.preventDefault(); if (veil.classList.contains('in')) return;
  const file = a.getAttribute('href'), p = P.find(p => placeUrl(p) === file), m = menuItems.find(x => file.startsWith(x[1]));
  const name = p ? p.place : m ? m[0] : S.name;
  veil.firstElementChild.textContent = name; veil.classList.add('in'); store.set('go', name);
  setTimeout(() => location.href = file, 780);
});
addEventListener('pageshow', e => { if (e.persisted) { veil.className = ''; root.classList.remove('cover', 'open'); store.set('go', ''); } });   // กดย้อนกลับ

/* ---------- เมนู ---------- */
const burger = $('#burger'), menu = $('#menu');
const toggle = on => { root.classList.toggle('open', on); menu.inert = !on; burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'ปิดเมนู' : 'เปิดเมนู'); };
burger.onclick = () => toggle(!root.classList.contains('open'));
$('#shade').onclick = () => toggle(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { toggle(false); burger.focus(); } });

$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(S.email); $('#said').textContent = 'คัดลอกอีเมลแล้ว'; }
  catch { $('#said').textContent = 'คัดลอกไม่สำเร็จ อีเมลคือ ' + S.email; }
};

/* ---------- เมาส์: ภาพตัวอย่างและปุ่มแม่เหล็ก ---------- */
const list = $('#list');
let mx = 0, my = 0, px = 0, py = 0, vx = 0, vy = 0;
if (mouse) {
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  if (list) {
    list.addEventListener('pointerover', e => {
      const b = e.target.closest('a'); if (!b || innerWidth <= 760) return;
      if (!root.classList.contains('peek')) { px = vx = e.clientX; py = vy = e.clientY; }
      $('#peek>div').style.translate = `0 ${-330 * b.dataset.i}px`; root.classList.add('peek');
    });
    list.addEventListener('pointerleave', () => root.classList.remove('peek'));
  }
  if (!calm) $$('[data-mag]').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), k = .3; el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * k}px,${(e.clientY - r.top - r.height / 2) * k}px)`; });
    el.addEventListener('pointerleave', () => { const old = el.style.transform; el.style.transform = ''; el.animate([{ transform: old }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.3,1.7,.5,1)' }); });
  });
}

/* ---------- การเคลื่อนไหวตามการเลื่อน ---------- */
const track = $('#track'), pic = $('#me');
let x = 0, dir = -1, last = scrollY, unit = 1, then = performance.now();
const size = () => { if (track) unit = track.firstElementChild.getBoundingClientRect().width || 1; };
size(); addEventListener('resize', size); document.fonts?.ready.then(size);
const frame = now => {
  const dt = Math.min(now - then, 50), y = scrollY, h = innerHeight; then = now;
  burger.classList.toggle('on', y > h * .6 || innerWidth <= 560 || root.classList.contains('open'));
  px += (mx - px) * .12; py += (my - py) * .12; vx += (mx - vx) * .22; vy += (my - vy) * .22;
  if (root.classList.contains('peek')) { $('#peek').style.transform = `translate(${px}px,${py}px)`; $('#view').style.transform = `translate(${vx}px,${vy}px)`; }
  if (!calm) {
    const d = y - last; if (Math.abs(d) > 1) dir = d > 0 ? -1 : 1;
    if (track && y < h * 1.2) { x += dir * dt * (.09 + Math.min(Math.abs(d), 60) * .006); x = ((x % unit) - unit) % unit; track.style.transform = `translateX(${x}px)`; pic.style.transform = `translateY(${y * .22}px)`; }
  }
  last = y; requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

if (lead && !calm && 'IntersectionObserver' in window) {
  lead.classList.add('wait');
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { lead.classList.remove('wait'); seen.disconnect(); } }, { threshold: .2 });
  seen.observe(lead);
}
}
