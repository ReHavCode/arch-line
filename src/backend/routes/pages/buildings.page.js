

const express = require("express");
// * Import controllers
const buildingController = require("../../controllers/pages/buildingController");
// * Import isValidObjectId middleware for validate id before sending to DB
const isValidObjectId = require("../../middlewares/validate-object-id.middleware");



const router = express.Router();

// * ================================================ building pages =============================================

router.get("/" , buildingController.buildingListPage);
router.get("/:buildingId" , isValidObjectId(["buildingId"]) , buildingController.buildingPage);

// * =============================================================================================================


module.exports = router;

