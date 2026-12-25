/* 公共交互：导航高亮 / 侧栏展开 / 返回顶部 */
(function () {
  var path = location.pathname.split('/').pop() || 'index.html';
  var page = path.replace('.html', '');

  // 主导航高亮
  document.querySelectorAll('.nav>li').forEach(function (li) {
    var href = li.querySelector('a').getAttribute('href') || '';
    var p = href.replace('.html', '');
    if (p === page || (page === 'index' && p === 'index')) li.classList.add('on');
    // 二级页命中：高亮父级
    if (p !== 'index' && page.indexOf(p) === 0) li.classList.add('on');
  });

  // 侧栏：按当前文件展开对应分组
  var cur = path;
  document.querySelectorAll('.side-nav ul li').forEach(function (li) {
    var links = li.querySelectorAll('a');
    var hit = false;
    links.forEach(function (a) {
      if ((a.getAttribute('href') || '') === cur) hit = true;
    });
    if (hit) li.classList.add('on');
  });

  // 移动端菜单
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (btn) btn.addEventListener('click', function () { nav.classList.toggle('on'); });

  // 返回顶部
  var top = document.querySelector('.top');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) top.classList.add('on'); else top.classList.remove('on');
  });
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // 在线留言：通过 FormSubmit 异步转发到指定邮箱
  var f = document.querySelector('#msgForm');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = document.querySelector('#submitBtn');
    var msg = document.querySelector('#formMsg');
    var email = (f.getAttribute('data-email') || '').trim();
    var replyto = f.querySelector('#replyto');
    var mailInput = f.querySelector('input[name="邮箱"]');

    if (!email) {
      if (msg) { msg.textContent = '收件邮箱未配置'; msg.style.color = '#c0392b'; }
      return;
    }
    // 把访客邮箱设为回信地址，方便直接回复
    if (replyto) replyto.value = (mailInput && mailInput.value.trim()) || '未填写';

    if (btn) { btn.disabled = true; btn.textContent = '提交中…'; }
    if (msg) { msg.textContent = ''; }

    fetch('https://formsubmit.co/ajax/' + encodeURIComponent(email), {
      method: 'POST',
      body: new FormData(f),
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, data: d }; });
    }).then(function (res) {
      var success = String(res.data && res.data.success) === 'true';
      if (!success) throw new Error(res.data && res.data.message ? res.data.message : '提交失败');
      if (msg) { msg.textContent = '提交成功，我们会尽快与您联系！'; msg.style.color = '#1f8a4c'; }
      f.reset();
    }).catch(function (err) {
      if (msg) {
        msg.textContent = '提交失败：' + (err.message || '网络异常') + '，请稍后重试或直接致电 181 3878 5176。';
        msg.style.color = '#c0392b';
      }
    }).finally(function () {
      if (btn) { btn.disabled = false; btn.textContent = '提交留言'; }
    });
  });
})();
