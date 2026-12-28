import 'remixicon/fonts/remixicon.css'
import './style.css'
import zhiming from './assets/images/zhiming.webp'
import pic_gongan from './assets/images/gongan.webp'
import links from './links.json'

var currentTime = new Date();
var year = currentTime.getFullYear();

var buttonLinks = links.map(function (link) {
  var content = link.logo
    ? '<img src="' + link.logo + '" alt="' + link.name + '">'
    : '<i class="' + link.icon + '" aria-hidden="true"></i>';
  var isExternal = /^https?:/.test(link.url);
  var attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
  return '<a href="' + link.url + '"' + attrs + ' role="button" class="fp-link-btn" title="' + link.title + '" aria-label="' + link.name + '">' + content + '</a>';
}).join('');

document.querySelector('#app').innerHTML = `
  <main class="page">
    <div class="page__hd">
      <div class="page__me" style="background-image:url('${zhiming}')" role="img" aria-label="闫芝明"></div>
      <h1 class="page__title">闫芝明</h1>
      <p class="page__desc">欢迎来到我的个人网站✨</p>
    </div>
    <div class="button-sp-area">
      <div class="fp-btn-group" role="group" aria-label="社交链接">
        ${buttonLinks}
      </div>
    </div>
  </main>

  <footer class="fp-footer">
    <div class="fp-footer__inner">
      <p class="fp-footer__links">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" class="fp-footer__link">皖ICP备2023011518号-1</a>
        <a href="https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=32050802011692" target="_blank" rel="noopener noreferrer" class="fp-footer__link">
          <img src="${pic_gongan}" alt="">
          <span>苏公网安备32050802011692号</span>
        </a>
      </p>
      <p class="fp-footer__text">Copyright&copy; 1999-${year} YANZHIMING.</p>
    </div>
  </footer>
`
