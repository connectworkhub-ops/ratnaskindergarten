;(function ($) {

    "use strict";
    
    var pxl_scroll_top;
    var pxl_window_height;
    var pxl_window_width;
    var pxl_scroll_status = '';
    var pxl_last_scroll_top = 0;
    
    $(window).on('load', function () {
        setTimeout(function() {
            $(".pxl-loader").addClass("is-loaded");
        }, 60);
        $('.pxl-swiper-slider, .pxl-header-mobile-elementor').css('opacity', '1');
        $('.pxl-gallery-scroll').parents('body').addClass('body-overflow').addClass('body-visible-sm');
        pxl_window_width = $(window).width();
        pxl_window_height = $(window).height();
        littleo_header_sticky();
        littleo_header_mobile();
        littleo_scroll_to_top();
        littleo_footer_fixed();
        littleo_shop_quantity();
        littleo_submenu_responsive();
        littleo_panel_anchor_toggle();
        littleo_slider_column_offset();
        littleo_height_ct_grid();
        littleo_bgr_parallax();
        littleo_shop_view_layout();
        littleo_menu_divider_move();
        littleo_fit_to_screen();
        littleo_el_parallax();
        littleo_image_effect_parallax();
        littleo_moving_blur();
        littleo_equal_width()
        NMN_fade();
        NMN_text_effect();

        littleo_img_covermouse();

    });

    $(window).on('scroll', function () {
        pxl_scroll_top = $(window).scrollTop();
        pxl_window_height = $(window).height();
        pxl_window_width = $(window).width();
        if (pxl_scroll_top < pxl_last_scroll_top) {
            pxl_scroll_status = 'up';
        } else {
            pxl_scroll_status = 'down';
        }
        pxl_last_scroll_top = pxl_scroll_top;
        littleo_header_sticky();
        littleo_scroll_to_top();
        littleo_footer_fixed();
        littleo_ptitle_scroll_opacity();
        littleo_post_slip();
        if (pxl_scroll_top < 100) {
            $('.elementor > .pin-spacer').removeClass('scroll-top-active');
        }       
    });

    jQuery(function ($) {

        function createArcText(selector, startAngle, endAngle, isBottom = false) {

            $(selector).each(function () {

                const $el = $(this);
                const text = $el.text().trim();

                $el.html(
                    text.split('').map(char =>
                        `<span>${char === ' ' ? '&nbsp;' : char}</span>`
                    ).join('')
                );

                const chars = $el.find('span');

                const radius =
                    $el.closest('.pxl-item--inner').outerWidth() / 2 - 15;

                chars.each(function (i) {

                    const angle =
                        startAngle +
                        ((endAngle - startAngle) / (chars.length - 1)) * i;

                    const rad = angle * Math.PI / 180;

                    const x = Math.cos(rad) * radius;
                    const y = Math.sin(rad) * radius;

                    // Đỉnh chữ hướng ra ngoài, chân chữ hướng vào tâm
                    const rotate = isBottom
                        ? angle + 90
                        : angle + 90;

                    $(this).css({
                        position: 'absolute',
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform: `
                            translate(-50%, -50%)
                            rotate(${rotate}deg)
                        `,
                        transformOrigin: 'center center'
                    });

                });

            });

        }

    createArcText('.text-top', -160, -20, false);
    createArcText('.text-bottom', 20, 160, true);

    });

    //video-container-paralalax
    let ticking = false;

    $(window).on('scroll', function () {

        if (!ticking) {
            requestAnimationFrame(function () {

                let scrollTop = $(window).scrollTop();
                let windowHeight = $(window).height();

                $('.parallax-video').each(function () {

                    let $el = $(this);
                    let offsetTop = $el.offset().top;
                    let height = $el.outerHeight();

                    let center = offsetTop + height / 2;
                    let viewportCenter = scrollTop + windowHeight / 2;
                    let distance = viewportCenter - center;

                    let move = distance * 0.5;

                    $el.find('iframe').css({
                        transform: `translate3d(-50%, calc(-50% + ${move}px), 0)`
                    });

                });

                ticking = false;
            });

            ticking = true;
        }

    });
    //end


    //btn hover 
    document.querySelectorAll('.btn-spotlight-scale').forEach(btn=>{
        btn.addEventListener('mousemove',e=>{
            const rect=btn.getBoundingClientRect();
            btn.style.setProperty('--x',(e.clientX-rect.left)+'px');
            btn.style.setProperty('--y',(e.clientY-rect.top)+'px');

        });

    });
    
    function updateTabControl($tabs) {
        const $active = $tabs.find('.pxl-item--title.active');
        const $control = $tabs.find('.pxl-tab--control');

        $control.css({
            width: $active.outerWidth(),
            left: $active.position().left
        });
    }

    // Khởi tạo
    $('.pxl-tabs--title').each(function() {
        updateTabControl($(this));
    });

    // Click tab
    $('.pxl-item--title').on('click', function() {
        const $parent = $(this).closest('.pxl-tabs--title');

        $parent.find('.pxl-item--title').removeClass('active');
        $(this).addClass('active');

        updateTabControl($parent);
    });

    //chia đôi text dựa theo space và đặt class
    jQuery(function($){

        $('.style-text2').each(function(){

            let text = $(this).text().trim();
            if(!text) return;

            let words = text.split(/\s+/);
            let half = Math.ceil(words.length / 2); 

            let first = words.slice(0, half).join(' ');
            let second = words.slice(half).join(' ');

            $(this).html(
                `<span class="title1">${first}</span> <span class="title2">${second}</span>`
            );

        });

    });
    //end

    jQuery(document).ready(function($) {

        // Smooth scroll to #home
        $('a[href^="#home"]').on('click', function(e) {
            e.preventDefault();

            var target = $(this).attr('href');

            $('html, body').animate({
                scrollTop: $(target).offset().top
            }, 600);
        });


        // Service item active
        $('.pxl-service-item').on('click', function() {
            // Xóa active ở tất cả item
            $('.pxl-service-item').removeClass('active');

            // Thêm active vào item được click
            $(this).addClass('active');
        });


        // Icons carousel active
        var $slides = $('.pxl-swiper-slider.pxl-icons-carousel3 .pxl-swiper-slide');

        $slides.on('mouseenter', function() {
            $slides.removeClass('active');

            $(this).addClass('active');
        });

        $slides.on('mouseleave', function() {
        });


        // Remove brackets from taxonomy count
        $('.pxl-post-taxonomy .pxl-count').each(function() {
            var content = $(this).html();

            if (content) {
                var newContent = content.replace('(', '');
                var newContent2 = newContent.replace(')', '');

                $(this).html(newContent2);
            }
        });


        // Button SVG hover
        $(".btn-svg").on("mouseenter", function() {
            $(this).addClass("active");
        }).on("mouseleave", function() {
            $(this).removeClass("active");
        });


        // Social share width
        var socialShareWidth = $('.social-share').outerWidth();

        $('.label').css(
            'margin-right',
            '-' + (socialShareWidth + 2) + 'px'
        );


        // SVG animation paths
        var svgPaths = $(
            '.pxl-icon-list.style-5 svg path, ' +
            '.pxl-icon-list.style-5 svg line, ' +
            '.pxl-icon-list.style-5 svg circle, ' +
            '.pxl-icon-box7 .pxl-item--icon svg path, ' +
            '.pxl-icon-box7 .pxl-item--icon svg line, ' +
            '.pxl-icon-box7 .pxl-item--icon svg rect, ' +
            '.pxl-icon-box7 .pxl-item--icon svg circle'
        );

        var svgPaths_load = $(
            '.pxl-icon-list.style-5 .animated svg path, ' +
            '.pxl-icon-list.style-5 .animated svg line, ' +
            '.pxl-icon-list.style-5 .animated svg circle'
        );

        svgPaths.each(function() {
            var totalLength = this.getTotalLength();

            $(this).attr({
                'stroke-dashoffset': totalLength,
                'stroke-dasharray': totalLength
            });
        });


        // Custom text radio
        var $prices = $('.custom-text-radio li');

        $('.wpcf7-list-item').each(function(index) {
            var $price = $($prices[index]);

            $(this).find('.wpcf7-list-item-label').append($price);
        });

        $('.custom-text-radio').remove();

    });

    $(window).on('resize', function () {
        pxl_window_height = $(window).height();
        pxl_window_width = $(window).width();
        littleo_submenu_responsive();
        littleo_height_ct_grid();
        littleo_header_mobile();
        littleo_slider_column_offset();
        littleo_fit_to_screen();
        setTimeout(function() {
            littleo_menu_divider_move();
        }, 500);
    });
    $(document).ready(function () {
        littleo_button_parallax();
        littleo_backtotop_progess_bar();
        littleo_bgr_hv();
        littleo_type_file_upload();
        littleo_zoom_point();
        littleo_scroll_checkp_blog();

        $('.pxl-circle-svg svg').each(function() {
            var linearGradient = $(this).find('.linear-dot1');
            if (linearGradient.length > 0) {
                var linearGradientId = linearGradient.attr('id');
            }
            var linearGradient1 = $(this).find('.linear-dot2');
            if (linearGradient1.length > 0) {
              var linearGradientId1 = linearGradient1.attr('id');
          }
          littleo_circle_svg(this,linearGradientId,linearGradientId1);
      });

        $('.pxl-nav-vertical .sub-menu').each(function () {
            var element = $(this);
            var offsetTop = element.offset().top;
            element.css('margin-top', `-${offsetTop}px`);
        });


        $(window).on('scroll', function () {
            let windowHeight = $(window).height();
            let scrollPosition = $(window).scrollTop();
            let hasActiveSection = false;
            $('[id^="ss-ct-"]').each(function () {
                let section = $(this);
                let sectionOffset = section.offset().top;
                let sectionHeight = section.outerHeight();
                if (
                    scrollPosition + windowHeight / 2 >= sectionOffset &&
                    scrollPosition + windowHeight / 2 <= sectionOffset + sectionHeight
                    ) {
                    let sectionId = section.attr('id');
                let targetClass = '.' + sectionId;
                $('.pxl-image_list .active').removeClass('active');
                $(targetClass).addClass('active');
                hasActiveSection = true; 
            }
        });
            if (!hasActiveSection) {
            }
        });


        $('.layout-portfolio-list-2 .pxl-post--inner').first().addClass('active');
        $('.layout-portfolio-list-2 .pxl-post--inner').on('click', function () {
            $('.layout-portfolio-list-2 .pxl-post--inner').removeClass('active');
            $(this).addClass('active');
        });

        /* Login */
        $('.pxl-icon--users .icon-user').on('click', function () {
            if( $(this).parent().hasClass('active')){
                $(this).parent().removeClass('active');
            }else{
                $(this).parent().addClass('active');
            }      
        });
        $('.pxl-icon--users .btn-action').on('click', function () {
            $(this).parent().addClass('deactive');
        });
        $('.pxl-icon--users .btn-action.act-login').on('click', function () {
            $(this).parent().parent().find('.pxl-user-login').removeClass('hide');
            $(this).parent().parent().find('.wrap-form-action').removeClass('hide');
        });
        $('.pxl-icon--users .btn-action.act-register').on('click', function () {
            $(this).parent().parent().find('.pxl-user-register').removeClass('hide');
            $(this).parent().parent().find('.wrap-form-action').removeClass('hide');
        });
        $('.btn-sign-up').on('click', function () {
            $(this).parents('.wrap-form-action').find('.pxl-user-register').removeClass('hide');
            $(this).parents('.wrap-form-action').find('.pxl-user-login').addClass('hide');
        });
        $('.btn-sign-in').on('click', function () {
            $(this).parents('.wrap-form-action').find('.pxl-user-login').removeClass('hide');
            $(this).parents('.wrap-form-action').find('.pxl-user-register').addClass('hide');
        });
        /* Start Menu Mobile */
        // Ratna's shared mobile header is initialized by /shared-layout.js.
        // Do not add a second set of submenu toggles or click handlers to it.
        // The original theme handler remains available for any non-shared
        // Littleo header used elsewhere.
        var ratnaSharedMobileHeader = document.getElementById('pxl-header-mobile');
        var ratnaSharedNavigationOwnsMenu = window.RATNA_SHARED_MOBILE_NAVIGATION === true ||
            (ratnaSharedMobileHeader && ratnaSharedMobileHeader.getAttribute('data-ratna-nav-managed') === 'true');
        if (!ratnaSharedNavigationOwnsMenu) {
            $('.pxl-header-menu li.menu-item-has-children').each(function () {
                if (!$(this).children('.pxl-menu-toggle').length) {
                    $(this).append('<span class="pxl-menu-toggle"></span>');
                }
            });
            $('.pxl-menu-toggle').on('click', function () {
                if( $(this).hasClass('active')){
                    $(this).closest('ul').find('.pxl-menu-toggle.active').toggleClass('active');
                    $(this).closest('ul').find('.sub-menu.active').toggleClass('active').slideToggle();
                }else{
                    $(this).closest('ul').find('.pxl-menu-toggle.active').toggleClass('active');
                    $(this).closest('ul').find('.sub-menu.active').toggleClass('active').slideToggle();
                    $(this).toggleClass('active');
                    $(this).parent().find('> .sub-menu').toggleClass('active');
                    $(this).parent().find('> .sub-menu').slideToggle();
                }
            });

            $("#pxl-nav-mobile, .pxl-anchor-mobile-menu").on('click', function () {
                $(this).toggleClass('active');
                $('body').toggleClass('body-overflow');
                $('.pxl-header-menu').toggleClass('active');
            });

            $(".pxl-menu-close, .pxl-header-menu-backdrop, #pxl-header-mobile .pxl-menu-primary a.is-one-page, .pxl-nav-vertical .pxl-menu-primary a.is-one-page").on('click', function () {
                $(this).parents('.pxl-header-main').find('.pxl-header-menu').removeClass('active');
                $('#pxl-nav-mobile').removeClass('active');
                $('.pxl-hidden-panel-popup').removeClass('active');
                $('body').toggleClass('body-overflow');
            });
        }
        /* End Menu Mobile */

        $(".comments-area .btn-submit").append('<i aria-hidden="true" class="bootstrap-icons bi-arrow-right-short"></i>');
        /* Mega Menu Max Height */
        var m_h_mega = $('li.pxl-megamenu > .sub-menu > .pxl-mega-menu-elementor').outerHeight();
        var w_h_mega = $(window).height();
        var w_h_mega_css = w_h_mega - 120;
        if(m_h_mega > w_h_mega) {
            $('li.pxl-megamenu > .sub-menu > .pxl-mega-menu-elementor').css('max-height', w_h_mega_css + 'px');
            $('li.pxl-megamenu > .sub-menu > .pxl-mega-menu-elementor').css('overflow-x', 'scroll');
        }
        // Active Mega Menu Hover
        $('li.pxl-megamenu').hover(function(){
            $(this).parents('.elementor-section').addClass('section-mega-active');
        },function(){
            $(this).parents('.elementor-section').removeClass('section-mega-active');
        });
        /* End Mega Menu Max Height */
        //custom form

        /* Search Popup */
        var $search_wrap_init = $("#pxl-search-popup");
        var search_field = $('#pxl-search-popup .search-field');
        var $body = $('body');

        $(".pxl-search-popup-button").on('click', function(e) {
            if (!$search_wrap_init.hasClass('active')) {
                $search_wrap_init.addClass('active');
                setTimeout(function() { search_field.get(0).focus(); }, 500);
            } else if (search_field.val() === '') {
                $search_wrap_init.removeClass('active');
                search_field.get(0).focus();
            }
            e.preventDefault();
            return false;
        });

        $(".pxl-subscribe-popup .pxl-item--overlay, .pxl-subscribe-popup .pxl-item--close").on('click', function (e) {
            $(this).parents('.pxl-subscribe-popup').removeClass('pxl-active');
            e.preventDefault();
            return false;
        });

        $("#pxl-search-popup .pxl-item--overlay, #pxl-search-popup .pxl-item--close").on('click', function (e) {
            $body.addClass('pxl-search-out-anim');
            setTimeout(function () {
                $body.removeClass('pxl-search-out-anim');
            }, 800);
            setTimeout(function () {
                $search_wrap_init.removeClass('active');
            }, 800);
            e.preventDefault();
            return false;
        });

        /* Scroll To Top */
        $('.pxl-scroll-top').on('click', function () {
            $('html, body').animate({scrollTop: 0}, 1200);
            $(this).parents('.pxl-wapper').find('.elementor > .pin-spacer').addClass('scroll-top-active');
            return false;
        });

        /* Animate Time Delay */
        $('.pxl-grid-masonry').each(function () {
            var eltime = 80;
            var elt_inner = $(this).children().length;
            var _elt = elt_inner - 1;
            $(this).find('> .pxl-grid-item > .wow').each(function (index, obj) {
                $(this).css('animation-delay', eltime + 'ms');
                if (_elt === index) {
                    eltime = 80;
                    _elt = _elt + elt_inner;
                } else {
                    eltime = eltime + 80;
                }
            });
        });


        $('.btn-text-nanuk').each(function () {
            var eltime = 0.05;
            var elt_inner = $(this).children().length;
            var _elt = elt_inner - 1;
            $(this).find('> .pxl--btn-text > span').each(function (index, obj) {
                $(this).css('animation-delay', eltime + 's');
                eltime = eltime + 0.05;
            });
        });

        $('.btn-text-smoke').each(function () {
            var eltime = 0.05;
            var elt_inner = $(this).children().length;
            var _elt = elt_inner - 1;
            $(this).find('> .pxl--btn-text > span > span > span').each(function (index, obj) {
                $(this).css('--d', eltime + 's');
                eltime = eltime + 0.05;
            });
        });

        $('.btn-text-reverse .pxl-text--front, .btn-text-reverse .pxl-text--back').each(function () {
            var eltime = 0.05;
            var elt_inner = $(this).children().length;
            var _elt = elt_inner - 1;
            $(this).find('.pxl-text--inner > span').each(function (index, obj) {
                $(this).css('transition-delay', eltime + 's');
                eltime = eltime + 0.05;
            });
        });
        
        /* End Animate Time Delay */

        /* Lightbox Popup */
        $('.pxl-action-popup').magnificPopup({
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: false,
            fixedContentPos: false
        });

        $('.pxl-gallery-lightbox').each(function () {
            $(this).magnificPopup({
                delegate: 'a.lightbox',
                type: 'image',
                gallery: {
                    enabled: true
                },
                mainClass: 'mfp-fade',
            });
        });

        /* Page Title Parallax */
        if($('#pxl-page-title-default').hasClass('pxl--parallax')) {
            $(this).stellar();
        }

        /* Cart Sidebar Popup */
        $(".pxl-cart-sidebar-button").on('click', function () {
            $('body').addClass('body-overflow');
            $('#pxl-cart-sidebar').addClass('active');
        });
        $("#pxl-cart-sidebar .pxl-popup--overlay, #pxl-cart-sidebar .pxl-item--close").on('click', function () {
            $('body').removeClass('body-overflow');
            $('#pxl-cart-sidebar').removeClass('active');
        });
        /* Hover Active Item */
        $('.pxl--widget-hover').each(function () {
            $(this).hover(function () {
                $(this).parents('.elementor-row').find('.pxl--widget-hover').removeClass('pxl--item-active');
                $(this).parents('.elementor-container').find('.pxl--widget-hover').removeClass('pxl--item-active');
                $(this).addClass('pxl--item-active');
            });
        });
        /* Hover Active button */

        /* Start Icon Bounce */
        var boxEls = $('.el-bounce, .pxl-image-effect1, .el-effect-zigzag');
        $.each(boxEls, function(boxIndex, boxEl) {
            loopToggleClass(boxEl, 'active');
        });

        function loopToggleClass(el, toggleClass) {
            el = $(el);
            let counter = 0;
            if (el.hasClass(toggleClass)) {
                waitFor(function () {
                    counter++;
                    return counter == 2;
                }, function () {
                    counter = 0;
                    el.removeClass(toggleClass);
                    loopToggleClass(el, toggleClass);
                }, 'Deactivate', 1000);
            } else {
                waitFor(function () {
                    counter++;
                    return counter == 3;
                }, function () {
                    counter = 0;
                    el.addClass(toggleClass);
                    loopToggleClass(el, toggleClass);
                }, 'Activate', 1000);
            }
        }

        function waitFor(condition, callback, message, time) {
            if (message == null || message == '' || typeof message == 'undefined') {
                message = 'Timeout';
            }
            if (time == null || time == '' || typeof time == 'undefined') {
                time = 100;
            }
            var cond = condition();
            if (cond) {
                callback();
            } else {
                setTimeout(function() {
                    waitFor(condition, callback, message, time);
                }, time);
            }
        }
        /* End Icon Bounce */

        /* Image Effect */
        if($('.pxl-image-tilt').length){
            $('.pxl-image-tilt').parents('.elementor-top-section').addClass('pxl-image-tilt-active');
            $('.pxl-image-tilt').each(function () {
                var pxl_maxtilt = $(this).data('maxtilt'),
                pxl_speedtilt = $(this).data('speedtilt'),
                pxl_perspectivetilt = $(this).data('perspectivetilt');
                VanillaTilt.init(this, {
                    max: pxl_maxtilt,
                    speed: pxl_speedtilt,
                    perspective: pxl_perspectivetilt
                });
            });
        }

        /* Select Theme Style */
        $('.wpcf7-select').each(function(){
            var $this = $(this), numberOfOptions = $(this).children('option').length;

            $this.addClass('pxl-select-hidden'); 
            $this.wrap('<div class="pxl-select"></div>');
            $this.after('<div class="pxl-select-higthlight"></div>');

            var $styledSelect = $this.next('div.pxl-select-higthlight');
            $styledSelect.text($this.children('option').eq(0).text());

            var $list = $('<ul />', {
                'class': 'pxl-select-options'
            }).insertAfter($styledSelect);

            for (var i = 0; i < numberOfOptions; i++) {
                $('<li />', {
                    text: $this.children('option').eq(i).text(),
                    rel: $this.children('option').eq(i).val()
                }).appendTo($list);
            }

            var $listItems = $list.children('li');

            $styledSelect.on('click', function(e) {
                e.stopPropagation();
                $('div.pxl-select-higthlight.active').not(this).each(function(){
                    $(this).removeClass('active').next('ul.pxl-select-options').addClass('pxl-select-lists-hide');
                });
                $(this).toggleClass('active');
            });

            $listItems.on('click', function(e) {
                e.stopPropagation();
                $styledSelect.text($(this).text()).removeClass('active');
                $this.val($(this).attr('rel'));
            });

            $(document).on('click', function() {
                $styledSelect.removeClass('active');
            });

        });

        /* Nice Select */
        $('.woocommerce-ordering .orderby, #pxl-sidebar-area select, .variations_form.cart .variations select, .pxl-open-table select, .pxl-nice-select').each(function () {
            $(this).niceSelect();
        });

        $('.pxl-post-list .nice-select').each(function () {
            $(this).niceSelect();
        });

        /* Typewriter */
        if($('.pxl-title--typewriter').length) {
            function typewriterOut(elements, callback)
            {
                if (elements.length){
                    elements.eq(0).addClass('is-active');
                    elements.eq(0).delay( 3000 );
                    elements.eq(0).removeClass('is-active');
                    typewriterOut(elements.slice(1), callback);
                }
                else {
                    callback();
                }
            }

            function typewriterIn(elements, callback)
            {
                if (elements.length){
                    elements.eq(0).addClass('is-active');
                    elements.eq(0).delay( 3000 ).slideDown(3000, function(){
                        elements.eq(0).removeClass('is-active');
                        typewriterIn(elements.slice(1), callback);
                    });
                }
                else {
                    callback();
                }
            }

            function typewriterInfinite(){
                typewriterOut($('.pxl-title--typewriter .pxl-item--text'), function(){ 
                    typewriterIn($('.pxl-title--typewriter .pxl-item--text'), function(){
                        typewriterInfinite();
                    });
                });
            }
            $(function(){
                typewriterInfinite();
            });
        }
        /* End Typewriter */

        /* Section Particles */      
        setTimeout(function() {
            $(".pxl-row-particles").each(function() {
                particlesJS($(this).attr('id'), {
                  "particles": {
                    "number": {
                        "value": $(this).data('number'),
                    },
                    "color": {
                        "value": $(this).data('color')
                    },
                    "shape": {
                        "type": "circle",
                    },
                    "size": {
                        "value": $(this).data('size'),
                        "random": $(this).data('size-random'),
                    },
                    "line_linked": {
                        "enable": false,
                    },
                    "move": {
                        "enable": true,
                        "speed": 2,
                        "direction": $(this).data('move-direction'),
                        "random": true,
                        "out_mode": "out",
                    }
                },
                "retina_detect": true
            });
            });
        }, 400);

        //add class scroll image
        $('.pxl-image-scroll .wrap-image .pxl-item--image').each(function() {
            if (!$(this).hasClass('active')) {
                $(this).addClass('active');
                return false;
            }
        });
        $('.pxl-image-scroll .wrap-content .title:first-child').addClass('active');

        /* Get checked input - Mailchimpp */
        $('.mc4wp-form input:checkbox').change(function(){
            if($(this).is(":checked")) {
                $('.mc4wp-form').addClass("pxl-input-checked");
            } else {
                $('.mc4wp-form').removeClass("pxl-input-checked");
            }
        });

        /* Scroll to content */
        $('.pxl-link-to-section .btn').on('click', function(e) {
            var id_scroll = $(this).attr('href');
            var offsetScroll = $('.pxl-header-elementor-sticky').outerHeight();
            e.preventDefault();
            $("html, body").animate({ scrollTop: $(id_scroll).offset().top - offsetScroll }, 600);
        });

        // Hover Item Active
        $( ".pxl-post-modern1 .pxl-post--content .pxl-post--item" )
        .on( "mouseenter", function() {
            $(this).addClass("active");          
            $(".pxl-post-modern1 .pxl-post--images .pxl-post--featured").removeClass('active');       
            var selected_item = $(this).find(".pxl-content--inner").attr("data-image");
            $(selected_item).addClass('active').removeClass('non-active');
        } )
        .on( "mouseleave", function() {
            $(".pxl-post-modern1 .pxl-post--content .pxl-post--item").removeClass('active');
            $(".pxl-post-modern1 .pxl-post--images .pxl-post--featured").removeClass('non-active');
            var selected_item = $(this).find(".pxl-content--inner").attr("data-image");
            $(selected_item).removeClass('active').addClass('non-active');
        } 
        );

        // Hover Overlay Effect
        $('.pxl-overlay-shake').mousemove(function(event){ 
            var offset = $(this).offset();
            var W = $(this).outerWidth();
            var X = (event.pageX - offset.left);
            var Y = (event.pageY - offset.top);
            $(this).find('.pxl-overlay--color').css({
                'top' : + Y + 'px',
                'left' : + X + 'px'
            });
        });


        /* Social Button Click */
        $('.pxl-social--button').on('click', function () {
            $(this).toggleClass('active');
        });
        $(document).on('click', function (e) {
            if (e.target.className == 'pxl-social--button active')
                $('.pxl-social--button').removeClass('active');
        });

        // Header Home 2
        $('#home-2-header').append('<span class="pxl-header-divider1"></span><span class="pxl-header-divider2"></span><span class="pxl-header-divider3"></span><span class="pxl-header-divider4"></span>');
        $('#home-2-header-sticky').append('<span class="pxl-header-divider2"></span><span class="pxl-header-divider4"></span>');

    });

$(document).on('click', function(event) {
    if (!$(event.target).closest('.pxl-icon--users.active').length) {
        $('.pxl-icon--users.active').removeClass('active');
    }
});
jQuery(document).ajaxComplete(function(event, xhr, settings){
    littleo_shop_quantity();
    littleo_height_ct_grid();
    littleo_bgr_hv();
    littleo_image_effect_parallax();
});

$('.pxl-post-reveal').each(function() {
        const $reveal = $(this);
        $reveal.find('.pxl-item--title').on('mouseenter', function() {
            const index = $(this).index();
            $reveal.find('.pxl-item--title, .pxl-post--inner').removeClass('active');
            $(this).addClass('active');
            $reveal.find('.pxl-post--inner').eq(index).addClass('active');
        });
    });

jQuery( document ).on( 'updated_wc_div', function() {
    littleo_shop_quantity();
} );

/* Header Sticky */
function littleo_header_sticky() {
    if($('#pxl-header-elementor').hasClass('is-sticky')) {
        if (pxl_scroll_top > 100) {
            $('.pxl-header-elementor-sticky.pxl-sticky-stb').addClass('pxl-header-fixed');
            $('#pxl-header-mobile').addClass('pxl-header-mobile-fixed');
        } else {
            $('.pxl-header-elementor-sticky.pxl-sticky-stb').removeClass('pxl-header-fixed');
            $('#pxl-header-mobile').removeClass('pxl-header-mobile-fixed');
        }

        if (pxl_scroll_status == 'up' && pxl_scroll_top > 100) {
            $('.pxl-header-elementor-sticky.pxl-sticky-stt').addClass('pxl-header-fixed');
        } else {
            $('.pxl-header-elementor-sticky.pxl-sticky-stt').removeClass('pxl-header-fixed');
        }
    }

    $('.pxl-header-elementor-sticky').parents('body').addClass('pxl-header-sticky');
}

function littleo_moving_blur() {

    const $wrap = $('.circle-blur');
    const $blur = $wrap.find('.moving-blur');

    if (!$blur.length) return;

    function moveRandom(el, parent) {

        if (el.data('hover')) return;

        const maxX = parent.width() - el.width();
        const maxY = parent.height() - el.height();

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        gsap.to(el, {
            x: x,
            y: y,
            duration: 3 + Math.random() * 2,
            ease: "power1.inOut",
            onComplete: () => moveRandom(el, parent)
        });
    }

    $blur.each(function () {

        const el = $(this);
        const parent = el.closest('.circle-blur');

        // ===== RANDOM MOVE BAN ĐẦU =====
        moveRandom(el, parent);

        // ===== LERP SYSTEM =====
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;

        let isHover = false;

        parent.on('mouseenter', function () {
            isHover = true;
            el.data('hover', true);
            gsap.killTweensOf(el);
        });

        parent.on('mousemove', function (e) {

            const rect = parent[0].getBoundingClientRect();

            targetX = e.clientX - rect.left - el.width() / 2;
            targetY = e.clientY - rect.top - el.height() / 2;
        });

        parent.on('mouseleave', function () {
            isHover = false;
            el.data('hover', false);
            moveRandom(el, parent);
        });

        // ===== LOOP MƯỢT =====
        gsap.ticker.add(() => {

            if (!isHover) return;

            currentX += (targetX - currentX) * 0.15;
            currentY += (targetY - currentY) * 0.15;

            gsap.set(el, {
                x: currentX,
                y: currentY
            });
        });

    });
}

function NMN_fade() {

    gsap.registerPlugin(ScrollTrigger);

    const configs = [
        {
            selector: '.NMNfade',
            from: { opacity: 0, y: 60, scale: 0.95, filter: "blur(4px)" }
        },
        {
            selector: '.NMNfade-slow',
            from: { opacity: 0.3, y: 30, scale: 0.7, filter: "blur(4px)" }
        },
        {
            selector: '.NMNfade-left',
            from: { opacity: 0, x: -80, filter: "blur(4px)" }
        },
        {
            selector: '.NMNfade-right',
            from: { opacity: 0, x: 80, filter: "blur(4px)" }
        },
        {
            selector: '.NMNfade-right2',
            from: { opacity: 0, x: 120, y: 80, filter: "blur(4px)" }
        }
    ];

    configs.forEach(cfg => {
        gsap.utils.toArray(cfg.selector).forEach((el) => {

            gsap.fromTo(el,
                {
                    ...cfg.from,
                    force3D: true
                },
                {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 0.6,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        end: "top 60%",
                        scrub: 0.6, // 👈 bí mật mượt nằm ở đây
                    }
                }
            );

        });
    });
}
function NMN_text_effect() {

  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll('.NMN-text-effect').forEach(el => {

    if (el._done) return;
    el._done = 1;

    const chars = Array.from(el.textContent.trim());
    const n = chars.length;
    const mid = Math.floor(n / 2);

    el.innerHTML = '';

    const spans = [];

    chars.forEach((ch, i) => {

      const span = document.createElement('span');

      span.textContent = ch;
      span.style.display = 'inline-block';

      el.appendChild(span);

      spans.push(span);

    });

    gsap.fromTo(spans,
      {
        y: 80,
      },
      {
        y: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: {
          each: 0.07,
          from: "center"
        },

        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          toggleActions: "play none none reset"
        }
      }
    );

  });

  ScrollTrigger.refresh();

}

