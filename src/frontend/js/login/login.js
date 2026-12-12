const loginForm = document.getElementById("form-login");
const emailInput = document.getElementById("email-login-input");
const passwordInput = document.getElementById("password-login-input");
const loginResultMsg = document.getElementById("login-form-result");
const rememberMeInput = document.getElementById("remember-me");

// * Swal for message
import Swal from "sweetalert2";
// * Import axios for handeling request to server
import axios from "axios";

// * For webpack
if (loginForm && emailInput && passwordInput) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!emailInput.value) {
      Swal.fire({
        toast: true,
        icon: "error",
        title: "لطفا ایمیل خود را وارد کنید.",
        position: "top-start",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        customClass: {
          popup: "swal-toast-modern",
        },
      });

      return;
    }

    if (!passwordInput.value) {
      Swal.fire({
        toast: true,
        icon: "error",
        title: "لطفا رمز عبور خود را وارد کنید.",
        position: "top-start",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        customClass: {
          popup: "swal-toast-modern",
        },
      });
      return;
    }

    try {
      const response = await axios.post("/api/auth/login", {
        email: emailInput.value,
        password: passwordInput.value,
        rememberMe: Boolean(rememberMeInput?.checked),
      });

      if (response.status === 200) {
        Swal.fire({
          toast: true,
          icon: "success",
          title: "ورود با موفقیت انجام شد",
          text: "در حال هدایت به داشبورد...",
          position: "top-start",
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,

          didOpen: (toast) => {
            toast.addEventListener("mouseenter", Swal.stopTimer);
            toast.addEventListener("mouseleave", Swal.resumeTimer);
          },

          willClose: () => {
            window.location.href = response.data.redirectTo || "/dashboard";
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
    } catch (error) {
      if (error.response?.status === 404 || error.response?.status === 401) {
        loginResultMsg.classList.remove("hidden");
        loginResultMsg.classList.add("block");
      } else {
        Swal.fire({
          toast: true,
          icon: "error",
          title:
            "یه مشکلی از طرف ما پیش اومد.\nلطفا چند لحظه دیگر دوباره امتحان کنید.",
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
  });
}
