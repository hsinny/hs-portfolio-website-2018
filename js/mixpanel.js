window.addEventListener("load", function (c) {
  document.querySelector("body").addEventListener("click", function (a) { switch (a.srcElement.className) { case "nav-link": mixpanel.track("navi-link"); break; case "icon-github": mixpanel.track("footer-github"); break; case "icon-codepen": mixpanel.track("footer-codepen"); break; case "icon-mail": mixpanel.track("footer-mail") } }, !1); document.querySelector(".work") && document.querySelector(".work").addEventListener("click", function (a) {
    a = a.target.classList; for (var b = 0; b < a.length; b++)switch (a[b]) {
      case "work-list-item": mixpanel.track("index-work-link");
        break; case "title": mixpanel.track("index-work-link"); break; case "subtitle": mixpanel.track("index-work-link")
    }
  }, !1); document.querySelector(".detail-header-linkGroup") && document.querySelector(".detail-header-linkGroup").addEventListener("click", function (a) { a = a.target.classList; for (var b = 0; b < a.length; b++)switch (a[b]) { case "detail-header-link": mixpanel.track("detail-out-link"); break; case "icon-work-link": mixpanel.track("detail-out-link") } }, !1); document.querySelector("form") && document.querySelector("form").addEventListener("click",
    function (a) { a = a.target.classList; for (var b = 0; b < a.length; b++)switch (a[b]) { case "form-name": mixpanel.track("form-name"); break; case "form-phone": mixpanel.track("form-phone"); break; case "form-email": mixpanel.track("form-email"); break; case "form-message": mixpanel.track("form-message"); break; case "btn-submit": mixpanel.track("form-submit") } }, !1); document.querySelector(".works") && document.querySelector(".works").addEventListener("click", function (a) {
      var b = []; if ("path" in Event.prototype) b = a.path; else {
        a = a.target;
        do b.push(a), a = a.parentElement; while ("A" !== a.nodeName)
      } for (a = 0; a < b.length; a++)if ("listOutlink" === b[a].className) { mixpanel.track(b[a].dataset.work); break }
    }, !1)
}, !1);