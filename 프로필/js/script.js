$(document).ready(function() {
    $(".web-btn").click(function(){
        $(".v2-popup").addClass("active");
    });

   $(".v2-popup-close").click(function(){
        $(".v2-popup").removeClass("active");
    });


    let count = 0;

    $(".popup-img").click(function() {
        if (count % 2 == 0) {
            $(".v2-img-box").addClass("active");
        }
        else {
            $(".v2-img-box").removeClass("active");
        }
        count++;
    });
});