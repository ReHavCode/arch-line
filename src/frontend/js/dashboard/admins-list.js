

import axios from 'axios';
// * For show message
import Swal from 'sweetalert2';

// * ========================================== delete admins request ======================================
const adminsContainer = document.getElementById("admin-container");

if(adminsContainer){

    adminsContainer.addEventListener("click" , async (e) => {
        if(e.target.classList.contains("delete-admin-btn")){
                        const result = await Swal.fire({
  title: "Are you sure?",                 
  text: "Do you really want to delete this admin? This action cannot be undone!", 
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Yes, delete",       
  cancelButtonText: "Cancel",            
  reverseButtons: true,                   
  focusCancel: true ,
   customClass: {
                              icon: 'alert-icon' ,
                              props: "alert-popup" ,
                              title: "warning-title-alert" ,
                              content: "content-alert" ,
                              confirmButton: "warning-alert-confirm",

                            }                       
});
        
// * admin id 
 const adminId = e.target.dataset.id;



            try{
                if(result.isConfirmed){
                                    const response = await axios.delete(`/api/admins/${adminId}`);
                                    // * If deleted successfully
                if(response.status === 200){
                          Swal.fire({
                            title: "Admin Deleted!" ,
                            text: "The admin account has been successfully removed." ,
                            icon: "success" ,
                            position: "center" ,
                            showConfirmButton: false ,
                            timer: 3000 ,
                            timerProgressBar: true ,
                            customClass: {
                              icon: 'alert-icon' ,
                              props: "alert-popup" ,
                              title: "sucess-title-alert" ,
                              content: "content-alert" ,
                              confirmButton: "sucess-alert-confirm",
                              timerProgressBar: 'alert-timer-bar'
                            }
                          });

                        // * Remove card from page 
                        e.target.closest(".admin-card").remove(); 
                }
                }


            }catch(err){
                if(err.response){
                    console.error(err.response.data);
                }
            }

    }
    });

}

