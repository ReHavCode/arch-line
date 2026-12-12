


// * Show/Hide modal
const closeModalBtn = document.querySelector("#close-modal"); // * Close button
const modal = document.querySelector("#galleryModal"); // * Modal layer
const galleryItems = document.querySelectorAll(".gallery-item"); // * Gallery items
// * for webpack error handeling
if(closeModalBtn && modal && galleryItems.length){

    // * Show modal when clicked on items
    galleryItems.forEach(item => {
        item.addEventListener("click" , () => {
            modal.classList.remove("hidden");
            modal.classList.add("flex");
        });
    });


    // * Hide modal when clicked on close button
    closeModalBtn.addEventListener("click" , () => {
        modal.classList.remove("flex");
        modal.classList.add("hidden");
    });

    // * Hide modal when downed Esc key
    window.addEventListener("keydown" , (e) => {
        const key = e.charCode || e.keyCode || e.which;
        if(key === 27){
            modal.classList.remove("flex");
            modal.classList.add("hidden");
        }
    });
}


