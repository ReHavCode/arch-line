


  const desktopThemeToggleBtn = document.getElementById("desktop-theme-toggle");
  const mobileThemeToggleBtn = document.getElementById("mobile-theme-toggle");
  const html = document.documentElement;

  // * Load saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    html.classList.add("dark");
  } else if (savedTheme === "light") {
    html.classList.remove("dark");
  } else {
    // * Auto system theme (if no saved preference)
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      html.classList.add("dark");
    }
  }

  // * Toggle on click
  mobileThemeToggleBtn?.addEventListener("click", () => {
    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
  desktopThemeToggleBtn?.addEventListener("click", () => {
    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });



