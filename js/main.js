const utmParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
    'utm_sbor', 'utm_partner', 'utm_place', 'utm_region', 'utm_web',
    'utm_nf_dep', 'utm_region_number', 'utm_partner_name'];

$(document).ready(function () {

    if(window.innerWidth <= 1242) {
        $(".copyright").css('display', 'normal');
        $('#copyright-award-banner').hide();
        $('.award-img').show();
    } else {
        $(".copyright").css('display', 'flex');
        $('#copyright-award-banner-mobile').show();
        $('.award-img').hide();
    }

    //check if mobile
    let isMobile = false; //initiate as false
    // device detection
    if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent)
        || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0, 4))) isMobile = true;
    //-
    if (isMobile) {
        $('body').addClass('mobile');
    }

    //mobile_menu_toggler
    $('.mobile-menu-toggler').add('.header-menu ul li a').click(function (e) {
        $('.mobile-menu-toggler').toggleClass('active');
        $('.header-content').toggleClass('active');
        $('body').toggleClass('mobile_menu_is_open');
    });
    //--

    $('input[name="tel"]').mask("+7 (999) 999-99-99");

    //sticky block
    if ($('.support-mobile-block').length) {

        $('.support-mobile-block').addClass('scrolling');

        var stopBlockHeight = parseInt($('.support-mobile-block').height() / 2);

        //$('.support-mobile-block').css('top', parseInt($(window).height()) + "px");

        var stopBlock = $('.footer').offset().top;
        setTimeout(function () {
            stopBlock = $('.footer').offset().top;
        }, 1000);

        var scrolledFromTop = 0;
        $(window).scroll(function () {

            scrolledFromTop = $(window).scrollTop();

            if ((scrolledFromTop + $(window).height() - stopBlockHeight) >= stopBlock) {
                //$('.support-mobile-block').css('top', parseInt(stopBlock - 25) + "px");
                //stopBlock = $('.footer').offset().top;
                $('.support-mobile-block').removeClass('scrolling');

            } else {
                //$('.support-mobile-block').css('top', parseInt(scrolledFromTop + $(window).height()) + "px");
                //stopBlock = $('.footer').offset().top;
                $('.support-mobile-block').addClass('scrolling');

            }
        });

    }
    //--

    $("input.phone").mask("+7 (999) 999-99-99").on('click keyup', function () {
        let inputValue = $(this).val()
        let index = inputValue.indexOf('_')
        if (this.selectionStart > index) {
            $(this).get(0).setSelectionRange(index, index);
        }
    })

    $("input.telegramInput").on('input', function () {
        let value = $(this).val();
        
        if (!value.startsWith("@")) {
            value = "@" + value.replace(/@+/g, '');
        } else {
            value = "@" + value.slice(1).replace(/@+/g, '');
        }
        
        $(this).val(value.replace(/[^@a-zA-Z0-9._]/g, ''));
    });

    //select 2
    if ($('select').length) {
        $('select').not('.select-with-search').select2({
            minimumResultsForSearch: Infinity
        });

        $('.select-with-search').select2({
            //minimumResultsForSearch: Infinity
        }).on('select2:opening', function (e) {
            $(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', "Поиск...")
        });
    }
    //--

    //checkboxes
    if ($('input[type="radio"]').length) {
        $('input[type="radio"]').ezMark();
    }

    if ($('input[type="checkbox"]').length) {
        $('input[type="checkbox"]').ezMark();
    }
    //--

    setTimeout(function () {
        /*
        const ro = new ResizeObserver(entries => {
            for (let entry of entries) {
                iframeResize();
            }
        });

        ro.observe(document.querySelector('#iframe_form'));
        */
    }, 1222);
    //--

    //support-form
    $('#requirements_anch_button').click(()=>{
        location.href = "#requirements_anch";
        location.reload();
    })

    //--

    //expandable-item
    $('.expandable-item-title').click(function (e) {
        e.preventDefault();
        $(this).closest('.expandable-item').toggleClass('active');
    });
    //--

    //view-all-button

    $('.view-all-button').click(function (e) {
        e.preventDefault();
        $(this).siblings('.reports-list').removeClass('cut');
        $(this).addClass('disabled').attr('disabled', 'disabled');
    });

    $('.reports-list-with-video .img iframe').each(function () {
        $(this).attr('data-path', $(this).attr('src'));
        $(this).attr('src', '');
    });

    $('.reports-list-with-video .img img').click(function () {
        $(this).siblings('iframe').attr('src', $(this).siblings('iframe').attr('data-path'));
        $(this).closest('.img').addClass('show-iframe');
    });
    //--

    //checkboxes and button mechanics
    $('.donate-section-checkboxes [type="checkbox"]').change(function () {
        if ($(this).closest('.donate-section-checkboxes').find('input[type="checkbox"]:checked').length == 2) {
            $(this).closest('.checkboxes-section').find('.support-button').removeClass('disabled');
        } else {
            $(this).closest('.checkboxes-section').find('.support-button').addClass('disabled');
        }
    });
    //--

    $('.offer2-checkbox').change(function() {
        var $downloadButton = $(this).closest('.donate-blocks-item').find('.download-button');
        if ($(this).is(':checked')) {
            $downloadButton.removeClass('disabled');
        } else {
            $downloadButton.addClass('disabled');
        }
    });

    //hidden-reminder-toggler
    $('.hidden-reminder-toggler').click(function (e) {
        let thisElement = $(this);

        if ($(this).hasClass('disabled')) {
            e.preventDefault();
            $(this).siblings('.hidden-reminder').addClass('active');

            setTimeout(function () {
                $(thisElement).siblings('.hidden-reminder').removeClass('active');
            }, 5000);
        }
    });
    //--

    //Sliders

    if ($('.more-news-slider').length) {
        var n_slides1 = 3;
        if ($(window).width() < 1350) {
            n_slides1 = 2;
        }
        if ($(window).width() < 768) {
            n_slides1 = 1;
        }

        $('.more-news-slider').slick({
            slidesToShow: n_slides1,
            slidesToScroll: 1,
            arrows: true,
            dots: true,
            autoplay: false,
            infinite: true,
            autoplaySpeed: 4000,
            slide: ".more-news-item",
            //swipeToSlide: true,
            variableWidth: true,
            touchThreshold: 25,
            useTransforms: false,
            useCSS: false
        });
    }

    if ($(".slider").length) {
        var n_slides = 3;
        if ($(window).width() < 1100) {
            n_slides = 2;
        }
        if ($(window).width() < 768) {
            n_slides = 1;
        }

        $('.slider').each(function () {
            $(this).slick({
                slidesToShow: n_slides,
                slidesToScroll: 1,
                arrows: true,
                dots: false,
                autoplay: false,
                infinite: true,
                autoplaySpeed: 4000,
                slide: ".slider-item",
                //swipeToSlide: true,
                variableWidth: true,
                touchThreshold: 25,
                useTransforms: false,
                useCSS: false
            });
        });

    }

    //--


    //toggler mechanics
    $('.toggling_item').addClass('closed');

    $('.toggler').click(function (e) {
        e.preventDefault();
        $(this).toggleClass('active');
        if ($(this).hasClass('active')) {
            $(this).html($(this).data('close'));
        } else {
            $(this).html($(this).data('open'));
        }

        $(this).closest('div').find('.toggling_item').toggleClass('closed');
    });
    //--


    $('.fancy').fancybox({
        nextSpeed: 0,
        prevSpeed: 0,
        'afterShow': function () {

        },
        'beforeClose': function () {
            if ($('select').length) {
                for (var i = 0; i < slbox.length; i++) {
                    slbox[i].hideMenus();
                }
            }
        }
    });

    $('.fancy_img').fancybox({
        loop: true
    });


    //window scroll

    $.fn.isFullyInViewport = function () {
        var elementTop = $(this).offset().top;
        var elementBottom = elementTop + $(this).outerHeight();

        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();

        return viewportTop >= elementTop && viewportTop <= elementBottom;
    };


    var fromTop = 0;

    $(window).scroll(function () {

        fromTop = $(window).scrollTop();

        if (fromTop > 10) {
            $('header').addClass('active');
        }
        if (fromTop < 10) {
            $('header').removeClass('active').removeClass('open');
        }


        if (fromTop > 700) {
            $('a.to-top').addClass('active');
        }
        if (fromTop < 700) {
            $('a.to-top').removeClass('active');
        }

    });

    //-


    //scroll to

    $(".to-top").add('.header-menu ul li a').add('.footer-menu li a').add('.section-pointer').click(function () {
        let headerHeight = 100;
        if ($(window).width() < 1242) {
            headerHeight = 65;
        }

        $("html, body").animate({
            scrollTop: ($($(this).attr("href")).offset().top - headerHeight) + "px"
        }, {
            duration: 900
        });
        return false;
    });

    //--


    $('body').on("click", ".info-note-close", function (e) {
        e.preventDefault();
        e.stopPropagation();
        $.fancybox.close();
        console.log('0');
    });


    //support radiobutton mechanics
    $('.people-support-block [type="radio"]').change(function () {
        if ($(this).closest('.people-support-block').find('input[type="radio"]:checked').length) {
            $('.choose-support-block').addClass('hidden');
            $('.card-main-block-right').removeClass('blur');
        } else {
            $('.choose-support-block').removeClass('hidden');
            $('.card-main-block-right').addClass('blur');
        }
    });
    //--

    //cookies

    if (Cookies.get('accept-cookies') !== 'true') {
        $('.cookies-modal').css('display', 'flex');
    }

    $('.cookies-modal .button').click(function () {
        Cookies.set('accept-cookies', 'true', { expires: 30 });
        $('.cookies-modal').css('display', 'none');
    });

    //--

    $(".mobile-menu-toggler").on('click', ()=>{
        $(".support-mobile-block").toggle()
    })


    //clipboard
    document.addEventListener('copy', (e) => {
        e.clipboardData.setData('text/plain', document.getSelection() + `\nИсточник: ${document.location.href}`);
        e.preventDefault();
    });
    //--

    setInterval(() => {
        sessionStorage.timeOnSite = sessionStorage.timeOnSite ? parseInt(sessionStorage.timeOnSite) + 1 : 1
        if (sessionStorage.timeOnSite == 180) {  // 3min
            ym(88979364,'reachGoal','3min')
        }
    }, 1000)

    //function set params in local storage
    function setParams() {
        const urlParams = new URLSearchParams(window.location.search);

        let hasUtm = false;

        // Проверка наличия хотя бы одной UTM-метки в URL
        utmParams.forEach(param => {
            if (urlParams.get(param) !== null) {
                hasUtm = true;
            }
        });

        if (hasUtm) {
            // Если есть UTM-метки, очищаем `localStorage` и сохраняем текущие метки из URL
            utmParams.forEach(param => {
                Cookies.remove(param)
                let value = urlParams.get(param);
                if (value !== null) {
                    Cookies.set(param, value, { expires: 1 });
                }
            });
        }
    }

    setParams();
    //--

    if (JSON.stringify(navigator.userAgentData.brands).indexOf('Android WebView') >= 0 || isAndroidWebView())
    {
        $('a[target="_blank"]').removeAttr('target');
    }
});

function paymentUrl() {
    let paymentBase = $('.payment-base');
    let payment = paymentBase.attr('href');

    utmParams.forEach(param => {
        let value = Cookies.get(param);
        if (value !== undefined && value !== null) {
            payment += `&${param}=${value}`;
        }
    });

    paymentBase.attr('href', payment);
}

function isAndroidWebView() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    // Проверка на наличие "Android" и "wv" (WebView) в user-agent
    const isAndroid = /Android/i.test(userAgent);
    const isWebView = /wv/.test(userAgent) || /Version\/[\d.]+/i.test(userAgent);

    return isAndroid && isWebView;
}

// Функция для проверки валидности поля на основе регулярного выражения
function validateField(input, regex) {
    return regex.test(input.val());
}