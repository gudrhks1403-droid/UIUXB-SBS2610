/*
문제 4. X 버튼을 클릭하면 팝업이 닫히도록 만드세요.

1. $(document).ready(function() { ... });로 시작하세요.
2. 닫기 버튼의 클래스 .popup-close를 선택하세요.
3. click 이벤트의 함수 안에서 .popup을 선택하세요.
4. removeClass로 active 클래스를 제거하세요.

힌트
- this 없이 클래스 이름으로 선택합니다.
- addClass는 클래스 추가, removeClass는 클래스 제거입니다.
- active를 제거하면 .popup의 기본 display 설정으로 돌아갑니다.
- .popup-close 자체를 숨기는 것이 아니라 .popup을 닫아야 합니다.

확인: 팝업 열기 → X로 닫기 → 다른 버튼으로 다시 열기를 반복하세요.
*/

// 아래에 코드를 작성하세요.
$(document).ready(function() {
  $(".popup-close").click(function() {
    $(".popup").removeClass("active");
  });
});
