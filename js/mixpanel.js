(function (c, a) {
  if (!a.__SV) {
    var b = window; try { var n, k, l = b.location, g = l.hash; var d = function (a, b) { return (n = a.match(RegExp(b + "=([^&]*)"))) ? n[1] : null }; g && d(g, "state") && (k = JSON.parse(decodeURIComponent(d(g, "state"))), "mpeditor" === k.action && (b.sessionStorage.setItem("_mpcehash", g), history.replaceState(k.desiredHash || "", c.title, l.pathname + l.search))) } catch (p) { } var m, h; window.mixpanel = a; a._i = []; a.init = function (b, c, f) {
      function d(a, b) {
        var c = b.split("."); 2 == c.length && (a = a[c[0]], b = c[1]); a[b] = function () {
          a.push([b].concat(Array.prototype.slice.call(arguments,
            0)))
        }
      } var e = a; "undefined" !== typeof f ? e = a[f] = [] : f = "mixpanel"; e.people = e.people || []; e.toString = function (a) { var b = "mixpanel"; "mixpanel" !== f && (b += "." + f); a || (b += " (stub)"); return b }; e.people.toString = function () { return e.toString(1) + ".people (stub)" }; m = "disable time_event track track_pageview track_links track_forms register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user".split(" ");
      for (h = 0; h < m.length; h++)d(e, m[h]); a._i.push([b, c, f])
    }; a.__SV = 1.2; b = c.createElement("script"); b.type = "text/javascript"; b.async = !0; b.src = "undefined" !== typeof MIXPANEL_CUSTOM_LIB_URL ? MIXPANEL_CUSTOM_LIB_URL : "file:" === c.location.protocol && "//cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js".match(/^\/\//) ? "https://cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js" : "//cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js"; d = c.getElementsByTagName("script")[0]; d.parentNode.insertBefore(b, d)
  }
})(document, window.mixpanel || []);
mixpanel.init("68a73b619e0a0a6c4fc230b9ebf9d0ff");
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