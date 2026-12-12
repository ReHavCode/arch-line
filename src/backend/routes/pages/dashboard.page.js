

const express = require("express");
// * Import controllers
const buildingController = require("../../controllers/pages/buildingController");
const projectExecutiveController = require("../../controllers/pages/project-executive.controller");
const adminController = require("../../controllers/pages/admin.controller");
// * For validation object id before send to controller
const validateObjectId = require("../../middlewares/validate-object-id.middleware");

const router = express.Router();

// * ===================================== HOME DASHBOARD ===================================
router.get("/" , (req , res) => {
    res.status(200).render("dashboard" , {
        pageTitle: "Dashboard - ArchLine Construction" ,
        user: req.user 
    })
});


// * ===================================== BUILDINGS ===================================
router.get("/buildings/add" , buildingController.addBuildingPage); // * Add building page 
router.get("/buildings/:buildingId/edit" , validateObjectId(["buildingId"]) , buildingController.editbuildingPage); // * Update building page


// * ===================================== PROJECT EXECUTIVES ===================================
router.get("/project-executives/add" , projectExecutiveController.addProjectExecutivePage);
router.get("/project-executives/:projectExecutiveId/edit" , validateObjectId(["projectExecutiveId"]) , projectExecutiveController.editProjectExecutivePage);

// * ===================================== ADMINS ===================================
router.get("/admins" , adminController.adminListPage);
router.get("/admins/add" , adminController.addAdminPage);


module.exports = router;

