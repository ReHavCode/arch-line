

const mongoose = require("mongoose");

const ProjectExecutiveImageSchema = mongoose.Schema({
    src: {
        type: String ,
        requried: true
    } 
});


const ProjectExecutiveImageModel  = mongoose.model("ProjectExecutiveImages" , ProjectExecutiveImageSchema);

module.exports = {ProjectExecutiveImageModel , ProjectExecutiveImageSchema};

