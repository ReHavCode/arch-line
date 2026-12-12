const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
const mobileMenuClose = document.getElementById("mobile-menu-close");

const openMenu = () => {
  mobileMenu.classList.remove("translate-x-full");
  mobileMenuOverlay.classList.remove("opacity-0", "pointer-events-none");
  document.body.classList.add("overflow-hidden");
};

const closeMenu = () => {
  mobileMenu.classList.add("translate-x-full");
  mobileMenuOverlay.classList.add("opacity-0", "pointer-events-none");
  document.body.classList.remove("overflow-hidden");
};

mobileMenuBtn?.addEventListener("click", openMenu);
mobileMenuClose?.addEventListener("click", closeMenu);
mobileMenuOverlay?.addEventListener("click", closeMenu);
