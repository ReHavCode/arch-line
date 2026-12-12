// * Import Building service
const buildingService = require("../../services/building.service");
// * Import projectExecutiveService
const projectExecutiveService = require("../../services/project-executive.service");

// * Controllers related to building APIs:

// * Url: / | method: POST | Description: Create new building
exports.create = async (req, res, next) => {

  let buildingImages = null;
  // * Catch Images from request
if (req.files && req.files.length > 0) {
  buildingImages = req.files.map(file => ({
    path: `/uploads/building-images/${file.filename}`,
    alt: file.originalname,
  }));
}


  try {
    // * Fetch the data required for create building from the middleware after validate
    const { buildingData } = req;

    // * If validation was successfully
    const projectExecutive = await projectExecutiveService.findByEmployeeId(
      buildingData.projectExecutiveEmployeeId
    );

    // * If projectExecutive not found with this employeeId
    if (!projectExecutive) {
      return res.status(404).json({
        message: "There is no executive with this personnel number.",
      });
    }

    const newBuilding = await buildingService.create(
      buildingData,
      buildingImages
    );

    return res.status(201).json({
      message: "New building created succesfully",
      data: newBuilding,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: / | method: GET | Description: Get all buildings
exports.getAll = async (req, res, next) => {
  try {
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

    const buildings = await buildingService.findAll(
      limit,
      marketSector,
      startDate,
      endDate,
      city,
      country,
      sort,
      order
    );
    return res.status(200).json({
      message: "Ok",
      data: buildings,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId | method: GET | Description: Get One building
exports.getOne = async (req, res, next) => {
  try {
    const { buildingId } = req.params;
    const building = await buildingService.findById(buildingId);

    // * If objectId is valid but data is not exists with this objectId
    if (!building) {
      return res.status(404).json({
        message: "There is not building",
      });
    }

    return res.status(200).json({
      message: "Ok",
      data: building,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId | method: DELETE | Description: Delete one building
exports.deleteOne = async (req, res, next) => {
  try {
    const { buildingId } = req.params;

    const deleteResault = await buildingService.remove(buildingId);
    // * If objectId is valid but data is not exists with this objectId
    if (!deleteResault.deletedCount) {
      return res.status(404).json({
        message: "There is no building",
      });
    }

    return res.status(200).json({
      message: "Building deleted successfully",
      deletedCount: deleteResault.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId | method: PATCH | Description: Update one building
exports.updateOne = async (req, res, next) => {
  try {
    // * fetch builgingId from request params for update one
    const { buildingId } = req.params;

    // * Fetch the data required for create building from the middleware after validate
    const { buildingData } = req;

    // * Fetch rpoject executives employeeIds to validate
    const employeeIds = buildingData.projectExecutiveEmployeeId;

    for (const employeeId of employeeIds) {
      const projectExecutive = await projectExecutiveService.findByEmployeeId(
        employeeId
      );
      // * If project executive is not exists with this employeeId
      if (!projectExecutive) {
        return res.status(404).json({
          message: `There is no project executive with this employeeId: ${employeeId}`,
        });
      }
    }

    const updatedBuilding = await buildingService.update(
      buildingId,
      buildingData
    );

    return res.status(200).json({
      message: "Building updated successfully",
      data: updatedBuilding,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:buildingId | method: PATCH | Description: Update one building
exports.updateDetails = async (req , res , next) => {

  try{
    const {buildingId} = req.params;
  }catch(error){
    next(error);
  }

}