function littleo_equal_width() {

    const isMobile = window.innerWidth <= 575;

    $('.pxl-text-carousel2 .pxl-wrapper').each(function(){

        const items = $(this).find('.pxl-item');
        const count = items.length;

        if(count === 0) return;

        // 📱 MOBILE → bỏ GSAP + reset width
        if (isMobile) {
            items.css('width', '100%'); // hoặc auto tùy layout bạn
            return;
        }

        // 💻 DESKTOP → chạy bình thường
        const width = 100 / count;
        items.css('width', width + '%');

    });
}
/* Header Mobile */
function littleo_header_mobile() {
    var h_header_mobile = $('#pxl-header-elementor').outerHeight();
    if(pxl_window_width < 1199) {
        $('#pxl-header-elementor').css('min-height', h_header_mobile + 'px');
    }
}

/* Scroll To Top */
function littleo_scroll_to_top() {
    if (pxl_scroll_top < pxl_window_height) {
        $('.pxl-scroll-top').addClass('pxl-off').removeClass('pxl-on');
    }
    if (pxl_scroll_top > pxl_window_height) {
        $('.pxl-scroll-top').addClass('pxl-on').removeClass('pxl-off');
    }
}

/* Footer Fixed */
function littleo_footer_fixed() {
    setTimeout(function(){
        var h_footer = $('.pxl-footer-fixed #pxl-footer-elementor').outerHeight() - 1;
        $('.pxl-footer-fixed #pxl-main').css('margin-bottom', h_footer + 'px');
    }, 600);
}

    /* Image Slip */
    function littleo_post_slip() {
        var windowHeight = window.innerHeight;
        var windowWidth = window.innerWidth;
        var scrollTop = $(window).scrollTop();

        jQuery('.pxl-post-image--track').each(function () {
            var topLimit = parseFloat(jQuery('.pxl-post-image--block').first().css('top'));
            var bottomLimit = parseFloat(jQuery('.pxl-post-image--block').first().outerHeight())
                + parseFloat(jQuery('.pxl-post-block_2').css('margin-top'));

            jQuery('.pxl-post-image--block').removeClass('end').each(function (is) {
                var currentTop = jQuery(this).offset().top - scrollTop - topLimit;

                var c = parseFloat(currentTop / bottomLimit);
                if (c < 0) c = 0;
                else if (c > 1) c = 1;

                if (c == 0 || is == 0){
                    jQuery(this).addClass('active');

                } else jQuery(this).removeClass('active');

                if (c < .5 || is == 0) jQuery(this).addClass('preactive');
                else jQuery(this).removeClass('preactive');
            });

            jQuery('.pxl-post-image--block.preactive').slice(0, -1).removeClass('active').addClass('end');
        });

        if ($('.pxl-image-slip, .pxl-post-slip').length) {
            var offsetTop = $('.pxl-image-slip, .pxl-post-slip').offset().top + (windowWidth >= 1200 ? 500 : 100) - windowHeight;
            if ((scrollTop >= offsetTop) && !pxl_image_slip) {
                for (var i = 1; i <= 20; i++) {
                    setTimeout(function(index) {
                        $(".pxl-post-block_" + index).addClass("slip-active");
                    }, 100 * i, i);
                }

                pxl_image_slip = true;
            }
        }
    }

