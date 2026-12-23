// 본문의 ```echarts 코드 블록을 그래프로 그린다. 블록이 있는 글에서만 불러온다.
(function () {
  if (window.__echartBlocks) return;
  window.__echartBlocks = true;

  var LIB = 'https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js';
  var FONT = '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "Malgun Gothic", sans-serif';

  var PAD_X = 8;

  function setHeight(el) {
    var mobile = el.clientWidth - PAD_X * 2 < 520;
    el.style.height = (mobile ? el.dataset.heightMobile : el.dataset.height) + 'px';
  }

  function draw(el) {
    var label = el.textContent;
    try {
      var option = JSON.parse(el.dataset.option);
      var base = option.baseOption || option;
      base.textStyle = Object.assign({ fontFamily: FONT }, base.textStyle);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) base.animation = false;
      el.textContent = '';
      // 본문과 구분되도록 얇은 테두리를 두른다. 높이는 테두리 안쪽(그래프) 기준이다.
      el.style.boxSizing = 'content-box';
      el.style.margin = '20px 0';
      el.style.padding = '14px ' + PAD_X + 'px 10px';
      el.style.border = '1px solid #cccccc';
      setHeight(el);
      var chart = echarts.init(el, null, { renderer: 'svg' });
      chart.setOption(option);
      new ResizeObserver(function () {
        setHeight(el);
        chart.resize();
      }).observe(el);
    } catch (error) {
      el.textContent = label; // 그리지 못하면 설명 글을 남긴다.
      console.error('echarts block:', error);
    }
  }

  function start() {
    var blocks = document.querySelectorAll('.echart-block');
    if (!blocks.length) return;
    var script = document.createElement('script');
    script.src = LIB;
    script.onload = function () { blocks.forEach(draw); };
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
