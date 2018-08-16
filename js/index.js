
$(document).ready(function () {

  /*========================================================*/
  /* Index 頁面的 Category - Hover 觸發顯示對應圖片
  /*   (之後需優化成跑 for 迴圈)
  /*========================================================*/
  var $item = $('.work-list-item');
  var $itemBg = $('.workImg-img');

  function itemHover() {
    $item.eq(0).hover(function () {
      $itemBg.siblings().removeClass('active');
      $itemBg.eq(0).addClass('active');
    });

    $item.eq(1).hover(function () {
      $itemBg.siblings().removeClass('active');
      $itemBg.eq(1).addClass('active');
    });

    $item.eq(2).hover(function () {
      $itemBg.siblings().removeClass('active');
      $itemBg.eq(2).addClass('active');
    });

    $item.eq(3).hover(function () {
      $itemBg.siblings().removeClass('active');
      $itemBg.eq(3).addClass('active');
    });
  }


  
  /*========================================================*/
  /* Typing Effect
  /*========================================================*/
  function typeEffect(element, speed) {
    var text = $(element).text();  // 取得元件的文字內容
    $(element).html('');  // 清空元件的文字內容

    var i = 0;
    var timer = setInterval(function () {  // setInterval()照指定的間隔時間，循序執行函式
      if (i < text.length) {
        $(element).append(text.charAt(i));
        i++;
      } else {
        clearInterval(timer); // 停止 setInterval() 執行
        $(element).addClass('finish');
      }
    }, speed);
  }

  var speed = 200;
  var delay = $('.index .banner-txt-title').text().length * speed + speed * 3; // 計算第一個Typing Effact 完成要花費的時間
  typeEffect($('.index .banner-txt-title'), speed);

  setTimeout(function () {
    $('.index .banner-txt-subtitle').css('display', 'inline-block');
    typeEffect($('.index .banner-txt-subtitle'), speed);
  }, delay);



  /*========================================================*/
  /*  亂數顯示作品圖片
  /*========================================================*/
  var randomIndex = 0;
  var $itemLen = $item.length;                    // 作品數量

  // 先判斷有無 Hover 動作，
  // 沒有才執行亂數顯示
  // 有則依 Hover 項目顯示圖片。
  var isStop = false;

  function itemRandom() {
    stopRandom();
    if (!isStop) {
      do {
        var $i = Math.floor(Math.random() * $itemLen);
      } while ($i === randomIndex);                   // 亂數與前次相同再重新取一次亂數
      randomIndex = $i;
      $item.removeClass('active');
      $itemBg.removeClass('active');
      $item.eq($i).addClass('active');
      $itemBg.eq($i).addClass('active');
    }
    setTimeout(itemRandom, 4000);
  }

  function stopRandom() {
    // Hover，停止亂數顯示圖片，依 Hover 元件決定顯示
    $item.on('mouseover', function () {
      isStop = true;
      $item.removeClass('active');
    });
    // 滑鼠離開，啟動亂數顯示
    $item.on('mouseout', function () {
      isStop = false;
    });
  }
  
  
  // 頁面載入執行
  window.onload = itemRandom();
  window.onload = itemHover();

  /*========================================================*/
  /* 抓寬度設定高度
  /*========================================================*/
  $(window).on('load resize', function () {
    if (window.innerWidth >= 992) {
      $item.each(function () {
        var setHeight = (window.innerWidth) / 4;    // 25%    setHeight 正方形的高
        console.log(window.innerWidth);
        console.log($(this));
        $(this).css({                               // a.work-list-item 正方形的高
          height: setHeight
        });

        $('.work .work-list').css({                 // li 的高
          height: setHeight * 2
        });

        $('.workImg').css({                        // 作品圖容器的高
          height: setHeight * 2
        });

        // $('.workImg-img').css({                    // 作品圖的高
        //   height: setHeight * 2
        // });

      });
    } else if ((window.innerWidth < 992) && (window.innerWidth >= 640)) {
      $item.each(function () {
        var setHeight = (window.innerWidth) / 2;   // 50%   setHeight 正方形的高
       
        $(this).css({                              // a.work-list-item 正方形的高
          height: setHeight
        });

        $('.work .work-list').css({                // li 的高
          height: setHeight
        });
        
        $('.workImg').css({                       // 作品圖容器的高
          height: setHeight * 2
        });

        // $('.workImg-img').css({                   // 作品圖
        //   width: setHeight * 4,
        //   height: setHeight * 2
        // });

      });
    } else {
      $item.each(function () {
        var setHeight = (window.innerWidth);  // 100% 

        $(this).css({
          height: setHeight / 2               // a.work-list-item
        });

        $('.work .work-list').css({           // li 的高 
          height: setHeight / 2
        });
 
        $('.workImg').css({                  // 作品圖容器的高
          height: setHeight * 2
        });
      });
    }
  });
});