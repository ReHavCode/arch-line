

const buildingService = require("../../services/building.service");
const ProjectExecutiveModel = require("../../models/project-executive.model");
// * Import static page datas
const staticPagesData = require("../../data/static-pages.data");

const express = require("express");


const router = express.Router();

router.get("/" , async (req , res , next) => {

    try{

        const buildings = await buildingService.findAll();
        // const buildings = await BuildingModel.find({}).limit(4);

        const projectExecutives = await ProjectExecutiveModel.find().limit(6);

    res.render("home" , {
        ...staticPagesData.home ,
        buildings ,
        projectExecutives
    });
    }catch(error){
        next(error);
    }
});

module.exports = router;

