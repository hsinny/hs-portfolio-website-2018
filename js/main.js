/*========================================================*/
/* Animate On Scroll
/*========================================================*/
AOS.init();


/*========================================================*/
/* Mobile Navbar
/*========================================================*/
$(document).ready(function(){
  $('.navbar-toggler').click(function(e){
    $('.navbar').toggleClass('mobile');
    $('#navbarSupportedContent').toggleClass('collapse');
    $('body').toggleClass('hidden');
  });
});