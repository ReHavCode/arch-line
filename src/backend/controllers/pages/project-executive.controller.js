
// * Import project executive service for works on collection
const projectExecutiveService = require("../../services/project-executive.service");
// * Static datas
const staticPagesData = require("../../data/static-pages.data");
const buildingService = require("../../services/building.service");

// * Url: /project-executives/add | method: GET | Description: For render add project executive page
exports.addProjectExecutivePage = (req , res , next) => {
    res.status(200).render("add-project-executive" , {
        pageTitle: "Dashboard - ArchLine Construction"
    });
}


// * Url: /project-executives/:id/edit | method: GET | Description: For render edit project executive page
exports.editProjectExecutivePage = async (req , res , next) => {

    try{

        const {projectExecutiveId} = req.params;

        const projectExecutive = await projectExecutiveService.findById(projectExecutiveId);

        res.status(200).render("edit-project-executive" , {
            projectExecutive ,
            pageTitle: "Dashboard - ArchLine Construction"
        });
    }catch(error){
        next(error);
    }

}

// * Url: /:projectExecutiveId | method: GET | Description: For render project executive page
exports.projectExecutivePage = async (req , res , next) => {

    try{

            const {projectExecutiveId} = req.params;


    // * fetch projct executive data
    const projectExecutive = await projectExecutiveService.findById(projectExecutiveId);

    const buildings = await buildingService.findByEmployeeId(projectExecutive.employeeId);

    if(!projectExecutive){
        return res.status(404).render("404" , staticPagesData.notFound);
    }

    res.status(200).render("project-executive" , {
        ...staticPagesData.projectExecutive ,
        projectExecutive , 
        buildings
    });

    }catch(error){
        console.error("Error in projectExecutiveController.projectExecutivePage: " , error);
        next(error);
    }

}



