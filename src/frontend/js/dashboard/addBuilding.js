// * Select country and city elements
const countrySelect = document.getElementById("country");
const citySelect = document.getElementById("city");
// * File input for images
const fileInput = document.getElementById("file-upload");
const previewContainer = document.getElementById("preview");
// * Form
const form = document.getElementById("building-form");
// * Texts if the field was not filled
const buildingImageText = document.getElementById(
  "show-message-fill-building-image",
);
const selectMapText = document.getElementById("show-message-fill-map");
// * From handelng request to server
import axios from "axios";
// * Import choices for select box multipart
import Choices from "choices.js";
// * Import Swal for show messages to user
import Swal from "sweetalert2";

// * ================================================ Select box of cities ==============================================
// * Cities where the project is being carried out
const citiesByCountry = {
  ایران: [
    "تهران",
    "خوزستان",
    "تبریز",
    "اصفهان",
    "مشهد",
    "مازندران",
    "قزوین",
    "کرمان",
    "بوشهر",
    "کیش",
    "قشم",
    "گیلان",
    "اردبیل",
    "ایلام",
    "رشت",
  ],
  آمریکا: [
    "نیویورک",
    "لس آنجلس",
    "شیکاگو",
    "هیوستون",
    "فیلادلفیا",
    "سان آنتونیو",
    "سن دیگو",
    "دالاس",
    "سن خوزه",
  ],
  ترکیه: [
    "استانبول",
    "آنکارا",
    "ازمیر",
    "بورسا",
    "آدانا",
    "غازی عینتاب",
    "قیصریه",
    "مرسین",
    "دیاربکر",
  ],
  ارمنستان: [
    "ایروان",
    "گیومری",
    "وانادزور",
    "هرازدان",
    "آرماویر",
    "وایک",
    "آرتاشات",
    "آشتاراک",
  ],
  آلمان: [
    "برلین",
    "مونیخ",
    "هامبورگ",
    "فرانکفورت",
    "کلن",
    "اشتوتگارت",
    "دوسلدورف",
    "دورتموند",
    "لایپزیگ",
    "برمن",
  ],
  کانادا: [
    " تورنتو",
    "مونترآل",
    "ونکوور",
    "کلگری",
    "ادمونتون",
    "اتاوا",
    "وینیپگ",
    "کیچنر",
  ],
  فرانسه: [
    "پاریس",
    "مارسی",
    "لیون",
    "تولوز",
    "نیس",
    "نانت",
    "استراسبورگ",
    "بوردو",
    "لیل",
  ],
};

// * If user selected country
if (countrySelect && citySelect) {
  const body = document.body;
  const initialCountry = body.dataset.country; // IR, US, etc.
  const initialCity = body.dataset.city; // Tehran, New York, etc.

  function renderCities(country, selectedCity = "") {
    const cities = citiesByCountry[country] || [];
    const options = cities.map(
      (city) =>
        `<option value="${city}" ${city === selectedCity ? "selected" : ""}>${city}</option>`,
    );
    citySelect.innerHTML = options.join("");
  }

  // * When render page choose city and country
  renderCities(initialCountry || "ایران", initialCity);

  // * When change country choose new cities
  countrySelect.addEventListener("change", () => {
    const selectedCountry = countrySelect.value;
    renderCities(selectedCountry);
  });
}
// * =======================================================================================================
// * =========================================== Add project executive input ===============================
const wrapperEmployeeId = document.getElementById("executives-wrapper");
const addBtn = document.getElementById("add-btn");
// * for webpack
if (addBtn && wrapperEmployeeId) {
  addBtn.addEventListener("click", () => {
    // * Wrapper for every new input
    const inputWrapper = document.createElement("div");
    inputWrapper.className = "flex items-center gap-2 mb-2";

    // * New input
    const input = document.createElement("input");
    input.type = "number";
    input.name = "projectExecutiveEmployeeId[]";
    input.className =
      "w-3/4 h-[42px] px-4 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-main-orange";

    // * Delete button
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.innerText = "×";
    removeBtn.classList.add("delete-btn");

    // * Remove behavior when clicked on x
    removeBtn.addEventListener("click", () => {
      inputWrapper.remove();
    });

    // * Add input and remove button to input wrapper
    inputWrapper.appendChild(input);
    inputWrapper.appendChild(removeBtn);

    wrapperEmployeeId.appendChild(inputWrapper);
  });
}

