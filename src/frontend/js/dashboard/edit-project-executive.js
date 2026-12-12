import axios from "axios";
import Swal from "sweetalert2";

// * Details form
const detailForm = document.getElementById("project-executive-details-form");
// * Fields
const experienceInputs = Array.from(
  document.querySelectorAll(".experience-input"),
);
const educationSelect = document.getElementById("education");
const certificationSelect = document.getElementById(
  "traning-expertise-certification",
);
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const ageInput = document.getElementById("age");
const countrySelect = document.getElementById("country");
const citySelect = document.getElementById("city");
const biographyText = document.getElementById("biography");
// * Avatar form
const avatarForm = document.getElementById("edit-avatar-form");

//* ============================================== Edit Details ===================================================
// * For webpack
if (detailForm) {
  detailForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const experienceValues = experienceInputs.map(
      (exprienceInput) => exprienceInput.value,
    );
    const selectedEducations = Array.from(educationSelect.selectedOptions).map(
      (option) => option.value,
    );
    const selectedCertifications = Array.from(
      certificationSelect.selectedOptions,
    ).map((option) => option.value);

    const projectExecutiveId = document.body.dataset.projectExecutiveId;

    const updatedFields = {
      firstName: firstNameInput.value,
      lastName: lastNameInput.value,
      age: ageInput.value,
      country: countrySelect.value,
      city: citySelect.value,
      biography: biographyText.value,
      education: selectedEducations.length ? selectedEducations : [],
      trainingExpertiseCertification: selectedCertifications.length
        ? selectedCertifications
        : [],
      experience: experienceValues.length ? experienceValues : [],
    };

    try {
      const response = await axios.patch(
        `/api/project-executives/${projectExecutiveId}`,
        updatedFields,
      );

      if (response.status === 200) {
        Swal.fire({
          toast: true,
          icon: "success",
          title: "Update successful",
          text: "Redirecting project executive ...",
          position: "top-start",
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
          willClose: () => {
            // * redirect after close to all building page
            window.location.href = `/project-executives/${projectExecutiveId}`;
          },
          didOpen: (toast) => {
            toast.addEventListener("mouseenter", Swal.stopTimer);
            toast.addEventListener("mouseleave", Swal.resumeTimer);
          },

          customClass: {
            popup: "alert-popup",
            icon: "alert-icon",
            title: "success-title-alert",
            content: "content-alert",
            timerProgressBar: "alert-timer-bar",
          },
        });
      }

      if (response.status === 422) {
      }
    } catch (err) {
      // if(err.response) {
      console.log(err.response);

      const { data, status } = err.response;

      switch (status) {
        case 400:
          Swal.fire({
            toast: true,
            icon: "warning",
            title: "Invalid Data",
            text: data.message || "Please check the entered information.",
            position: "top-start",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: {
              popup: "swal-toast-modern",
            },
          });
          break;
        case 422:
          Swal.fire({
            toast: true,
            icon: "warning",
            title: "Validation Error",
            text: data.message || "Please check the entered information.",
            position: "top-start",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: {
              popup: "swal-toast-modern",
            },
          });

        default:
          Swal.fire({
            toast: true,
            icon: "error",
            title:
              "Something went wrong on our side.\nPlease try again in a few moments.",
            position: "top-start",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: {
              popup: "swal-toast-modern",
            },
          });
      }
    }

    // }
  });
}
//* ===============================================================================================================
//* ============================================== Edit Avatar ===================================================
if (avatarForm) {
  const avatarInput = document.querySelector(".file-upload");

  avatarForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // if(profileFiles.length === 0){
    //   errorText.innerText = "Please select an image";
    //   errorText.classList.remove("hidden");
    //   return;
    // }

    if (!avatarInput.files || avatarInput.files.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Please select an image",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    const formData = new FormData();
    formData.append("projectExecutiveAvatar", avatarInput.files[0]); // فقط یک تصویر

    try {
      const projectExecutiveId = document.body.dataset.projectExecutiveId;
      const res = await axios.patch(
        `/api/project-executives/${projectExecutiveId}/avatar`,
        formData,
      );
      if (res.status === 200) {
        Swal.fire({
          title: "Image updated!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      console.error(err);
    }
  });
}

//* ===============================================================================================================
