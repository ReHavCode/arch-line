// * Import choices for select box multipart
import Choices from "choices.js";
const form = document.getElementById("project-executive-form");
const educationSelect = document.getElementById("education");
const educationText = document.getElementById("education-error");
// * File input for images
const fileInput = document.getElementById("profile-image");
const previewContainer = document.getElementById("preview");
// * Texts if the field was not filled
const buildingImageText = document.getElementById(
  "show-message-fill-building-image",
);
// * Import axios for handeling request to server
import axios from "axios";
// * Import Swal for show messages to user
import Swal from "sweetalert2";

const experienceWrapper = document.getElementById("experience-wrapper");
const addExperienceBtn = document.getElementById("add-experience-btn");
// * For webpack
if (experienceWrapper && addExperienceBtn) {
  // * add new exprince
  addExperienceBtn.addEventListener("click", () => {
    // * For webpack erro handeling

    const div = document.createElement("div");
    div.className = "relative exp-container";

    const input = document.createElement("input");
    input.type = "text";
    input.name = "experience[]";
    input.className =
      "w-full h-[42px] px-4 py-2 rounded-md border focus:ring-2 focus:ring-main-orange focus:outline-none";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.innerText = "×";
    removeBtn.classList.add("delete-1");

    div.appendChild(input);
    div.appendChild(removeBtn);
    experienceWrapper.appendChild(div);
  });

  // * Remove experince
  experienceWrapper.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-1")) {
      e.target.closest(".exp-container").remove();
    }
  });
}

// * ============================================ choices (select multipart) ==============================
const multipartSelects = ["traning-expertise-certification", "education"];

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
const MAX_FILES = 1;
let filesArray = [];

if (fileInput) {
  fileInput.addEventListener("change", () => {
    filesArray = Array.from(fileInput.files);

    // * Maximum
    if (filesArray.length > MAX_FILES) {
      buildingImageText.innerText = `You can select maximum ${MAX_FILES} image.`;
      buildingImageText.classList.remove("hidden");

      // * Reset
      fileInput.value = "";
      return;
    }

    // * If file is not exist
    if (filesArray.length === 0) {
      return;
    }

    buildingImageText.classList.add("hidden");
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
        "delete-image-btn",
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

      wrapper.appendChild(img);
      wrapper.appendChild(removeBtn);
      previewContainer.appendChild(wrapper);
    };
    reader.readAsDataURL(file);
  });
}

if (previewContainer) {
  previewContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-image-btn");
    if (!btn) return;

    const wrapper = btn.closest(".relative");
    if (wrapper) wrapper.remove();

    // * If image was new
    if (filesArray.length > 0) {
      filesArray = [];
      fileInput.value = "";
    }

    buildingImageText.classList.add("hidden");
  });
}

// * =====================================================================================================
// * ======================================= Send from data to server (Submit) =============================
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // * Prevent actual form submission

    // !!!! for message empty question ?
    //     if (educationSelect.selectedOptions.length === 0) {

    //   educationText.classList.remove('hidden');
    //   educationSelect.classList.add('ring-2', 'ring-red-500');
    //   educationSelect.focus();
    //   return;
    // } else {
    //   educationText.classList.add('hidden');
    //   educationSelect.classList.remove('ring-2', 'ring-red-500');
    //   return;
    // }

    const formData = new FormData(form);

    if (filesArray.length > 0) {
      formData.append("projectExecutiveAvatar", filesArray[0]);
    }

    try {
      const res = await axios.post("/api/project-executives", formData);

      if (res.status === 201) {
        Swal.fire({
          title: "Project Executive Created!",
          text: "Redirecting to all project executives ...",
          icon: "success",
          position: "center",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          willClose: () => {
            // * redirect after close to all building page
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
