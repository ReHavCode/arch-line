

const express = require("express");
const adminController = require("../../controllers/api/admin.controller");
// * Import adminValidationMiddleware for validate data before send to controller
const adminValidationMiddleware = require("../../middlewares/admin-data-validation.middleware");
// * Import validateObjectId middleware for validate objectId bfore controller
const isValidObjectId = require("../../middlewares/validate-object-id.middleware");

const router = express.Router();


router.route("/").post(adminValidationMiddleware , adminController.create);
router.route("/:adminId").delete(isValidObjectId(["adminId"]) , adminController.delete);

module.exports = router;


