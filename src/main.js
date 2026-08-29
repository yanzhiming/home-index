import 'weui'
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
    : '<i class="' + link.icon + '"></i>';
  return '<a href="' + link.url + '" target="_blank" rel="noopener noreferrer" role="button" class="weui-btn weui-btn_mini weui-btn_default weui-wa-hotarea" title="' + link.title + '">' + content + '</a>';
}).join('');

document.querySelector('#app').innerHTML = `
  <div class="page">
    <div class="page__hd">
        <div class="page__me" style="background-image:url('${zhiming}')"></div>
        <h1 class="page__title">闫芝明</h1>
        <p class="page__desc">欢迎来到我的个人网站✨</p>
    </div>
    <div class="button-sp-area">
      ${buttonLinks}
    </div>
  </div>

  <div class="weui-footer weui-footer_fixed-bottom">
    <p class="weui-footer__links">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" class="weui-footer__link weui-wa-hotarea">皖ICP备2023011518号-1</a>
        <a href="https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=32050802011692" target="_blank" rel="noopener noreferrer" class="weui-footer__link weui-wa-hotarea">
            <img src="${pic_gongan}" alt="公安备案">
            <span>苏公网安备32050802011692号</span>
        </a>
    </p>
    <p class="weui-footer__text">Copyright&copy; 1999-${year} YANZHIMING.</p>
  </div>
`
