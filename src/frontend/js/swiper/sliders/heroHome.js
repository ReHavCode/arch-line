

// * Hero section swiper config
import { Swiper} from '../index';

new Swiper('.heroSwiper', {
  loop: true,
  speed: 6000,        // * Time change
  autoplay: {
    delay: 8000,      // * Time for change slide
    disableOnInteraction: false,
  },
  effect: 'fade',     // * Change with fade effect
  fadeEffect: { crossFade: true },
});
