$(document).ready(function() {
    $(".web-btn").click(function(){
        $(".v2-popup").addClass("active");
    });

   $(".v2-popup-close").click(function(){
        $(".v2-popup").removeClass("active");
    });


    $(".popup-img").click(function() {
        if (count % 2 == 0) {
            $(".v2-img-box").addClass("active");
        }
        else {
            $().메서드();
        }
    });
});