/* WooComerce Quantity */
function littleo_shop_quantity() {
    "use strict";
    $('#pxl-wapper .quantity').each(function() {
        $(this).find('.quantity-icon').remove();
        $(this).append(
            '<span class="quantity-icon quantity-down pxl-icon--minus"></span>' +
            '<span class="quantity-icon quantity-up pxl-icon--plus"></span>'
        );
    });
    $('.quantity-up').on('click', function () {
        $(this).parents('.quantity').find('input[type="number"]').get(0).stepUp();
        $(this).parents('.woocommerce-cart-form').find('.actions .button').removeAttr('disabled');
    });
    $('.quantity-down').on('click', function () {
        $(this).parents('.quantity').find('input[type="number"]').get(0).stepDown();
        $(this).parents('.woocommerce-cart-form').find('.actions .button').removeAttr('disabled');
    });
    $('.quantity-icon').on('click', function () {
        var quantity_number = $(this).parents('.quantity').find('input[type="number"]').val();
        var add_to_cart_button = $(this).parents( ".product, .woocommerce-product-inner" ).find(".add_to_cart_button");
        add_to_cart_button.attr('data-quantity', quantity_number);
        add_to_cart_button.attr("href", "?add-to-cart=" + add_to_cart_button.attr("data-product_id") + "&quantity=" + quantity_number);
    });
    $('.woocommerce-cart-form .actions .button').removeAttr('disabled');
}

