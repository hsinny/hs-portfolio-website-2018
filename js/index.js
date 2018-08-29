$(document).ready(function () {
  function e(a, b) { var c = $(a).text(); $(a).html(""); var d = 0, e = setInterval(function () { d < c.length ? ($(a).append(c.charAt(d)), d++) : (clearInterval(e), $(a).addClass("finish")) }, b) } function f() { h(); if (!d) { do var a = Math.floor(Math.random() * k); while (a === g); g = a; b.removeClass("active"); c.removeClass("active"); b.eq(a).addClass("active"); c.eq(a).addClass("active") } setTimeout(f, 4E3) } function h() { b.on("mouseover", function () { d = !0; b.removeClass("active") }); b.on("mouseout", function () { d = !1 }) }
  var b = $(".work-list-item"), c = $(".workImg-img"), l = 200 * $("#typing-title").text().length + 600; e($("#typing-title"), 200); setTimeout(function () { $("#typing-subtitle").css("display", "inline-block"); e($("#typing-subtitle"), 200) }, l); var g = 0, k = b.length, d = !1; window.onload = f(); window.onload = function () {
    b.eq(0).hover(function () { c.siblings().removeClass("active"); c.eq(0).addClass("active") }); b.eq(1).hover(function () { c.siblings().removeClass("active"); c.eq(1).addClass("active") }); b.eq(2).hover(function () {
      c.siblings().removeClass("active");
      c.eq(2).addClass("active")
    }); b.eq(3).hover(function () { c.siblings().removeClass("active"); c.eq(3).addClass("active") })
  }(); $(window).on("load resize", function () {
    992 <= window.innerWidth ? b.each(function () { var a = window.innerWidth / 4; console.log(window.innerWidth); console.log($(this)); $(this).css({ height: a }); $(".work .work-list").css({ height: 2 * a }); $(".workImg").css({ height: 2 * a }) }) : b.each(function () {
      var a = window.innerWidth / 2; $(this).css({ height: a }); $(".work .work-list").css({ height: a }); $(".workImg").css({
        height: 2 *
          a
      })
    })
  })
});