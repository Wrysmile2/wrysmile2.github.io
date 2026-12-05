(function () {
  function log(msg) {
    console.log('[sidebar-widgets]', msg);
  }

  function initWidgets() {
    const aside = document.querySelector('#aside-content');

    if (!aside) {
      log('未找到 #aside-content，500ms 后重试');
      setTimeout(initWidgets, 500);
      return;
    }

    log('找到侧边栏，开始插入卡片');

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const weekName = ['日', '一', '二', '三', '四', '五', '六'][now.getDay()];

    const startOfYear = new Date(year, 0, 1);
    const dayOfYear = Math.floor((now - startOfYear) / 86400000) + 1;
    const weekOfYear = Math.ceil((dayOfYear + startOfYear.getDay() + 1) / 7);

    const lunarText = '丙午马年 十月廿七';
    const sunrise = '07:20';
    const sunset = '16:49';

    const calendarCard = document.createElement('div');
    calendarCard.className = 'ww-card ww-calendar-card';
    calendarCard.innerHTML = `
      <div class="ww-calendar-header">
        <span>第${weekOfYear}周 周${weekName}</span>
        <span class="week-row">日 一 二 三 四 五 六</span>
      </div>
      <div class="ww-calendar-main">
        <div class="ww-calendar-day">${date}</div>
        <div class="ww-calendar-info">
          <div>${year}年${month}月 第${dayOfYear}天</div>
          <div class="lunar">${lunarText}</div>
        </div>
      </div>
      <div class="ww-calendar-sun">
        <span>☀ ${sunrise}</span>
        <span>🌙 ${sunset}</span>
      </div>
    `;

    const springDate = new Date('2027-02-06 00:00:00');
    const daysToSpring = Math.ceil((springDate - now) / 86400000);

    const daysInYear = ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) ? 366 : 365;
    const yearPct = (dayOfYear / daysInYear * 100).toFixed(2);

    const daysInMonth = new Date(year, month, 0).getDate();
    const monthPct = (date / daysInMonth * 100).toFixed(2);

    const dayIdx = now.getDay() === 0 ? 7 : now.getDay();
    const weekPct = (dayIdx / 7 * 100).toFixed(2);

    const progressCard = document.createElement('div');
    progressCard.className = 'ww-card ww-progress-card';
    progressCard.innerHTML = `
      <div class="spring-header">
        <span>距离春节</span>
        <span class="spring-tag">本年</span>
      </div>
      <div class="spring-main">
        <span class="spring-days">${daysToSpring}</span>
        <span class="spring-date">2027-02-06</span>
      </div>

      <div class="progress-item">
        <div class="progress-label"><span>本年</span><span>${yearPct}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${yearPct}%"></div></div>
      </div>
      <div class="progress-item">
        <div class="progress-label"><span>本月</span><span>${monthPct}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${monthPct}%"></div></div>
      </div>
      <div class="progress-item">
        <div class="progress-label"><span>本周</span><span>${weekPct}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${weekPct}%"></div></div>
      </div>
    `;

// 找到侧边栏里的所有直接子卡片
const allCards = Array.from(aside.children);

// 第1个装饰：取第1张卡片
const firstCard = allCards[0];

// 第2个装饰：取第2张卡片
const secondCard = allCards[1];

if (secondCard) {
  // 日历放到第2个装饰下面
  aside.insertBefore(calendarCard, secondCard.nextSibling);
  // 进度卡片放到日历下面
  aside.insertBefore(progressCard, calendarCard.nextSibling);
} else if (firstCard) {
  // 如果没有第2个装饰，就放到第1个装饰下面
  aside.insertBefore(calendarCard, firstCard.nextSibling);
  aside.insertBefore(progressCard, calendarCard.nextSibling);
} else {
  // 都没有，就放到最顶部
  aside.insertBefore(calendarCard, aside.firstChild);
  aside.insertBefore(progressCard, calendarCard.nextSibling);
}


    log('卡片插入成功');
  }

  function start() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initWidgets);
    } else {
      initWidgets();
    }

    if (window.pjax) {
      document.addEventListener('pjax:complete', initWidgets);
    }
  }

  start();
})();