/* Menu Responsive Dropdown */
function littleo_submenu_responsive() {
    var $littleo_menu = $('.pxl-header-elementor-main, .pxl-header-elementor-sticky');
    $littleo_menu.find('.pxl-menu-primary li').each(function () {
        var $littleo_submenu = $(this).find('> ul.sub-menu');
        if ($littleo_submenu.length == 1) {
            if ( ($littleo_submenu.offset().left + $littleo_submenu.width() + 0 ) > $(window).width()) {
                $littleo_submenu.addClass('pxl-sub-reverse');
            }
        }
    });
}

function littleo_panel_anchor_toggle(){
    'use strict';
    $(document).on('click','.pxl-anchor-button',function(e){
        e.preventDefault();
        e.stopPropagation();
        var target = $(this).attr('data-target');
        $(target).toggleClass('active');
        $('body').addClass('body-overflow');
        $('.pxl-popup--conent .wow').addClass('animated').removeClass('aniOut');
        $('.pxl-popup--conent .fadeInPopup').removeClass('aniOut');
        if($(target).find('.pxl-search-form').length > 0){
            setTimeout(function(){
                $(target).find('.pxl-search-form .pxl-search-field').focus();
            },1000);
        }
    });

    $(document).on('click','.pxl-button.pxl-atc-popup > .btn , .pxl-team-grid .pxl-item--image > a, .pxl-team-carousel1 .pxl-item--image > a',function(e){
        $('.pxl-page-popup').removeClass('active');
        e.preventDefault();
        e.stopPropagation();
        var target = $(this).attr('data-target');
        $(target).toggleClass('active');
        $('body').addClass('body-overflow');
    });

    $('.pxl-anchor-button').each(function () {
        var t_target = $(this).attr('data-target');
        var t_delay = $(this).attr('data-delay-hover');
        $(t_target).find('.pxl-popup--conent').css('transition-delay', t_delay + 'ms');
        $(t_target).find('.pxl-popup--overlay').css('transition-delay', t_delay + 'ms');
    });

    $(".pxl-hidden-panel-popup .pxl-popup--overlay, .pxl-hidden-panel-popup .pxl-close-popup").on('click', function () {
        $('body').removeClass('body-overflow');
        $('.pxl-hidden-panel-popup').removeClass('active');
        $('.pxl-popup--conent .wow').addClass('aniOut').removeClass('animated');
        $('.pxl-popup--conent .fadeInPopup').addClass('aniOut');
    });





    $(".pxl-icon-box6 .btn-show-more").on('click', function () {
        $(this).parents('.pxl-icon-box6').addClass('active');
        $(this).parents('.pxl-icon-box6').find('.content-2').addClass('active');
    });


    $(".pxl-popup--close").on('click', function () {
        $('body').removeClass('body-overflow');
        $(this).parent().removeClass('active');
    });
    $(".pxl-close-popup").on('click', function () {
        $('body').removeClass('body-overflow');
        $('.pxl-page-popup').removeClass('active');
    });
}

    /* Page Title Scroll Opacity */
    function littleo_ptitle_scroll_opacity() {
        var divs = $('#pxl-page-title-elementor.pxl-scroll-opacity .elementor-widget'),
        limit = $('#pxl-page-title-elementor.pxl-scroll-opacity').outerHeight();
        if (pxl_scroll_top <= limit) {
            divs.css({ 'opacity' : (1 - pxl_scroll_top/limit)});
        }
    }

    /* Slider Column Offset */
    function littleo_slider_column_offset() {
        var content_w = ($('#pxl-main').width() - 1200) / 2;
        if (pxl_window_width > 1200) {
            $('.pxl-slider2 .pxl-item--left').css('padding-left', content_w + 'px');
        }
    }

    /* Preloader Default */
    $.fn.extend({
        jQueryImagesLoaded: function () {
        var $imgs = this.find('img[src!=""]')

        if (!$imgs.length) {
            return $.Deferred()
            .resolve()
            .promise()
        }

        var dfds = []

        $imgs.each(function () {
            var dfd = $.Deferred()
            dfds.push(dfd)
            var img = new Image()
            img.onload = function () {
                dfd.resolve()
            }
            img.onerror = function () {
                dfd.resolve()
            }
            img.src = this.src
        })

        return $.when.apply($, dfds)
    }
    })

    //hiệu ứng img di chuyển theo trỏ chuột cho image carousel
    function littleo_img_covermouse() {
        const section = document.querySelector('.pxl-image-cover--mouse');
        if (!section) return;

        const images = [...section.querySelectorAll('img')];
        if (images.length === 0) return;

        const MathUtils = {
            lerp: (a, b, n) => (1 - n) * a + n * b,
            distance: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1)
        };

        let mousePos = { x: 0, y: 0 };
        let lastMousePos = { x: 0, y: 0 };
        let cacheMousePos = { x: 0, y: 0 };
        let imgIndex = 0;
        let zIndexVal = 1;
        const threshold = 100;

        section.addEventListener('mousemove', (ev) => {
            const rect = section.getBoundingClientRect();
            mousePos = {
                x: ev.clientX - rect.left,
                y: ev.clientY - rect.top
            };
        });

        function getMouseRotation(current, last) {
            const dx = current.x - last.x;
            const dy = current.y - last.y;
            return {
                horizontal: Math.min(Math.max(-dx / 10, -10), 10),
                vertical: Math.min(Math.max(-dy / 10, -5), 5)
            };
        }

        function isImageActive(el) {
            return gsap.getTweensOf(el).length > 0 || el.style.opacity !== "0";
        }

        function showNextImage() {
            const img = images[imgIndex];
            const rect = img.getBoundingClientRect();
            gsap.killTweensOf(img);

            const rot = getMouseRotation(mousePos, lastMousePos);
            const rotation = rot.horizontal + rot.vertical;

            gsap.timeline()
                .set(img, {
                    opacity: 1,
                    scale: 1,
                    zIndex: zIndexVal,
                    x: cacheMousePos.x - rect.width / 2,
                    y: cacheMousePos.y - rect.height / 2,
                    rotation
                })
                .to(img, {
                    duration: 0.9,
                    ease: "expo.out",
                    scale: 1,
                    x: mousePos.x - rect.width / 2,
                    y: mousePos.y - rect.height / 2,
                    rotation
                }, 0)
                .to(img, {
                    duration: 1,
                    ease: "power1.out",
                    opacity: 0,
                    rotation
                }, 0.6)
                .to(img, {
                    duration: 1,
                    ease: "expo.in",
                    opacity: 0,
                    y: "+=200",
                    x: "+=" + (Math.random() * 80 - 40),
                    rotation: "+=" + (Math.random() * 60 - 30),
                    scale: 0.2
                }, 0.3);
        }

        function render() {
            const distance = MathUtils.distance(mousePos.x, mousePos.y, lastMousePos.x, lastMousePos.y);

            cacheMousePos.x = MathUtils.lerp(cacheMousePos.x || mousePos.x, mousePos.x, 0.1);
            cacheMousePos.y = MathUtils.lerp(cacheMousePos.y || mousePos.y, mousePos.y, 0.1);

            if (distance > threshold) {
                showNextImage();
                zIndexVal++;
                imgIndex = (imgIndex + 1) % images.length;
                lastMousePos = { ...mousePos };
            }

            requestAnimationFrame(render);
        }

        images.forEach(img => {
            gsap.set(img, { opacity: 0, scale: 1 });
        });

        render();
    }
    //end


