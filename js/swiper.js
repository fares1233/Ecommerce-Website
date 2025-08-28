var swiper = new Swiper(".swiper", {
    // Optional parameters
    direction: "horizontal",
    loop: true,

    // If we need pagination
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    // Navigation arrows
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    // And if we need scrollbar
    scrollbar: {
        el: ".swiper-scrollbar",
    },

    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
});

////////////////////
setTimeout(function () {
    var SwiperEl = new Swiper(".Swiper", {
        slidesPerView: 5,
        spaceBetween: 20,
        // Optional parameters
        direction: "horizontal",
        loop: true,

        //   If we need pagination
        //   pagination: {
        //     el: '.swiper-pagination',
        //     clickable: true,
        //   },

        // Navigation arrows
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },

        // And if we need scrollbar
        scrollbar: {
            el: ".swiper-scrollbar",
        },

        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        breakpoints: {
            1200: {
                slidesPerView: 5,
                spaceBetween: 20,
            },

            1000: {
                slidesPerView: 4,
                spaceBetween: 20,
            },

            700: {
                slidesPerView: 3,
                spaceBetween: 20,
            },

            0: {
                slidesPerView: 2,
                spaceBetween: 13,
            },
        },
    });
}, 1000);
