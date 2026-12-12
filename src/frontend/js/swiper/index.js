// * Swiper main module

// * Import custom module for main swiper module
import Swiper from "swiper";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectFade,
  Zoom,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

Swiper.use([Navigation, Pagination, Autoplay, EffectFade, Zoom]);

export { Swiper, Navigation, Pagination, Autoplay, EffectFade };
