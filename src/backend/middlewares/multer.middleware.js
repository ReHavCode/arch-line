

// * Import multer for upload files
const multer = require("multer");
// * Import path module for work with (biuld in module)
const path = require("path");

// * Paths
const buildingImagesDir = path.join(__dirname , "../../../public/uploads/building-images");
const executiveImagesDir = path.join(__dirname , "../../../public/uploads/profile-images/project-executives");

const storage = multer.diskStorage({
    destination: function (req , file , cb) {
        if(file.fieldname === "buildingImage"){
            console.log("Multer destination hit for", file.fieldname);
            cb(null , buildingImagesDir);
        }else if(file.fieldname === "projectExecutiveAvatar"){
            console.log("Multer filename hit for", file.originalname);
            cb(null , executiveImagesDir);
        }else{
            cb(new Error(`Unexpected field: ${file.fieldname}`))
        }
    } ,
    filename: function (req , file , cb) {
        const filename = Date.now() + Math.random();
        const ext = path.extname(file.originalname);
        const validMimeTypes = ["image/png" , "image/jpg" , "image/jpeg"];
        if(validMimeTypes.includes(file.mimetype)){
            cb(null , `${filename}${ext}`);
        }else{
            
            cb(new Error("Only png | jpg | jpeg files are valid for upload"));
        }
    }
});

const maxSize = 10 * 1000 * 1000; // MaxSize for upload ==> 2MB



const uploader = multer({
    storage ,
    limits: {
        fileSize: maxSize
    }
});

module.exports = uploader;