function littleo_image_effect_parallax() {
    const els = $('.pxl-image-scale-parallax');
    if (!els.length) return;
    $(els).on({
      mousemove(e) {
          const img = $(this).find('img');
          if (!img.length) return;
          const rect = this.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const moveX = (x - rect.width / 2) * 0.15;
          const moveY = (y - rect.height / 2) * 0.15;
          gsap.to(img, {
            x: moveX,
            y: moveY,
            scale: 1.15,
            duration: 0.25,
            ease: "none",
        });
      },
      mouseleave() {
          const img = $(this).find('img');
          if (!img.length) return;
          gsap.to(img, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.25,
            ease: "none",
        });
      },
  });
}

function littleo_circle_svg(element, linearGradientId, linearGradientId1) {
    var activeWidth = window.innerWidth || document.documentElement.clientWidth;
    if (activeWidth <= 1200) {
        return;
    }
    var svgEl = Snap(element);
    if (!svgEl) {
        return;
    }
    var size = 4;
    var filter = svgEl.filter(Snap.filter.shadow(0, 4, 30, 'rgba(0, 255, 255, 0.6)')).addClass('filter1');
    var filter1 = svgEl.filter(Snap.filter.shadow(0, 4, 30, 'rgba(0, 255, 255, 0.1)')).addClass('filter2');
    var circle1 = svgEl.circle(0, 0, size * 1);
    var linearGradient = svgEl.select('.pxl-circle-svg svg .' + linearGradientId);

    circle1.attr({ id: 'circle1', class: 'dot', fill: 'url(#' + linearGradientId + ')' });
    circle1.attr({ filter: filter });

    var circle2 = svgEl.circle(0, 0, size * 1);
    circle2.attr({ id: 'circle2', class: 'dot', fill: 'url(#' + linearGradientId1 + ')' });
    circle2.attr({ filter: filter1 });

    var dotEl1 = svgEl.select('#circle1');
    var dotEl2 = svgEl.select('#circle2');

    var motionPath1 = svgEl.select('path').getTotalLength();
    var motionPath2 = svgEl.select('path').getTotalLength();

    var motionPath1Partial = motionPath1 * 0.7;
    var motionPath2Partial = motionPath2 * 0.7;

    dotEl1.transform('t0,0');
    dotEl2.transform('t0,0');

    var carouselInnerEl = $(".pxl-carousel-inner,.pxl-swiper-arrow");
    var animation1, animation2;
    var isHovered = false;

    function animateDot1(forward) {
        var fromVal, toVal;
        if (forward) {
            fromVal = 0;
            toVal = motionPath1;
        } else {
            fromVal = motionPath2;
            toVal = 0;
        }

        animation1 = Snap.animate(fromVal, toVal, function (val) {
            var point = svgEl.select("path").getPointAtLength(val);
            dotEl1.attr({ cx: point.x, cy: point.y });
        }, 15000, function () {
            if (!isHovered) {
                dotEl1.transform('t0,0');
                animateDot1(true);
            }
        });
    }

    function animateDot2(forward) {
        var fromVal, toVal;
        if (forward) {
            fromVal = motionPath1;
            toVal = 0;
        } else {
            fromVal = 0;
            toVal = motionPath2;
        }

        animation2 = Snap.animate(fromVal, toVal, function (val) {
            var point = svgEl.select("path").getPointAtLength(motionPath2 - val);
            dotEl2.attr({ cx: point.x, cy: point.y });
        }, 15000, function () {
            if (!isHovered) {
                dotEl2.transform('t0,0');
                animateDot2(false);
            }
        });
    }

    animateDot1(true);
    animateDot2(false);
}


