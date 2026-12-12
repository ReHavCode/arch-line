

// * Model For Images Of Building

const mongoose = require("mongoose");


const BuildingImageModel = mongoose.model("Image" , {
    src: {
        type: String ,
        required: true
    } ,
    building: {
        type: mongoose.Types.ObjectId ,
        ref: "Building"
    }
});

module.exports = BuildingImageModel;

