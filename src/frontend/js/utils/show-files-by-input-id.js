

// * ========================================= File input behavior =======================================
//* Receives input files of type file based on their ID.
const getFilesByInputId = (fileInputId , maxFiles , filesArray) => {
const fileInput = document.getElementById(fileInputId);
// * When selected file
    if(fileInput){
  fileInput.addEventListener("change", () => {
    const newFiles = Array.from(fileInput.files);

  // * Check limit image count
  if (filesArray.length + newFiles.length > maxFiles) {
    buildingImageText.innerText = `You can only select maximum of ${maxFiles} images.`;
    buildingImageText.classList.remove("hidden");
    return;
  }

  // * Push in  array of images
  newFiles.forEach(file => filesArray.push(file));

  renderPreview(filesArray);
});

}

}


// * Animation of add or remove in file input
function renderPreview(array) {
  previewContainer.innerHTML = "";

  array.forEach((file, index) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("relative", "inline-block", "m-2");

      // * Image
      const img = document.createElement("img");
      img.src = e.target.result;
      img.classList.add("object-cover", "rounded-md", "border", "border-gray-300");
      img.style.width = "250px";
      img.style.height = "250px";

      // * Delete button
      const removeBtn = document.createElement("button");
      removeBtn.innerHTML = "×";
      removeBtn.type = "button";
      removeBtn.classList.add(
        "absolute", "top-0", "right-0", "bg-red-500", "text-white" ,
        "w-7", "h-7", "hover:bg-red-700" , "duration-200" , "flex", "items-center", "justify-center", "text-xl"
      );

      removeBtn.addEventListener("click", () => {
        array.splice(index, 1); // * Remove file
        renderPreview(); // * Preview remake
      });

      wrapper.appendChild(img);
      wrapper.appendChild(removeBtn);
      previewContainer.appendChild(wrapper);
    };
    reader.readAsDataURL(file);
  });
}


module.exports = getFilesByInputId;


