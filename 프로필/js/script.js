$(document).ready(function () {
    let count = 0;

    /* WEBSITE 버튼 클릭 시 팝업 열기 */
    $(".v2-web-btn").click(function () {
        $(".v2-popup").addClass("active");
    });

    /* 닫기 버튼 클릭 시 팝업 닫기 + 이미지 상태 초기화 */
    $(".v2-popup-close").click(function () {
        $(".v2-popup").removeClass("active");
        $(".v2-img-box").removeClass("active");
        count = 0;
    });


    $(".popup-img").click(function () {
        count++;

        if (count % 2 == 1) {
            $(".v2-img-box").addClass("active");
        }
        else {
            $(".v2-img-box").removeClass("active");
        }
    });
});
