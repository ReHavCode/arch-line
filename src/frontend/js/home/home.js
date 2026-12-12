

// * Typed
import Typed from 'typed.js';
// * AOS
import AOS from 'aos';
import 'aos/dist/aos.css';
// * CoutUp
import { CountUp } from 'countup.js';


// * typed =========================================
document.addEventListener("DOMContentLoaded" , (e) => {
    const typeingHero = document.getElementById("typingHero");
    if(!typeingHero) return;
    new Typed("#typingHero" , {
        strings: [
            "نوآوری" ,
            "سازگاری" ,
            "ایمنی" ,
            "کیفیت" ,
            "روابط" 
        ] ,
        typeSpeed: 100 ,
        backSpeed: 50 ,
        backDelay: 3000 ,
        loop: true ,
        smartBackspace: true
    })
});

// * AOS ===========================================
AOS.init({
    once: true ,
    duration: 900
});


// * CoutUp ========================================
const buildingCounter = new CountUp("building-countup" , 1467 , {
    duration: 2 ,
    separator: ','
});
const employeeCounter = new CountUp("employee-countup" , 2106 , {
    duration: 2 ,
    separator: ','
});
const toolsCounter = new CountUp("tools-countup" , 4174 , {
    duration: 2 ,
    separator: ','
});

const parallex = document.querySelector(".paralex-scrolling");
// * For other pages that do not have this, do not give an error when bundling
if(parallex){
const distance = parallex.offsetTop;
function handleScroll() {
    const currentScroll = window.scrollY + window.innerHeight;
    if (currentScroll >= distance) {
        if (!buildingCounter.error && !employeeCounter.error && !toolsCounter.error) {
            buildingCounter.start();
            employeeCounter.start();
            toolsCounter.start();
            window.removeEventListener("scroll", handleScroll);
        } else {
            const errorMessage = buildingCounter.error || employeeCounter.error || toolsCounter.error;
            console.log(errorMessage);
        }
    }
}

window.addEventListener("scroll", handleScroll);
} 


// * Accorion Q&A section =================================
const btns = document.querySelectorAll(".accordion-btn");
if(btns){
btns.forEach(btn => {
    btn.addEventListener("click" , (e) => {
        const content = e.target.nextElementSibling;
        if(content.style.maxHeight){
            content.style.maxHeight = null;
        }else{
            btns.forEach(btn => btn.style.maxHeight = null);
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});
}


