/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./views/**/*.{ejs,html}"],
  theme: {
    extend: {
      colors: {
        "main-orange": "#ff671f",
        "hover-orange": "#c24b14",
      },
      fontFamily: {
        sans: ["Vazirmatn", "system-ui", "sans-serif"],
      },
      fontSize: {
        /* ================= MICRO / UI ================= */
        "ui-micro": "clamp(0.65rem, 0.6vw, 0.75rem)",
        "ui-tiny": "clamp(0.7rem, 0.7vw, 0.8rem)",
        "ui-extra-small": "clamp(0.75rem, 0.8vw, 0.85rem)",
        "ui-very-small": "clamp(0.8rem, 0.85vw, 0.9rem)",

        /* ================= SMALL TEXT ================= */
        "text-small": "clamp(0.85rem, 0.9vw, 0.95rem)",
        "text-medium": "clamp(0.95rem, 1vw, 1.05rem)",

        /* ================= BODY ================= */
        "body-small": "clamp(0.95rem, 1vw, 1.05rem)",
        "body-regular": "clamp(1rem, 1.1vw, 1.125rem)",
        "body-large": "clamp(1.05rem, 1.2vw, 1.2rem)",

        /* ================= SUBHEADINGS ================= */
        "sub-small": "clamp(1.15rem, 1.4vw, 1.35rem)",
        "sub-medium": "clamp(1.25rem, 1.6vw, 1.55rem)",
        "sub-large": "clamp(1.35rem, 1.8vw, 1.75rem)",

        /* ================= HEADINGS ================= */
        "heading-small": "clamp(1.5rem, 2vw, 1.9rem)",
        "heading-medium": "clamp(1.7rem, 2.5vw, 2.3rem)",
        "heading-large": "clamp(1.9rem, 3vw, 2.8rem)",
        "heading-very-large": "clamp(2.1rem, 3.5vw, 3.3rem)",
        "heading-extra-large": "clamp(2.3rem, 4vw, 3.8rem)",

        /* ================= HERO ================= */
        "hero-small": "clamp(2.2rem, 4.2vw, 4rem)",
        "hero-medium": "clamp(2.4rem, 5vw, 4.5rem)",
        "hero-large": "clamp(2.8rem, 6vw, 5.5rem)",
        "hero-very-large": "clamp(3.2rem, 7vw, 6.5rem)",
        "hero-extra-large": "clamp(3.6rem, 8vw, 7.5rem)",

        /* ================= SHOWCASE / IMPACT ================= */
        "showcase-huge": "clamp(4rem, 9vw, 8.5rem)",
        "showcase-massive": "clamp(4.8rem, 11vw, 10rem)",
        "showcase-gigantic": "clamp(5.5rem, 13vw, 12rem)",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
  output: "./public/css/output.css",
};
