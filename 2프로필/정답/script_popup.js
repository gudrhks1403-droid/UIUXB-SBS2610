$(document).ready(function() {
  // 버튼을 클릭하면 active 클래스를 추가하여 팝업을 엽니다.
  $(".web-btn").click(function() {
    $(".popup").addClass("active");
  });

  $(".pro-btn").click(function() {
    $(".popup").addClass("active");
  });

  $(".pdf-btn").click(function() {
    $(".popup").addClass("active");
  });
});
