// * Import imageModel for works on collection
const BuildingModel = require("../models/building.model");
// * Import BuildinhModel for works on collection
const BuildingImageModel = require("../models/building-image.model");

// * Single building image service
const createOne = async (image, buildingId) => {
    const newImage = await BuildingImageModel.create({
      src: image.path,
      building: buildingId,
    });

    return newImage;

};

// * Multiple building image service
const createMany = async (images, buildingId) => {

    // * Save To DB
    const promises = images.map((image) => {
      return createOne(image, buildingId);
    });

    const newImages = await Promise.all(promises);
    return newImages;

};

// * Get all images of a buildng service
const findAll = async (buildingId) => {
    const buildingImages = await BuildingModel.findOne({ _id: buildingId })
      .populate("images", "_id src -building")
      .select("images");

    // * If building is not exist with this id
    if (!buildingImages) {
      throw new Error("There is no building with this id");
    }

    // * If building is exist
    return buildingImages;

};

// * Get one image of a building service
const findById = async (buildingImageId) => {

    // * Select an image from images of a building
    const buildingImage = await BuildingImageModel.findOne({
      _id: buildingImageId,
    }).select("src building -_id");
    // * If image is not exits with this id from images of a building
    if (!buildingImage) {
      throw new Error("There is no building image with this id");
    }
    return buildingImage;

};

// * Delete one image of building service
const removeById = async (buildingImageId) => {
    // * Delete image from building images
    const deleteResault = await BuildingImageModel.deleteOne({
      _id: buildingImageId,
    });

    return deleteResault;

};

// * Delete all images of a building service
const removeAll = async (buildingImages) => {

    // * Delete all image of buildings
    const promises = buildingImages.map((buildingImage) =>
      removeById(buildingImage._id)
    );
    const deletedResault = await Promise.all(promises);
    return deletedResault;

};

module.exports = { createMany, findAll, findById, removeById, removeAll };
