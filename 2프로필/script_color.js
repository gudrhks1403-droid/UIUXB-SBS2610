/*
문제 1. 버튼을 클릭하면 해당 버튼의 글자만 빨간색으로 바꾸세요.

1. 1코딩/JS/script.js를 참고하여 $(document).ready(function() { ... });로 시작하세요.
2. WEBSITE 버튼의 클래스 .web-btn을 선택하세요.
3. .click(function() { ... });로 클릭했을 때 실행할 코드를 작성하세요.
4. 함수 안에서 같은 버튼을 클래스 이름으로 다시 선택하세요.
5. addClass로 active 클래스를 추가하세요.
6. PROCESS(.pro-btn), PDF(.pdf-btn)도 각각 작성하세요.

힌트
- this를 사용하지 않고 클래스 이름으로 선택합니다.
- 선택자에는 점을 붙입니다: $(".클래스이름")
- addClass에 전달하는 active에는 점을 붙이지 않습니다.
- 빨간 글자 스타일은 css/style.css의 .back > button.active에 준비되어 있습니다.

확인: 버튼 하나를 클릭하면 그 버튼만 빨간색이 되어야 합니다.
새로고침하면 초기 상태로 돌아갑니다.
*/

// 아래에 코드를 작성하세요.
$(document).ready(function() {

  $(".web-btn").click(function() {
    $(".web-btn").addClass("active");
  });

  $(".pro-btn").click(function() {
    $(".pro-btn").addClass("active");
  });

  $(".pdf-btn").click(function() {
    $(".pdf-btn").addClass("active");
  });

});