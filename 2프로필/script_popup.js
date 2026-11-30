/*
문제 3. 버튼을 클릭하면 팝업이 나타나도록 만드세요.
먼저 script_popup.css의 문제 2를 완성하세요.

1. $(document).ready(function() { ... });로 시작하세요.
2. .web-btn을 선택하고 click 이벤트를 작성하세요.
3. 클릭 함수 안에서 .popup을 선택하세요.
4. addClass로 팝업에 active 클래스를 추가하세요.
5. .pro-btn과 .pdf-btn에도 각각 같은 동작을 작성하세요.

힌트
- this 없이 클래스 이름으로 선택합니다.
- 클릭하는 대상은 버튼이고, active를 추가하는 대상은 팝업입니다.
- .popup.active의 display 설정이 팝업을 보이게 합니다.
- 닫기 코드는 script_popup_x.js에 따로 작성합니다.

확인: 세 버튼이 모두 같은 빈 팝업을 열어야 합니다.
닫기 기능을 아직 만들지 않았다면 새로고침해서 팝업을 닫으세요.
*/

// 아래에 코드를 작성하세요.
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