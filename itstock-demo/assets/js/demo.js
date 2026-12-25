// เดโมหน้าบ้าน: ไม่มีเซิร์ฟเวอร์และฐานข้อมูล จึงไม่บันทึกข้อมูลใด ๆ
(function () {
  var pill = document.createElement('div');
  pill.setAttribute('role', 'status');
  pill.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2000;max-width:calc(100vw - 32px);background:#1c1d20;color:#fff;padding:10px 16px;border-radius:8px;font-size:14px;line-height:1.6';
  var text = document.createElement('span'), back = document.createElement('a'), timer;
  var normal = 'เดโมหน้าบ้าน ข้อมูลสมมติ';
  text.textContent = normal;
  back.href = '../';
  back.textContent = 'กลับ Portfolio';
  back.style.cssText = 'color:#fff;margin-left:12px;text-decoration:underline';
  pill.appendChild(text); pill.appendChild(back);
  document.body.appendChild(pill);
  function say(m) {
    text.textContent = m;
    clearTimeout(timer);
    timer = setTimeout(function () { text.textContent = normal; }, 4000);
  }
  var off = 'ส่วนนี้ต้องใช้ระบบหลังบ้าน จึงไม่ทำงานในเดโม';
  function handle(form) {
    if (document.body.classList.contains('login-page')) { location.href = 'index.html'; return; }
    var box = form.querySelector('input[type=text],input[type=search]');
    var rows = document.querySelectorAll('main table tbody tr, .app-content table tbody tr');
    if (form.method === 'get' && box && rows.length) {
      var q = box.value.trim().toLowerCase(), n = 0;
      rows.forEach(function (r) {
        var hit = r.textContent.toLowerCase().indexOf(q) !== -1;
        r.style.display = hit ? '' : 'none';
        if (hit) n++;
      });
      say(q ? 'พบ ' + n + ' รายการในหน้านี้' : normal);
      return;
    }
    say(off);
  }
  document.addEventListener('submit', function (e) { e.preventDefault(); handle(e.target); }, true);
  HTMLFormElement.prototype.submit = function () { handle(this); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-demo]');
    if (a) { e.preventDefault(); say(off); }
  });
})();
