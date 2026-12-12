
 
import {Swiper} from "../index";

new Swiper(".modalSwiper" , {
    spaceBetween: 100 ,
        zoom: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
  },
pagination: {
        el: ".swiper-pagination",
        clickable: true
    }
});


