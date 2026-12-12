

// * Import static page datas
const staticPagesData = require("../../data/static-pages.data");
const buildingService = require("../../services/building.service");
// * Import toDateInput util for convert date format to valid date format for inputs 
const toDateInput = require("../../utils/date");


// * Url: /building/add | method: GET | Description: For render add building page
exports.addBuildingPage = (req , res ) => {

    res.status(200).render("addBuilding" , {
        pageTitle: "شرکت ساختمانی آرچ لاین - داشبورد"
    });
}

// * Url: /building/:buildingId/edit | method: get | Description: For render edit building page
exports.editbuildingPage = async (req , res , next) => {
    try{
            const {buildingId} = req.params;

    const building = await buildingService.findById(buildingId);

    if(!building){
        return res.render("buildings");
    }

    // * For conver to valid input date format 
    const startDateInputValue  = toDateInput(building.startDate);
    const endDateInputValue = toDateInput(building.endDate);

    res.status(200).render("edit-buildings" , {
        pageTitle: "شرکت ساختمانی آرچ لاین - داشبورد" ,
        building ,
        startDateInputValue ,
        endDateInputValue
    });
    }catch(error){
        next(error);
    }
}

// * Url: /buildings/:id | method: GET | Description: For render building page
exports.buildingPage = async (req , res , next) => {
    try{
        const {buildingId} = req.params;

        const building = await buildingService.findById(buildingId);

        // * If building is not exists with this id
        if(!building){
            return res.status(404).render("404" , staticPagesData.notFound);
        }

        const relatedBuildings = await buildingService.findRelatedProjects(building._id , 4);

        res.status(200).render("building" , {
            pageTitle: building.title + ' - شرکت ساختمانی آرچ لاین' ,
            heroTitle: building.title ,
            ...staticPagesData.building ,
            relatedBuildings ,
            building
        });


    }catch(error){
        console.error("Error in buildingContoller.buildingPage: " , error);
        next(error);
    }

}

// * Url: /buildings | method: GET | Description: For render building list page
exports.buildingListPage = async (req , res , next) => {

    try{
        // * Fetch filter items form request query (object destructring);
        const {
            limit,
            startDate,
            endDate,
            marketSector,
            city,
            country,
            sort,
            order,  
        } = req.query;

    const buildings = await buildingService.findAll(limit,
      marketSector,
      startDate,
      endDate,
      city,
      country,
      sort,
      order
    );

    return res.status(200).render("buildings-list" , {
        ...staticPagesData.buildingsList , 
        buildings
    });

    }catch(error){
        console.error("Error in buildingController.buildingListPage: " , error);
        next(error);
    }

}

