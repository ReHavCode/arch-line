const express = require("express");
// * Import controllers related to buildingRouter
const buildingController = require("../../controllers/api/building.controller");
const buildingImageController = require("../../controllers/api/building-images.controller");
// * Import multer middleware for upload files
const uploader = require("../../middlewares/multer.middleware");
// * Import validateObjectId middleware for validate objectId bfore controller
const isValidObjectId = require("../../middlewares/validate-object-id.middleware");
// * Import removeEmptyFields middleware and use after multer middleware for access to form-data and remove empty fields
const removeEmptyFieldsMiddleware = require("../../middlewares/omit-empty.middleware");
// * Import camelCase middleware and use after multer middleware for access to for-data and change data to valid format (camelCasse)
const camelCaseMiddleware = require("../../middlewares/camel-case-keys.middleware");
// * Import normalizeFieldsMiddleware for conver data to valid types;
const normalizeFieldsMiddleware = require("../../middlewares/normalize-fields.middleware");
// * Import validateBuildingMiddleware for validate data before send to controller and DB
const validateBuildingMiddleware = require("../../middlewares/building-validation.middleware");

// * Create router of builings
const buildingRouter = express.Router();


buildingRouter
  .route("/")
  .post(
    uploader.array("buildingImage", 6),
    removeEmptyFieldsMiddleware,
    camelCaseMiddleware,
    normalizeFieldsMiddleware(
      {
        squareFootage: "number",
        marketSector: "array",
        projectExecutiveEmployeeId: "array",
        progress: "number",
        architects: "array",
        location: "object",
      },
      { number: 0 }
    ),
    validateBuildingMiddleware,
    buildingController.create
  )
  .get(buildingController.getAll);
buildingRouter
  .route("/:buildingId")
  .get(isValidObjectId(["buildingId"]), buildingController.getOne)
  .delete(isValidObjectId(["buildingId"]), buildingController.deleteOne)
  // .patch(
  //   normalizeFieldsMiddleware(
  //     {
  //       squareFootage: "number",
  //       marketSector: "array",
  //       projectExecutiveEmployeeId: "array",
  //       progress: "number",
  //       architects: "array",
  //     },
  //     { number: 0 }
  //   ),
  //   validateBuildingMiddleware,
  //   buildingController.updateOne
  // )

buildingRouter
  .route("/:buildingId/images")
  .get(isValidObjectId(["buildingId"]), buildingImageController.getAll)
  .post(
    isValidObjectId(["buildingId"]),
    uploader.array("buildingImage", 5),
    buildingImageController.createMany
  )
  .delete(isValidObjectId(["buildingId"]), buildingImageController.deleteAll);
buildingRouter
  .route("/:buildingId/images/:imageId")
  .delete(
    isValidObjectId(["buildingId", "imageId"]),
    buildingImageController.deleteOne
  )
  .get(
    isValidObjectId(["buildingId", "imageId"]),
    buildingImageController.getOne
  );


buildingRouter.patch('/:buildingId/details' , buildingController.updateDetails);


module.exports = buildingRouter;
