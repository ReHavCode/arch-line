

// * Import buildingValidator for validate data before send to controller
const buildingValidator = require("../validators/create-building.validator");

const validateBuildingMiddleware = (req , res , next) => {
    // * Fetch the data needed to build the building from the request to validate it (Object destructring).
    const {title , description , startDate , endDate , squareFootage , marketSector , location , projectExecutiveEmployeeId , architects , city , country , client , summary} = req.body;

    const buildingData = {
        title , 
        description ,
        startDate ,
        endDate ,
        squareFootage ,
        marketSector ,
        location , 
        projectExecutiveEmployeeId ,
        architects ,
        city ,
        country ,
        client , 
        summary
    };

    // * Validate data before send to controller and DB
    const validationResault = buildingValidator(buildingData);

    // * If validation failed
    if(validationResault !== true){
        return res.status(422).json(validationResault);
    }

    // * If validation passed successfully
    req.buildingData = buildingData;
    next();

}


module.exports = validateBuildingMiddleware;