/* Button Parallax */
function littleo_button_parallax() {

    $('.btn-text-parallax').on('mousemove', function(e) {
        const bounds = this.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height;
        const deltaX = Math.floor((centerX - e.clientX)) * 0.222;
        const deltaY = Math.floor((centerY - e.clientY)) * 0.333;
        $(this).find('.pxl--btn-text').css({
            transform: 'translate3d('+ deltaX * 0.32 +'px, '+ deltaY * 0.32 +'px, 0px)'
        });
    });
}
function littleo_bgr_parallax() {
    setTimeout(function(){
        jarallax(document.querySelectorAll('.pxl-section-bg-parallax'), {
            speed: 0.2,
        });
    }, 300);
}

function littleo_el_parallax() {
    $('.el-parallax-wrap').on({
        mouseenter: function() {
            const $this = $(this);
            $this.addClass('hovered');
            $this.find('.el-parallax-item').css({
                transition: 'none'
            });
        },
        mouseleave: function() {
            const $this = $(this);
            $this.removeClass('hovered');
            $this.find('.el-parallax-item').css({
                transition: 'transform 0.5s ease',
                transform: 'translate3d(0px, 0px, 0px)'
            });
        },
        mousemove: function(e) {
            const $this = $(this);
            const bounds = this.getBoundingClientRect();
            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;
            const deltaX = (centerX - e.clientX) * 0.07104;
            const deltaY = (centerY - e.clientY) * 0.10656; 
            
            requestAnimationFrame(() => {
                $this.find('.el-parallax-item').css({
                    transform: `translate3d(${deltaX}px, ${deltaY}px, 0px)`
                });
            });
        }
    });
}

