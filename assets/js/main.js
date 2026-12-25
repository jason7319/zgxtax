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

  // 简单表单提示
  var f = document.querySelector('#msgForm');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('提交成功！我们会尽快与您联系。\n（演示页面，实际部署时需对接后端接口）');
    f.reset();
  });
})();
