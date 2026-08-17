// imdex page swipers

// hero section
const swiper = new Swiper(".myHeroSwiper", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

// sarees product section

var swiperTwo = new Swiper(".mySwiper", {
    slidesPerView: 4,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        992: { slidesPerView: 4 }
    }
});

// testimonial section

var swiperTestimonial = new Swiper(".testimonialSwiperSlide", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
    }
});

// nuts and snacks ad swiper
var nutsSwiper = new Swiper(".nutsAndSnacksSwiper", {
    loop: true,
    speed: 4000, // smooth speed (ms)
    autoplay: {
        delay: 0,  // no delay, keeps moving
        disableOnInteraction: false,
    },
    slidesPerView: 1,
    allowTouchMove: false, // disable manual drag
});

// nuts and snacks product swiper
var nutsSwipers = new Swiper(".nutsAndSnacksProductsSwiper", {
    loop: true, // infinite loop

    autoplay: {
        delay: 3000,   // 3 sec gap
        disableOnInteraction: false // user interact pannalum autoplay continue
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {
        130: {   // very small screen
            slidesPerView: 1,
            spaceBetween: 10
        },
        320: {   // mobile
            slidesPerView: 1,
            spaceBetween: 10
        },
        568: {   // tablet
            slidesPerView: 2,
            spaceBetween: 20
        },
        1024: {  // desktop
            slidesPerView: 4,
            spaceBetween: 30
        }
    }
});


// product modal swiper
const swiperForModal = new Swiper(".productModalSwiper", {
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".custom-next",
        prevEl: ".custom-prev",
    },
});



// swiper for sarees and dresses hero section
const swipers = new Swiper(".myHeroSwiperSareesAndDresses", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});


// swiper for sareeSwiper

var sareeSwiper = new Swiper(".sareesAndDressesSelfSwiper", {
    pagination: {
        el: ".nutsAndSnacksPagination",
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
    },
    breakpoints: {
        230: {
            slidesPerView: 1,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 10
        },
        320: {
            slidesPerView: 1,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 10
        },
        568: {
            slidesPerView: 2,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 20
        },
        1024: {
            slidesPerView: 4,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 30
        }
    }
});


const swiperForHeroNuts = new Swiper(".myHeroSwiperNutsAndSnacksProducts", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});


// swiper for nutsSwipers

var nutsSwipers = new Swiper(".nutsAndSnacksProductsSelfSwiper", {
    pagination: {
        el: ".nutsAndSnacksPagination",
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '">' + (index + 1) + "</span>";
        },
    },
    breakpoints: {
        230: {
            slidesPerView: 1,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 10
        },
        320: {
            slidesPerView: 1,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 10
        },
        568: {
            slidesPerView: 2,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 20
        },
        1024: {
            slidesPerView: 4,
            grid: { rows: 2, fill: "row" },
            spaceBetween: 30
        }
    }
});