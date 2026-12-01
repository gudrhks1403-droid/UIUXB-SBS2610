$(document).ready(function() {
  $(".v2-web-btn").click(function() {
    $(".v2-popup").addClass("active");
  });

  $(".v2-pro-btn").click(function() {
    $(".v2-popup").addClass("active");
  });

  $(".v2-pdf-btn").click(function() {
    $(".v2-popup").addClass("active");
  });
});


$(document).ready(function() {
  $(".v2-popup-close").click(function() {
    $(".v2-popup").removeClass("active");
  });
});