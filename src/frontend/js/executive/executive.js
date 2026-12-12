
const bioElement = document.getElementById("biography-main");

// * Typed 
import Typed from "typed.js";


if(bioElement){
    const text = bioElement.dataset.bio;

    new Typed(bioElement, {
    strings: [text],
    typeSpeed:  1,
    backSpeed: 0,
    loop: false,
    showCursor: false,
  });

}



