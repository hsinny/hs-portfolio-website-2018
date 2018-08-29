/*========================================================*/
/* 頁面共用的事件追蹤
/*========================================================*/
var bodyEl = document.querySelector('body');
bodyEl.addEventListener('click', function (e) {
  var className = e.srcElement.className;
  switch (className) {
    case 'nav-link':                  // 追蹤 navi 點擊
      gtag('event', '導覽列選單' , {   // 事件名稱
        'event_category': '觀看其他頁面',  // 事件類別(似資料夾管理)
        'event_label': '選單連結',
        'value': 0
      });
      break;
    case 'icon-github':               // 追蹤 footer 點擊
      gtag('event', 'footer-link', {     
        'event_category': '點擊連結',    
        'event_label': 'github',
        'value': 0
      });
      break;
    case 'icon-codepen':
      gtag('event', 'footer-link', {
        'event_category': '點擊連結',
        'event_label': 'codepen',
        'value': 0
      });
      break;
    case 'icon-mail':
      gtag('event', 'footer-link', {
        'event_category': '點擊連結',
        'event_label': 'mail',
        'value': 0
      });
      break;
  }
}, false);


/*========================================================*/
/* 追蹤 index works item 點擊
/*========================================================*/
if (document.querySelector('.work')) {
  var indexWorks = document.querySelector('.work');
  indexWorks.addEventListener('click', function (e) {
    var classList = e.target.classList;
    for (let i = 0; i < classList.length; i++) {
      var className = classList[i];
      switch (className) {
        case 'work-list-item':
          gtag('event', '首頁精選作品', {
            'event_category': '觀看作品',
            'event_label': '點擊圖片',
            'value': 0
          });
          break;
        case 'title':
          gtag('event', '首頁精選作品', {
            'event_category': '觀看作品',
            'event_label': '標題',
            'value': 0
          });
          break;
        case 'subtitle':
          gtag('event', '首頁精選作品', {
            'event_category': '觀看作品',
            'event_label': '副標題',
            'value': 0
          });
          break;
      }
    }
  }, false);
}


/*========================================================*/
/* 追蹤 work detail outlink  點擊
/*========================================================*/
if (document.querySelector('.detail-header-linkGroup')) {
  var workoutLink = document.querySelector('.detail-header-linkGroup');
  workoutLink.addEventListener('click', function (e) {
    var classList = e.target.classList;
    for (let i = 0; i < classList.length; i++) {
      var className = classList[i];
      switch (className) {
        case 'detail-header-link':
          gtag('event', '作品明細頁', {
            'event_category': '觀看作品',
            'event_label': '站外連結',
            'value': 0
          });
          break;
        case 'icon-work-link':
          gtag('event', '作品明細頁', {
            'event_category': '觀看作品',
            'event_label': '站外連結',
            'value': 0
          });
          break;
      }
    }
  }, false);
}


/*========================================================*/
/* 追蹤表單
/*========================================================*/
if (document.querySelector('form')) {
  var form = document.querySelector('form');
  form.addEventListener('click', function (e) {
    var classList = e.target.classList;
    for (let i = 0; i < classList.length; i++) {
      var className = classList[i];
      switch (className) {
        case 'form-name':
          gtag('event', '表單', {
            'event_category': '填寫表單',
            'event_label': '姓名',
            'value': 10
          });
          break;
        case 'form-phone':
          gtag('event', '表單', {
            'event_category': '填寫表單',
            'event_label': '電話',
            'value': 10
          });
          break;
        case 'form-email':
          gtag('event', '表單', {
            'event_category': '填寫表單',
            'event_label': '信箱',
            'value': 10
          });
          break;
        case 'form-message':
          gtag('event', '表單', {
            'event_category': '填寫表單',
            'event_label': '留言',
            'value': 10
          });
          break;
        case 'btn-submit':
          gtag('event', '表單', {
            'event_category': '填寫表單',
            'event_label': '送出表單',
            'value': 30
          });
          break;
      }
    }
  }, false);
}


/*========================================================*/
/* 追蹤 works list outlink 點擊
/*========================================================*/
if (document.querySelector('.works')) {
  var worksListPage = document.querySelector('.works');
  worksListPage.addEventListener('click', function (e) {
    var targetPath = targetElPath(e, 'A');                   // 回傳一陣列
    for (let i = 0; i < targetPath.length; i++) {
      if (targetPath[i].className === 'listOutlink') {        // 樹狀上有外連結元件
        var workName = targetPath[i].dataset.work;
        gtag('event', '站外連結', {
          'event_category': '觀看作品',
          'event_label': workName,
          'value': 10
        });
        break;
      }
    }
  }, false);
}


/*===================================================================*/
/* 儲存點擊元件往上層的樹狀節點
/* MouseEvent.path
/* safari 無效， chrome 支援
/*===================================================================*/
function targetElPath(mouseEvent, nodeName) {     //  參數 nodeName 可用可不用，不用的話統一往上追溯到 window 節點

  var path = [];
  // 如果不支援 MouseEvent.path 
  if (!("path" in Event.prototype)) {

    var currentElem = mouseEvent.target;
    do {
      path.push(currentElem);
      currentElem = currentElem.parentElement;
    } while (currentElem.nodeName !== nodeName);  // 到傳入的節點( nodeName )結束不往上儲存
  } else {
    var path = mouseEvent.path;                   // .path 此元件的樹狀路徑，為一陣列，往上追溯到 window 節點 
  }
  return path;
}