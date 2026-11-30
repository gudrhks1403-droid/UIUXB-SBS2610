$(document).ready(function() {
  // 닫기 버튼을 클릭하면 active 클래스를 제거합니다.
  $(".popup-close").click(function() {
    $(".popup").removeClass("active");
  });
});
