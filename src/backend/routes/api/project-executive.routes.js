

const express = require("express");
// * Import controller related to executiveRouter
const projectExecutiveController = require("../../controllers/api/project-executive.controller");
// * Import multer middleware for upload file
const uploader = require("../../middlewares/multer.middleware");
// * Import removeEmptyFields middelware and use after multer middleware for access to form-data and remove empty fields
const removeEmptyFields = require("../../middlewares/omit-empty.middleware");
// * Import camelCase middleware and use after multer middleware for access to for-data to change data to valid format (camelCase)
const camelCase = require("../../middlewares/camel-case-keys.middleware");
const validateObjectId = require("../../middlewares/validate-object-id.middleware");

// * Create router of projectExecutive
const projectExecutiveRouter = express.Router();

projectExecutiveRouter
  .route("/")
  .post(
    uploader.single("projectExecutiveAvatar"),
    removeEmptyFields,
    camelCase,
    projectExecutiveController.create
  )
  .get(projectExecutiveController.getAll);
projectExecutiveRouter
  .route("/:employeeId")
  .get(projectExecutiveController.getOne)
  .delete(projectExecutiveController.deleteOne);

projectExecutiveRouter.patch("/:projectExecutiveId" , validateObjectId(["id"]) , projectExecutiveController.updateDetails);
projectExecutiveRouter.patch("/:projectExecutiveId/avatar" , validateObjectId(["id"]) , uploader.single("projectExecutiveAvatar") , projectExecutiveController.updateAvatar);

module.exports = projectExecutiveRouter;
