// * Import ProjectExecutiveImageModel for collection
const {
  ProjectExecutiveImageModel,
} = require("../models/project-executive-images.model");

// * Create profile image
const create = async (imagePath) => {
    const newProjectExecutiveImage = await ProjectExecutiveImageModel.create({
      src: imagePath,
    });
    return newProjectExecutiveImage;

};

// * Remove one profile image
const remove = async (objectId) => {
    const deleteResault = await ProjectExecutiveImageModel.deleteOne({
      _id: objectId,
    });
    return deleteResault;

};

module.exports = { create, remove };
