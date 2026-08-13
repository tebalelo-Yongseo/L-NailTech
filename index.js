   //=======================HOME==========================
   
  
  /* =========================================================
   SWIPER
========================================================= */

const swiper = new Swiper(".mySwiper", {
    loop: true,

    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
    

/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn = document.querySelector(".menu-btn");
const navList = document.querySelector(".navlist");

menuBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
});


/* =========================================================
   CLOSE MOBILE MENU
========================================================= */

const navLinks = document.querySelectorAll(".navlist a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navList.classList.remove("active");

    });

})

/* =========================================================
   NAILTECH - MAIN JAVASCRIPT
========================================================= */


/* =========================
   SWIPER
========================= */

const swiper = new Swiper(".mySwiper", {

    loop: true,

    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

});


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navList = document.querySelector(".navlist");

menuBtn.addEventListener("click", () => {

    navList.classList.toggle("active");

});


/* =========================
   CLOSE MOBILE MENU
========================= */

const navLinks = document.querySelectorAll(".navlist a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navList.classList.remove("active");

    });

});




