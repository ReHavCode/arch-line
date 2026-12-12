

// * Hide/Show sidebar
const sidebarBtn = document.querySelector("#sidebar-btn");
const sidebar = document.querySelector("#sidebar");
// * For webpack error handeling
if(sidebarBtn && sidebar){
    sidebarBtn.addEventListener("click" , () => {
        if(sidebar.classList.contains("translate-x-full")){
            // * Open sidebar
            sidebar.classList.remove("translate-x-full");
        }else{
            // * Close sidebar
            sidebar.classList.add("translate-x-full");
        }
    });
}