function littleo_bgr_hv() {
    $('.pxl-portfolio-carousel2 .pxl-swiper-slide .pxl-post--inner').each(function(){
       var bg = $(this).css('background-image');
       bg = bg.replace('url(','').replace(')','').replace(/\"/gi, "");
       $('.bgr-change').css('background-image', 'url(' + bg + ')');
       $(this).hover(function(){
        var bg = $(this).css('background-image');
        bg = bg.replace('url(','').replace(')','').replace(/\"/gi, "");
        $('.bgr-change').css('background-image', 'url(' + bg + ')');
        $('.bgr-change').addClass('flicker')
        setTimeout(() => {
            $('.bgr-change').removeClass('flicker')
        }, 600)
    });
   });
}
/* Menu Divider Move */
function littleo_menu_divider_move() {
    $('.pxl-nav-menu1.fr-style-box').each(function () {
        var current = $(this).find('.pxl-menu-primary > .current-menu-item, .pxl-menu-primary > .current-menu-parent, .pxl-menu-primary > .current-menu-ancestor');
        if(current.length > 0) {
            var marker = $(this).find('.pxl-divider-move');
            marker.css({
                left: current.position().left,
                width: current.outerWidth(),
                display: "block"
            });
            marker.addClass('active');
            current.addClass('pxl-shape-active');
            if (Modernizr.csstransitions) {
                $(this).find('.pxl-menu-primary > li').mouseover(function () {
                    var self = $(this),
                    offsetLeft = self.position().left,
                    width = self.outerWidth() || current.outerWidth(),
                    left = offsetLeft == 0 ? 0 : offsetLeft || current.position().left;
                    marker.css({
                        left: left,
                        width: width,
                    });
                    marker.addClass('active');
                    current.removeClass('pxl-shape-active');
                });
                $(this).find('.pxl-menu-primary').mouseleave(function () {
                    marker.css({
                        left: current.position().left,
                        width: current.outerWidth()
                    });
                    current.addClass('pxl-shape-active');
                });
            }
        } else {
            var marker = $(this).find('.pxl-divider-move');
            var current = $(this).find('.pxl-menu-primary > li:nth-child(1)');
            marker.css({
                left: current.position().left,
                width: current.outerWidth(),
                display: "block"
            });
            if (Modernizr.csstransitions) {
                $(this).find('.pxl-menu-primary > li').mouseover(function () {
                    var self = $(this),
                    offsetLeft = self.position().left,
                    width = self.outerWidth() || current.outerWidth(),
                    left = offsetLeft == 0 ? 0 : offsetLeft || current.position().left;
                    marker.css({
                        left: left,
                        width: width,
                    });
                    marker.addClass('active');
                });
                $(this).find('.pxl-menu-primary').mouseleave(function () {
                    marker.css({
                        left: current.position().left,
                        width: current.outerWidth()
                    });
                    marker.removeClass('active');
                });
            }
        }
    });
}

/* Back To Top Progress Bar */
function littleo_backtotop_progess_bar() {
    if($('.pxl-scroll-top').length > 0){
        var progressPath = document.querySelector('.pxl-scroll-top path');
        var pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';      
        var updateProgress = function () {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        }
        updateProgress();
        $(window).scroll(updateProgress);   
        var offset = 50;
        var duration = 550;
        $(window).on('scroll', function() {
            if ($(this).scrollTop() > offset) {
                $('.pxl-scroll-top').addClass('active-progress');
            } else {
                $('.pxl-scroll-top').removeClass('active-progress');
            }
        });
    }
}

/* Custom Type File Upload*/
function littleo_type_file_upload() {

    var multipleSupport = typeof $('<input/>')[0].multiple !== 'undefined',
    isIE = /msie/i.test( navigator.userAgent );

    $.fn.pxl_custom_type_file = function() {

        return this.each(function() {

            var $file = $(this).addClass('pxl-file-upload-hidden'),
            $wrap = $('<div class="pxl-file-upload-wrapper">'),
            $button = $('<button type="button" class="pxl-file-upload-button">Choose File</button>'),
            $input = $('<input type="text" class="pxl-file-upload-input" placeholder="No File Choose" />'),
            $label = $('<label class="pxl-file-upload-button" for="'+ $file[0].id +'">Choose File</label>');
            $file.css({
                position: 'absolute',
                opacity: '0',
                visibility: 'hidden'
            });

            $wrap.insertAfter( $file )
            .append( $file, $input, ( isIE ? $label : $button ) );

            $file.attr('tabIndex', -1);
            $button.attr('tabIndex', -1);

            $button.on('click', function () {
                $file.focus().click();
            });

            $file.change(function() {

                var files = [], fileArr, filename;

                if ( multipleSupport ) {
                    fileArr = $file[0].files;
                    for ( var i = 0, len = fileArr.length; i < len; i++ ) {
                        files.push( fileArr[i].name );
                    }
                    filename = files.join(', ');
                } else {
                    filename = $file.val().split('\\').pop();
                }

                $input.val( filename )
                .attr('title', filename)
                .focus();
            });

            $input.on({
                blur: function() { $file.trigger('blur'); },
                keydown: function( e ) {
                    if ( e.which === 13 ) {
                        if ( !isIE ) { 
                            $file.trigger('click'); 
                        }
                    } else if ( e.which === 8 || e.which === 46 ) {
                        $file.replaceWith( $file = $file.clone( true ) );
                        $file.trigger('change');
                        $input.val('');
                    } else if ( e.which === 9 ){
                        return;
                    } else {
                        return false;
                    }
                }
            });

        });

    };
    $('.wpcf7-file[type=file]').pxl_custom_type_file();
}

    //divider blog
function littleo_scroll_checkp_blog($scope){
    $('.pxl-icon-list.style-5,.pxl-icon-box7').each(function () {
        var wcont1 = $(this);


        function checkScrollPosition() {
            var pxl_scroll_top = $(window).scrollTop(),
            viewportBottom = pxl_scroll_top + $(window).height(),
            elementTop = wcont1.offset().top,
            elementBottom = elementTop + wcont1.outerHeight();

            if (elementTop < viewportBottom && elementBottom > pxl_scroll_top) {
                wcont1.addClass('animated');
            }
        }

        checkScrollPosition();

        $(window).on('scroll', function () {
            checkScrollPosition();
        });

    });
}

 //Shop View Grid/List
function littleo_shop_view_layout(){

    $(document).on('click','.pxl-view-layout .view-icon a', function(e){
        e.preventDefault();
        if(!$(this).parent('li').hasClass('active')){
            $('.pxl-view-layout .view-icon').removeClass('active');
            $(this).parent('li').addClass('active');
            $(this).parents('.pxl-content-area').find('ul.products').removeAttr('class').addClass($(this).attr('data-cls'));
        }
    });
}

function littleo_height_ct_grid($scope){
    $('.pxl-icon-box7').each(function () {
        var elementHeight2 = $(this).find(".pxl-item--description").height();
        $(this).find(".pxl-item--description").css("margin-bottom",  "-"+elementHeight2 + "px");     
    });
}
    // Zoom Point
function littleo_zoom_point() {
    $(".pxl-zoom-point").each(function () {

        let scaleOffset = $(this).data('offset');
        let scaleAmount = $(this).data('scale-mount');

        function scrollZoom() {
            const images = document.querySelectorAll("[data-scroll-zoom]");
            let scrollPosY = 0;
            scaleAmount = scaleAmount / 100;

            const observerConfig = {
                rootMargin: "0% 0% 0% 0%",
                threshold: 0
            };

            images.forEach(image => {
                let isVisible = false;
                const observer = new IntersectionObserver((elements, self) => {
                    elements.forEach(element => {
                        isVisible = element.isIntersecting;
                    });
                }, observerConfig);

                observer.observe(image);

                image.style.transform = `scale(${1 + scaleAmount * percentageSeen(image)})`;

                window.addEventListener("scroll", () => {
                    if (isVisible) {
                        scrollPosY = window.pageYOffset;
                        image.style.transform = `scale(${1 +
                        scaleAmount * percentageSeen(image)})`;
                    }
                });
            });

            function percentageSeen(element) {
                const parent = element.parentNode;
                const viewportHeight = window.innerHeight;
                const scrollY = window.scrollY;
                const elPosY = parent.getBoundingClientRect().top + scrollY + scaleOffset;
                const borderHeight = parseFloat(getComputedStyle(parent).getPropertyValue('border-bottom-width')) + parseFloat(getComputedStyle(element).getPropertyValue('border-top-width'));
                const elHeight = parent.offsetHeight + borderHeight;

                if (elPosY > scrollY + viewportHeight) {
                    return 0;
                } else if (elPosY + elHeight < scrollY) {
                    return 100;
                } else {
                    const distance = scrollY + viewportHeight - elPosY;
                    let percentage = distance / ((viewportHeight + elHeight) / 100);
                    percentage = Math.round(percentage);

                    return percentage;
                }
            }
        }

        scrollZoom();

    });
}

    // Fit to Screen
function littleo_fit_to_screen() {
    $('.pxl-gallery-scroll.h-fit-to-screen').each(function () {
        var h_adminbar = 0;
        var h_section_header = 0;
        var h_section_footer = 0;
        if ($('#wpadminbar').length == 1) {
            h_adminbar = $('#wpadminbar').outerHeight();
        }
        if ($('#pxl-header-elementor').length == 1) {
            h_section_header = $('#pxl-header-elementor').outerHeight();
        }
        if ($('#pxl-footer-elementor').length == 1) {
            h_section_footer = $('#pxl-footer-elementor').outerHeight();
        }
        var h_total = pxl_window_height - (h_adminbar + h_section_header + h_section_footer);
        $(this).css('height', h_total + 'px');
    });
}


$(document).on('click', function(event) {
    var clickedElement = $(event.target);
    var divWithClass = $('.pxl-icon-box6.active');
    var divWithClass2 = $('.pxl-icon-box6 .content-2');
    if (clickedElement.hasClass('pxl-icon-box6') && clickedElement.hasClass('active')) {
        return;
    }
    var isClickInsideDiv = divWithClass.has(clickedElement).length > 0;

    if (!isClickInsideDiv) {
        divWithClass.removeClass('active');
        divWithClass2.removeClass('active');
    }
});

$('.wrap-ctf-insurance').each(function () {
    var $wrapper = $(this); 
    $wrapper.find('.wpcf7-list-item').on('click', function() {
        $wrapper.find('.info').removeClass('active');
        var index = $(this).index();
        $wrapper.find('.info').eq(index).addClass('active');
    });
});


})(jQuery);