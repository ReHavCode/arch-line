

// * Project section swiper config
import {Swiper} from "../index";

new Swiper('.projectSwiper' , {
    slidesPerView: 5,
      spaceBetween: 30, 
      breakpoints: {
        320: {
          slidesPerView: 1
        } ,
        640: {
          slidesPerView: 2
        } ,
        1024: {
          slidesPerView: 3
        } ,
        1280: {
          slidesPerView: 3
        } ,
        1400: {
          slidesPerView: 4
        } ,
        1670: {
          slidesPerView: 5
        }
      } ,
       pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
});


