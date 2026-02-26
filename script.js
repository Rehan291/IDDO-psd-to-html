$(function(){
    //AOS.init();
    new PureCounter({ selector: ".counter" });

    // helper: open/close popup with overlay and namespaced key handler
    function closePopup(){
        $(window).off('keyup.popupClose');
        $('.popup, .overlay').remove();
    }
    function openPopup($content){
        closePopup();
        $('body').append('<div class="overlay"></div>');
        $('body').append('<div class="popup"></div>');
        $('.popup').append($content);
        $('.popup').find('input, textarea, iframe').first().focus();
        // escape to close
        $(window).on('keyup.popupClose', function(e){ if(e.which===27) closePopup(); });
    }

    $("#portfolio .btn").click(function(){
        var txt = $.trim($(this).text());
        $("#portfolio .btn").removeClass("active");
        $(this).addClass("active");
        if(txt === "All"){
            $(".work").fadeIn();
        } else if(txt === "Website"){
            $(".work").fadeOut(0);
            $(".website").fadeIn();
        } else if(txt === "Branding"){
            $(".work").fadeOut(0);
            $(".branding").fadeIn();
        }
    });

    $(".accordion a").click(function(e){
        e.preventDefault();
        if( $(this).hasClass("active")==false ){
            $(".accordion a").removeClass("active");
            $(this).addClass("active");
            $(".accordion p").slideUp();
            $(this).next("p") .slideDown();
        }
    });


    $(".signup").click(function(){
        var $form = $(".formdata").clone().removeAttr('hidden');
        openPopup($form);
        $('.popup').on('click', '.close', function(){ closePopup(); });
    });


   
    // $('#services .col-4').children('h2').remove()
    $(".banner button, .banner a").click(function(e){
        e.preventDefault();
        // create responsive iframe sized to viewport (max 560px)
        var maxW = Math.min(window.innerWidth - 40, 560);
        var h = Math.round(maxW * 9 / 16);
        var $iframe = $("<iframe>", {
            src: "https://www.youtube.com/embed/tQPAwBt_v2Q?si=WX6b59hfAHQQq9o5",
            title: "YouTube video player",
            allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            referrerpolicy: "strict-origin-when-cross-origin",
            allowfullscreen: true,
            width: maxW,
            height: h,
            css: { display: 'block', width: '100%', maxWidth: maxW + 'px', height: h + 'px' }
        });
        var $wrap = $('<div>').css({width: '100%', maxWidth: maxW + 'px', margin: '0 auto'}).append($iframe);
        openPopup($wrap);
    });


    $("footer button").click(function(){
        $("html,body").animate({scrollTop:0})
    });

    //$("h1:empty")


    $(".reviews").bxSlider({
        controls:false,
        auto:true,
        autoHover:true
    });

   

    $(window).on('scroll', function(){
        /* reserved for header style on scroll */
    });

    $(".menu").click(function(){
        $(this).toggleClass("active");
        $(".collapse").slideToggle();
    });

    // close mobile collapse when a nav link is clicked (only on small screens)
    function mobileNavSetup(){
        if(window.matchMedia('(max-width: 767px)').matches){
            $(document).on('click.mobileCollapse', '.collapse a', function(){
                $(".collapse").slideUp();
                $(".menu").removeClass("active");
            });
        } else {
            $(document).off('click.mobileCollapse');
        }
    }
    mobileNavSetup();
    $(window).on('resize', mobileNavSetup);

});