// * ======================================================================================================
// * ============================================ choices (select multipart) ==============================
const multipartSelects = ["market-sector", "architects"];

// * multipart selects style by Choices
multipartSelects.forEach((id) => {
  const element = document.getElementById(id);
  if (element) {
    new Choices(element, {
      removeItemButton: true, // remove button for choices
      searchEnabled: true, // search
      shouldSort: false, // sort choices
    });
  }
});

// * =====================================================================================================
// * ========================================= File input behavior =======================================

const MAX_FILES = 6;
let filesArray = [];

// * When selected file
if (fileInput) {
  fileInput.addEventListener("change", () => {
    const newFiles = Array.from(fileInput.files);

    // * Check limit image count
    if (filesArray.length + newFiles.length > MAX_FILES) {
      buildingImageText.innerText = `شما حداکثر میتوانید ${MAX_FILES} تصویر انتخاب کنید.`;
      buildingImageText.classList.remove("hidden");
      return;
    }

    // * Push in  array of images
    newFiles.forEach((file) => filesArray.push(file));

    renderPreview();
  });
}
// * Animation of add or remove in file input
function renderPreview() {
  previewContainer.innerHTML = "";

  filesArray.forEach((file, index) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("relative", "inline-block", "m-2");

      // * Image
      const img = document.createElement("img");
      img.src = e.target.result;
      img.classList.add(
        "object-cover",
        "rounded-md",
        "border",
        "border-gray-300",
      );
      img.style.width = "250px";
      img.style.height = "250px";

      // * Delete button
      const removeBtn = document.createElement("button");
      removeBtn.innerHTML = "×";
      removeBtn.type = "button";
      removeBtn.classList.add(
        "absolute",
        "top-0",
        "right-0",
        "bg-red-500",
        "text-white",
        "w-7",
        "h-7",
        "hover:bg-red-700",
        "duration-200",
        "flex",
        "items-center",
        "justify-center",
        "text-xl",
      );

      removeBtn.addEventListener("click", () => {
        filesArray.splice(index, 1); // * Remove file
        renderPreview(); // * Preview remake
        if (!buildingImageText.classList.contains("hidden")) {
          buildingImageText.classList.add("hidden");
        }
      });

      wrapper.appendChild(img);
      wrapper.appendChild(removeBtn);
      previewContainer.appendChild(wrapper);
    };
    reader.readAsDataURL(file);
  });
}

// * =======================================================================================================
// * ======================================= Send from data to server (Submit) =============================
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // * Prevent actual form submission

    // * For sending coords with with specified field to server
    const latInput = document.getElementById("latitude");
    const lngInput = document.getElementById("longitude");
    // * webpack
    if ((!latInput, !lngInput)) return;

    const lat = Number(latInput.value);
    const lng = Number(lngInput.value);

    const location = {
      lat,
      lng,
    };

    // * Display message if user did not select building location
    if (!lat || !lng) {
      selectMapText.classList.remove("hidden");
    } else {
      selectMapText.classList.add("hidden");
    }

    // * Display message if user did not select a photo for the building
    if (filesArray.length === 0) {
      buildingImageText.innerText =
        "لطفا حداقل یک تصویر برای پروژه انتخاب کنید.";
      buildingImageText.classList.remove("hidden");
      return;
    } else {
      buildingImageText.classList.add("hidden");
    }

    const formData = new FormData(form);
    filesArray.forEach((file) => formData.append("buildingImage", file));

    formData.append("location", JSON.stringify(location));

    try {
      const res = await axios.post("/api/buildings", formData);

      if (res.status === 201) {
        Swal.fire({
          title: "پروژه جدید ایجاد شد",
          text: "در حال هدایت به تمام ساختمان‌ها...",
          icon: "success",
          position: "center",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          willClose: () => {
            // * redirect after close to all building page
            window.location.href = "/buildings";
          },
          customClass: {
            icon: "alert-icon",
            props: "alert-popup",
            title: "sucess-title-alert",
            content: "content-alert",
            confirmButton: "sucess-alert-confirm",
            timerProgressBar: "alert-timer-bar",
          },
        });
      }
    } catch (err) {
      if (err.response) {
        console.error(err.response.data);
      }
    }
  });
}
// * =======================================================================================================
