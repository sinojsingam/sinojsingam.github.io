$(document).ready(function() {
    $('.full-screen').fadeIn(); // Fade in the full-screen div
    
    $('.content').animate({left: '0'}, 500); // Slide the content from left
    
    $('.content').on('scroll', function() {
      var scrollTop = $(this).scrollTop();
      $('.next-div').css('margin-top', 100 - scrollTop + 'vh');
    });
  });