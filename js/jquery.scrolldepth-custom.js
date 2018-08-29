jQuery.scrollDepth({
  // minHeight: 2000,    // 設定網頁大於某個高度時才追蹤。預設設置為”0″，表示追蹤所有頁面。
  elements: ['body'],    // 指定追蹤某個元素
  percentage: true,      // 滾動百分比跟踪
  userTiming: true,      // 用戶計時事件
  pixelDepth: true,      // 預設在傳送百分比事件的時候、也會同時傳送當下的pixel高度
  nonInteraction: true,
  eventHandler: function (data) {
    // custom events 
    // 滾動百分比跟踪
    var event = data.event;
    var percent = data.eventLabel;
    if (event === 'ScrollTiming') {
      var timer = data.eventTiming / 1000;
      switch (percent) {
        case '75%':
          mixpanel.track("viewPercent-75%");
          gtag('event', '瀏覽75%', {
            'event_category': '觀看作品',
            'event_label': timer,
            'value': 10
          });
          break;
        case '50%':
          mixpanel.track("viewPercent-50%");
          gtag('event', '瀏覽50%', {
            'event_category': '觀看作品',
            'event_label': timer,
            'value': 0
          });
          break;
        case '25%':
          mixpanel.track("viewPercent-25%");
          gtag('event', '瀏覽25%', {
            'event_category': '觀看作品',
            'event_label': timer,
            'value': 0
          });
          break;
      };
    };
  }
}
);