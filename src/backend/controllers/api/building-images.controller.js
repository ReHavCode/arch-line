// * Import buildingImageService
const buildingImageService = require("../../services/building-image.service");
// * Import buildingService
const buildingService = require("../../services/building.service");

// * Url: /:buildingId/images | method: GET | Description: Get all images of a building
exports.getAll = async (req, res, next) => {
  try {
    const { buildingId } = req.params;
    const buildingImages = await buildingImageService.findAll(buildingId);
    return res.status(200).json({
      message: "Ok",
      data: buildingImages,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId/images | method: POST | Description: Create multiple images for building
exports.createMany = async (req, res, next) => {
  try {
    // * Check if files are uploaded
    const buildingImages = req.files ? req.files : [];

    // * Fetch buildingId from request params for create images of building
    const { buildingId } = req.params;

    if (buildingImages.length === 0) {
      return res.status(400).json({
        message: "Please enter building images and try agian",
      });
    }

    // * Create multiple building images
    const newImages = await buildingImageService.createMany(
      buildingImages,
      buildingId
    );

    return res.status(201).json({
      message: "Images added to building successfully",
      data: newImages,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId/images | method: DELETE | Description: Delete one image from building
exports.deleteOne = async (req, res, next) => {
  try {
    const { buildingId, imageId } = req.params;
    // * Select building to delete image
    const building = await buildingService.findById(buildingId);
    // * If building is not exists
    if (!building) {
      return res.status(404).json({
        message: "There is no building with this id",
      });
    }
    // * delete one image of building
    const deleteResault = await buildingImageService.removeById(imageId);

    if (!deleteResault.deletedCount) {
      return res.status(404).json({
        message: "There is no building image with this id",
      });
    }

    return res.status(200).json({
      message: "Building image deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// * Url /:buildingId/images | method: POST | Description: Delete all images of building
exports.deleteAll = async (req, res, next) => {
  try {
    const { buildingId } = req.params;

    // * Select building for delete images
    const selectedBuilding = await buildingImageService.findAll(buildingId);

    // * If building is not exists
    if (!selectedBuilding) {
      return res.status(404).json({
        meesage: "There is no building with this id",
      });
    }

    // * Images of buildings
    const buildingImages = selectedBuilding.images;

    // * If there are no images
    if (!buildingImages.length) {
      return res.status(404).json({
        message: "There is no building images for delete",
      });
    }

    // * Delete all building images
    const deletedResault = await buildingImageService.removeAll(buildingImages);

    return res.status(200).json({
      message: "All building images deleted successfully",
      deletedCount: deletedResault.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId/images/:imageId | method: GET | Descripotion: Get one image from building
exports.getOne = async (req, res, next) => {
  try {
    const { buildingId, imageId } = req.params;
    // * Select building by id from buildings
    const building = await buildingImageService.findAll(buildingId);
    // * If building is not exists
    if (!building) {
      return res.status(404).json({
        message: "There is no building with this id",
      });
    }
    // * Select one image by id from images of a building
    const selectedImage = await buildingImageService.findById(
      imageId,
      building.images
    );
    return res.status(200).json({
      message: "Ok",
      data: selectedImage,
    });
  } catch (error) {
    next(error);
  }
};
