const express = require("express");
// * Import controllers
const projectExecutiveController = require("../../controllers/pages/project-executive.controller");
// * Import isValidObjectId middleware for validate id before sending to DB
const isValidObjectId = require("../../middlewares/validate-object-id.middleware");

const router = express.Router();
// * ================================================ building pages =============================================

router
  .route("/:projectExecutiveId")
  .get(
    isValidObjectId(["projectExecutiveId"]),
    projectExecutiveController.projectExecutivePage,
  );

// * =============================================================================================================

module.exports = router;
