// ลูกเล่นและการเคลื่อนไหวทั้งหมดของเว็บ (ลบไฟล์นี้ออก เว็บก็ยังใช้งานได้ปกติ)
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement, mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
root.classList.add('motion');
const wait = $('#load') ? 700 + SITE.hello.length * 140 : $('#veil.on') ? 650 : 0; root.style.setProperty('--wait', wait + 'ms');

/* ---------- 1. ผ้าซาตินพลิ้วตามเมาส์ (WebGL) ถ้าเครื่องไม่รองรับจะเห็นภาพผ้านิ่งแทน ---------- */
const hero = $('.hero'), cloth = document.createElement('div'); cloth.id = 'cloth';
const canvas = document.createElement('canvas'); cloth.append(canvas);
let mx = mouse ? .5 : -5, my = mouse ? .4 : -5, sx = mx, sy = my, push = 0, draw = null;   // จอสัมผัสไม่มีเมาส์ จึงย้ายจุดแสงออกนอกจอ
const vert = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const frag = `precision highp float;varying vec2 v;uniform sampler2D t;uniform float s,k;uniform vec2 r,m;
void main(){
  vec2 p=vec2(v.x,1.-v.y),q=p*vec2(r.x/r.y,1.);
  vec2 w=vec2(sin(q.y*4.2+s*.55+sin(q.x*2.6-s*.32)*1.3),sin(q.x*3.6-s*.45+sin(q.y*3.1+s*.28)*1.4));   // คลื่นผ้า
  vec2 d=q-m*vec2(r.x/r.y,1.);float g=exp(-dot(d,d)*9.);                                              // แรงกดจากเมาส์
  vec2 u=p+w*.022-d*g*.30*k;
  float a=r.x/r.y,b=1.6;vec2 c=a>b?vec2(1.,b/a):vec2(a/b,1.);                                         // ตัดภาพให้เต็มจอ
  vec3 o=texture2D(t,(u-.5)*c*.92+.5).rgb;
  o*=1.+.22*w.x*w.y+g*(.35+.5*k);o+=g*.018;
  gl_FragColor=vec4(o,1.);
}`;
const pic = new Image();
pic.onload = () => { try {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return;
  const pr = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic);
  for (const [n, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, x);
  const at = n => gl.getUniformLocation(pr, n), us = at('s'), uk = at('k'), ur = at('r'), um = at('m');
  let quality = 1, slow = 0, count = 0;
  const fit = () => { const w = hero.clientWidth, h = hero.clientHeight, z = Math.min(1, 1200 / Math.max(w, h)) * quality; canvas.width = w * z; canvas.height = h * z; gl.viewport(0, 0, canvas.width, canvas.height); };
  fit(); addEventListener('resize', fit); hero.prepend(cloth);
  canvas.addEventListener('webglcontextlost', () => { draw = null; cloth.remove(); });
  draw = (now, dt) => {
    // เครื่องช้า: ลดความละเอียดลงก่อน ถ้ายังช้าอีกให้หยุดผ้าไว้นิ่ง ๆ
    count++; if (dt > 30) slow++;
    if (count === 90) { if (slow > 45) { if (quality < .5) { draw = null; return; } quality *= .6; fit(); } count = slow = 0; }
    gl.uniform1f(us, now / 1000); gl.uniform1f(uk, push); gl.uniform2f(ur, canvas.width, canvas.height); gl.uniform2f(um, sx, sy); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
} catch (e) { draw = null; cloth.remove(); } };
if (hero) pic.src = 'images/satin.webp';

/* ---------- 2. หัวข้อ: แยกตัวอักษรให้ทยอยโผล่ ---------- */
const cut = (t, by) => window.Intl?.Segmenter ? [...new Intl.Segmenter('th', { granularity: by }).segment(t)].map(x => x.segment) : [t];
$$('main h2, h1.title, footer h2').forEach(h => {
  h.setAttribute('aria-label', h.textContent.trim()); let i = 0;
  [...h.childNodes].forEach(n => {
    if (n.nodeType !== 3 || !n.data.trim()) return;
    const f = document.createElement('span'); f.setAttribute('aria-hidden', 'true');
    f.append(...cut(n.data.trim(), 'word').map(word => {   // แยกเป็นคำก่อน เพื่อไม่ให้ตัดบรรทัดกลางคำ
      const w = document.createElement('span'); w.className = 'wd';
      w.append(...cut(word, 'grapheme').map(c => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = c; return s; })); return w;
    }));
    n.replaceWith(f);
  });
  h.classList.add('rise');
});

