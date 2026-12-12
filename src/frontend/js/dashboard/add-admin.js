

// * Import axios for handel requests
import axios from 'axios';
// * Import for show messages
import Swal from 'sweetalert2';

// * ======================================= Send from data to server (Submit) =============================
const adminForm = document.getElementById("admin-form");


// * For webpack
if(adminForm){
    adminForm.addEventListener("submit" , async (e) => {
        e.preventDefault(); // * Prevent actual form submission

        const adminData = {
            firstName: adminForm.firstName.value ,
            lastName: adminForm.lastName.value ,
            email: adminForm.email.value ,
            password: adminForm.password.value ,
            role: adminForm.role.value
        }

        try{

            const response = await axios.post("/api/admins" , adminData);

            if(response.status === 201){
                      Swal.fire({
                        title: "Admin Created!" ,
                        text: "Redirecting to all admins ..." ,
                        icon: "success" ,
                        position: "center" ,
                        showConfirmButton: false ,
                        timer: 3000 ,
                        timerProgressBar: true ,
                        willClose: () => {
                          // * redirect after close to all building page
                          // window.location.href = '/buildings';
                        },
                        customClass: {
                          icon: 'alert-icon' ,
                          props: "alert-popup" ,
                          title: "sucess-title-alert" ,
                          content: "content-alert" ,
                          confirmButton: "sucess-alert-confirm",
                          timerProgressBar: 'alert-timer-bar'
                        }
                      });
            }

        }catch(err){
            Swal.fire({
                icon: "error",
                title: "Error",
                text: err.response.data.message || "Something went wrong!" ,
                customClass: {
                          icon: 'alert-icon' ,
                          props: "alert-popup" ,
                          title: "error-title-alert" ,
                          content: "content-alert" ,
                          confirmButton: "sucess-alert-confirm"
                        }
            });
    //     if(err.response){
    //     console.error(err.response.data);
    //   }
        }

    });
}


