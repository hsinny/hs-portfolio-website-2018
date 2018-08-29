jQuery.scrollDepth({
  elements: ["body"], percentage: !0, userTiming: !0, pixelDepth: !0, nonInteraction: !0, eventHandler: function (a) {
    var b = a.eventLabel; if ("ScrollTiming" === a.event) switch (a = a.eventTiming / 1E3, b) {
      case "75%": mixpanel.track("viewPercent-75%"); gtag("event", "\u700f\u89bd75%", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: a, value: 10 }); break; case "50%": mixpanel.track("viewPercent-50%"); gtag("event", "\u700f\u89bd50%", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: a, value: 0 }); break; case "25%": mixpanel.track("viewPercent-25%"),
        gtag("event", "\u700f\u89bd25%", { event_category: "\u89c0\u770b\u4f5c\u54c1", event_label: a, value: 0 })
    }
  }
});