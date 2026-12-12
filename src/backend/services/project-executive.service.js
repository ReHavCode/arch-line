

// * Import projectExecutiveModel for Collection
const ProjectExecutiveModel = require("../models/project-executive.model");
// * Import projectExecutiveImageService
const projectExecutiveImageService = require("./project-executive-image.service");
const path = require("path");
// * For works on files
const fs = require("fs");
// * For delete image files
const projectExecutiveImagesDir = path.join(__dirname, "../../../public/uploads/profile-images/project-executives");
const defaultAvatarPath = path.join(__dirname , '../../../public/images/defaults/avatar.png');

//* find projectExecutive (by employeeId) service 
const findByEmployeeId = async (employeeId) => {

        const projectExecutive = await ProjectExecutiveModel.findOne({employeeId}).select("-__v -profileImage.__v -createdAt -updatedAt");
        return projectExecutive;

}

// * Register projectExecutive service
const register = async (projectExecuteData , imagePath) => {

        const {employeeId} = projectExecuteData;

        // * Find projectExecutive with this personnel ID
        const exitsProjectExecute = await findByEmployeeId(employeeId);

        // * If a projectExecutive with this personnel ID already exists
        if(exitsProjectExecute) {
            throw new Error("project executive with this employee ID already exists");
        }
        
        // * If the image path exists, the value of that path is stored in the DB and if is not exists null
        const newProjectExecutiveImage = imagePath ? await projectExecutiveImageService.create(imagePath) : null;
    
        const newProjectExecutive = await ProjectExecutiveModel.create({...projectExecuteData , profileImage: newProjectExecutiveImage});
        
        return newProjectExecutive;


}

// * Remove one project executive by employeeId
const remove = async (employeeId) => {

        // * If project executive is not exists with this employeeId
        const projectExecutive = await findByEmployeeId(employeeId);
        if(!projectExecutive){
            throw new Error(`There is not project executive with this employeeId: ${employeeId}`);
        }

        // * Remove profile image before delete rpoject executive form projectExecutiveImage colletion, because relation type is embeded data model
        const imageId = projectExecutive.profileImage._id;
        await projectExecutiveImageService.remove(imageId);


        // * Remove project executive
        const deleteResault = await ProjectExecutiveModel.deleteOne({_id: projectExecutive._id});

        return deleteResault;

}

// * Get all project executives
const findAll = async () => {
        const projectExecutives = await ProjectExecutiveModel.find().select("-__v -profileImage.__v -createdAt -updatedAt");
        return projectExecutives;
}

// * Get one project executive by id
const findById = async (projectExecutiveId) => {
        const projectExecutive = await ProjectExecutiveModel.findById(projectExecutiveId).select("-createdAt -updatedAT -__v"); 
        
        if(!projectExecutive) throw {status: 404 , message: "User not found"}

        return projectExecutive;
}

// * Update Details of project executive by id
const updateDetails = async (id , updateData) => {
    
    const updatedProjectExecutive = await ProjectExecutiveModel.findByIdAndUpdate(id , {$set: updateData} , {new: true , runValidators: true});

    if(!updatedProjectExecutive) throw {status: 404 , message: "User not found"}

    return updatedProjectExecutive;

}

// * Update avatar of project executive by id
const updateAvatar = async (id , imagePath) => {

        const projectExecutive = await findById(id);



        if(projectExecutive.profileImage && projectExecutive.profileImage.src !== defaultAvatarPath){
                // * Old path
                const oldImagePath = path.join(projectExecutiveImagesDir , path.basename(projectExecutive.profileImage.src));
        
                // * Delete old avatar file from uploads folder
try {
    await fs.promises.unlink(oldImagePath);
} catch (err) {
    console.error("Error deleting old avatar:", err.message);
}


                // * Remove profile image before create new image for profile and save path in DB
                await projectExecutiveImageService.remove(projectExecutive.profileImage._id);
        }

                // * Create new image in collection
                const newImage = imagePath ? await projectExecutiveImageService.create(imagePath) : null;

        
                // * Save image in profile image of project executie
                projectExecutive.profileImage = newImage;
                await projectExecutive.save();

                return projectExecutive;

}


module.exports = {register , findByEmployeeId , remove , findAll , findById , updateDetails , updateAvatar};

