/*========================================================*/
/* mixpanel 追蹤碼
/*========================================================*/
(function (e, a) {
  if (!a.__SV) {
    var b = window; try { var c, l, i, j = b.location, g = j.hash; c = function (a, b) { return (l = a.match(RegExp(b + "=([^&]*)"))) ? l[1] : null }; g && c(g, "state") && (i = JSON.parse(decodeURIComponent(c(g, "state"))), "mpeditor" === i.action && (b.sessionStorage.setItem("_mpcehash", g), history.replaceState(i.desiredHash || "", e.title, j.pathname + j.search))) } catch (m) { } var k, h; window.mixpanel = a; a._i = []; a.init = function (b, c, f) {
      function e(b, a) {
        var c = a.split("."); 2 == c.length && (b = b[c[0]], a = c[1]); b[a] = function () {
          b.push([a].concat(Array.prototype.slice.call(arguments,
            0)))
        }
      } var d = a; "undefined" !== typeof f ? d = a[f] = [] : f = "mixpanel"; d.people = d.people || []; d.toString = function (b) { var a = "mixpanel"; "mixpanel" !== f && (a += "." + f); b || (a += " (stub)"); return a }; d.people.toString = function () { return d.toString(1) + ".people (stub)" }; k = "disable time_event track track_pageview track_links track_forms register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user".split(" ");
      for (h = 0; h < k.length; h++)e(d, k[h]); a._i.push([b, c, f])
    }; a.__SV = 1.2; b = e.createElement("script"); b.type = "text/javascript"; b.async = !0; b.src = "undefined" !== typeof MIXPANEL_CUSTOM_LIB_URL ? MIXPANEL_CUSTOM_LIB_URL : "file:" === e.location.protocol && "//cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js".match(/^\/\//) ? "https://cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js" : "//cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js"; c = e.getElementsByTagName("script")[0]; c.parentNode.insertBefore(b, c)
  }
})(document, window.mixpanel || []);
mixpanel.init("7996bbeed5a57277a757f73345b0c84a");


/*========================================================*/
/* 事件追蹤
/*========================================================*/
window.addEventListener('load', function(e){

  /*========================================================*/
  /* 頁面共用的事件追蹤
  /*========================================================*/
  var bodyEl = document.querySelector('body');
  bodyEl.addEventListener('click', function (e) {
    var className = e.srcElement.className;
    switch (className) {
      case 'nav-link': 
        mixpanel.track('navi-link');        // 追蹤 navi 點擊
        break;
      case 'icon-github':
        mixpanel.track('footer-github');    // 追蹤 footer 點擊
        break;
      case 'icon-codepen':
        mixpanel.track('footer-codepen');
        break;
      case 'icon-mail':
        mixpanel.track('footer-mail');
        break;
    }
  }, false);


  /*========================================================*/
  /* 追蹤 index works item 點擊
  /*========================================================*/
  if (document.querySelector('.work')){
    var indexWorks = document.querySelector('.work');
    indexWorks.addEventListener('click', function (e) {
      var classList = e.target.classList;
      for (let i = 0; i < classList.length; i++) {
        var className = classList[i];
        switch (className) {
          case 'work-list-item':
            mixpanel.track('index-work-link');
            break;
          case 'title':
            mixpanel.track('index-work-link');
            break;
          case 'subtitle':
            mixpanel.track('index-work-link');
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
            mixpanel.track('detail-out-link');
            break;
          case 'icon-work-link':
            mixpanel.track('detail-out-link');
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
            mixpanel.track('form-name');
            break;
          case 'form-phone':
            mixpanel.track('form-phone');
            break;
          case 'form-email':
            mixpanel.track('form-email');
            break;
          case 'form-message':
            mixpanel.track('form-message');
            break;
          case 'btn-submit':
            mixpanel.track('form-submit');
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
    worksListPage.addEventListener('click',function(e){
      var targetPath = targetElPath(e, 'A');                   // 回傳一陣列
      for (let i = 0; i < targetPath.length; i++){
        if (targetPath[i].className === 'listOutlink'){        // 樹狀上有外連結元件
          var workName = targetPath[i].dataset.work;
          mixpanel.track(workName);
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

}, false);  // End window.addEventListener()