/* ---------- 3. เนื้อหาโผล่เมื่อเลื่อนถึง ---------- */
$$('#list>li, #edu>li, .stats>li, .fact, .goal').forEach((e, i) => { e.classList.add('up'); e.style.setProperty('--i', i % 4); });
$$('#serv>div, #grid>li, .exp, .shot-big').forEach((e, i) => { e.classList.add('card'); e.style.setProperty('--i', i % 2); });
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
setTimeout(() => $$('.rise, .up, .card').forEach(e => seen.observe(e)), wait);
const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)));
$$('.card, .slides').forEach(e => live.observe(e));

/* ---------- 4. การ์ดเอียง 3 มิติ และแสงวิ่งตามเมาส์ ---------- */
if (mouse) $$('.card .art').forEach(a => {
  a.addEventListener('pointermove', e => {
    const r = a.parentElement.getBoundingClientRect(), x = (e.clientX - r.left) / a.offsetWidth, y = (e.clientY - a.getBoundingClientRect().top) / a.offsetHeight;
    a.style.transform = `perspective(1100px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 9}deg)`;
    a.style.setProperty('--x', x * 100 + '%'); a.style.setProperty('--y', y * 100 + '%');
  });
  a.addEventListener('pointerleave', () => a.style.transform = '');
});

/* ---------- 5. แสงตามเมาส์ เส้นบอกระยะเลื่อน และความเอียงของชื่อ ---------- */
const bar = document.createElement('i'), glow = document.createElement('i'); bar.id = 'bar'; glow.id = 'glow'; document.body.append(bar); if (mouse) document.body.append(glow);
const path = $('.path'), steps = $$('.step');
const face = $('#me img'), track = $('#track');
let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, last = scrollY, skew = 0, then = performance.now();
if (mouse) addEventListener('pointermove', e => {
  push = Math.min(1, push + Math.hypot(e.movementX, e.movementY) * .006);
  tx = e.clientX; ty = e.clientY; if (!hero) return; const r = hero.getBoundingClientRect(); mx = (tx - r.left) / r.width; my = (ty - r.top) / r.height;
}, { passive: true });
const frame = now => {
  const dt = now - then, y = scrollY, top = hero && y < hero.offsetHeight; then = now;
  sx += (mx - sx) * .06; sy += (my - sy) * .06; push *= .975;
  if (top) {
    if (draw) draw(now, dt);
    skew += (Math.max(-9, Math.min(9, (y - last) * -.35)) - skew) * .12; track.style.setProperty('--skew', skew.toFixed(2) + 'deg');
    if (mouse) face.style.translate = `${(.5 - sx) * 22}px ${(.5 - sy) * 8}px`;
  }
  if (mouse) { gx += (tx - gx) * .09; gy += (ty - gy) * .09; glow.style.transform = `translate(${gx}px,${gy}px)`; }
  if (path) {   // เส้น Career Journey วิ่งตามการเลื่อน จุดที่ผ่านแล้วจะสว่าง
    const r = path.getBoundingClientRect(), at = innerHeight * .62 - r.top;
    path.style.setProperty('--p', Math.max(0, Math.min(1, at / r.height)));
    steps.forEach(s => s.classList.toggle('on', s.offsetTop + 14 < at));
  }
  bar.style.transform = `scaleX(${y / Math.max(1, root.scrollHeight - innerHeight)})`;
  last = y; requestAnimationFrame(frame);
};
requestAnimationFrame(frame);
}
