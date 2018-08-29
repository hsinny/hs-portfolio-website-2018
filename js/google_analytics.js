var bodyEl = document.querySelector("body");
bodyEl.addEventListener("click", function (a) {
  switch (a.srcElement.className) {
    case "nav-link": gtag("event", "\u5c0e\u89bd\u5217\u9078\u55ae", { event_category: "\u89c0\u770b\u5176\u4ed6\u9801\u9762", event_label: "\u9078\u55ae\u9023\u7d50", value: 0 }); break; case "icon-github": gtag("event", "footer-link", { event_category: "\u9ede\u64ca\u9023\u7d50", event_label: "github", value: 0 }); break; case "icon-codepen": gtag("event", "footer-link", { event_category: "\u9ede\u64ca\u9023\u7d50", event_label: "codepen", value: 0 }); break;
    case "icon-mail": gtag("event", "footer-link", { event_category: "\u9ede\u64ca\u9023\u7d50", event_label: "mail", value: 0 })
  }
}, !1);
if (document.querySelector(".work")) {
  var indexWorks = document.querySelector(".work"); indexWorks.addEventListener("click", function (a) {
    a = a.target.classList; for (var b = 0; b < a.length; b++)switch (a[b]) {
      case "work-list-item": gtag("event", "\u9996\u9801\u7cbe\u9078\u4f5c\u54c1", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: "\u9ede\u64ca\u5716\u7247", value: 0 }); break; case "title": gtag("event", "\u9996\u9801\u7cbe\u9078\u4f5c\u54c1", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: "\u6a19\u984c", value: 0 });
        break; case "subtitle": gtag("event", "\u9996\u9801\u7cbe\u9078\u4f5c\u54c1", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: "\u526f\u6a19\u984c", value: 0 })
    }
  }, !1)
}
if (document.querySelector(".detail-header-linkGroup")) {
  var workoutLink = document.querySelector(".detail-header-linkGroup"); workoutLink.addEventListener("click", function (a) {
    a = a.target.classList; for (var b = 0; b < a.length; b++)switch (a[b]) {
      case "detail-header-link": gtag("event", "\u4f5c\u54c1\u660e\u7d30\u9801", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: "\u7ad9\u5916\u9023\u7d50", value: 0 }); break; case "icon-work-link": gtag("event", "\u4f5c\u54c1\u660e\u7d30\u9801", {
        event_category: "\u89c0\u770b\u4f5c\u54c1",
        event_label: "\u7ad9\u5916\u9023\u7d50", value: 0
      })
    }
  }, !1)
}
if (document.querySelector("form")) {
  var form = document.querySelector("form"); form.addEventListener("click", function (a) {
    a = a.target.classList; for (var b = 0; b < a.length; b++)switch (a[b]) {
      case "form-name": gtag("event", "\u8868\u55ae", { event_category: "\u586b\u5beb\u8868\u55ae", event_label: "\u59d3\u540d", value: 10 }); break; case "form-phone": gtag("event", "\u8868\u55ae", { event_category: "\u586b\u5beb\u8868\u55ae", event_label: "\u96fb\u8a71", value: 10 }); break; case "form-email": gtag("event", "\u8868\u55ae", {
        event_category: "\u586b\u5beb\u8868\u55ae",
        event_label: "\u4fe1\u7bb1", value: 10
      }); break; case "form-message": gtag("event", "\u8868\u55ae", { event_category: "\u586b\u5beb\u8868\u55ae", event_label: "\u7559\u8a00", value: 10 }); break; case "btn-submit": gtag("event", "\u8868\u55ae", { event_category: "\u586b\u5beb\u8868\u55ae", event_label: "\u9001\u51fa\u8868\u55ae", value: 30 })
    }
  }, !1)
}
if (document.querySelector(".works")) { var worksListPage = document.querySelector(".works"); worksListPage.addEventListener("click", function (a) { a = targetElPath(a, "A"); for (var b = 0; b < a.length; b++)if ("listOutlink" === a[b].className) { gtag("event", "\u7ad9\u5916\u9023\u7d50", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: a[b].dataset.work, value: 10 }); break } }, !1) }
function targetElPath(a, b) { var d = []; if ("path" in Event.prototype) d = a.path; else { var c = a.target; do d.push(c), c = c.parentElement; while (c.nodeName !== b) } return d };