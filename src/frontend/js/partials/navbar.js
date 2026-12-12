

const header = document.querySelector(".header");
const overlay = document.querySelector(".overlay");
const navbarLinks = document.querySelectorAll(".nav-link");


if(header && overlay){
    let lastScroll = 0;

window.addEventListener("scroll" , (e) => {
    const currentScroll = window.scrollY;
    // * Hide/Show header on scroll
    if(currentScroll > lastScroll && currentScroll > 50){
        header.classList.add("-translate-y-full");
        header.classList.remove("translate-y-0");
    }else if(currentScroll < lastScroll){
        header.classList.add("translate-y-0");
        header.classList.remove("-translate-y-full");
    }

    // * Hide/Show overlay on scroll
    if(currentScroll <= 94){
        overlay.style.display = "none";
    }else if(currentScroll > 94){
        overlay.style.display = "block";
    }
    lastScroll = currentScroll;
});

}
