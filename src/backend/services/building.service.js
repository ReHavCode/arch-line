// * Import buildingModel for works on collection
const BuildingModel = require("../models/building.model");
// * Import buildingImageService
const buildingImageService = require("./building-image.service");
// * Import projectExecutiveService for validate employeeId
const projectExecutiveService = require("./project-executive.service");

// * Create building with images service
const create = async (buildingData, buildingImages) => {
    // * Fetch employeeIds for define project executives ID
    const employeeIds = buildingData.projectExecutiveEmployeeId;

    // * Define the ID of project executives by employeeId before store data into the DB
    const projectExecutivesIds = [];
    for (const employeeId of employeeIds) {
      const projectExecutive = await projectExecutiveService.findByEmployeeId(
        employeeId
      );
      // * If project executive is not exists with this employeeId
      if (!projectExecutive) {
        throw new Error(
          `There is no project executive with this employeeId: ${employeeId}`
        );
      }
      projectExecutivesIds.push(projectExecutive._id);
    }

    // * Create new building
    const newBuilding = await BuildingModel.create({
      ...buildingData,
      startDate: new Date(buildingData.startDate),
      endDate: new Date(buildingData.endDate),
      // * Access to project executive objectId and store the objectId as a relation field by employeeId
      projectExecutive: projectExecutivesIds,
    });

    // * Create new building images
    buildingImages
      ? await buildingImageService.createMany(buildingImages, newBuilding._id)
      : null;

    return newBuilding;

};

// * Get all buildings by order service
const findAll = async (
  limit,
  marketSector,
  startDate,
  endDate,
  city,
  country,
  sort,
  order
) => {

    // * Fetch customed data with request query values entred ​​by the client (set filters to response).
    const filters = {};

    if (marketSector) filters.marketSector = marketSector;
    if (startDate) filters.startDate = startDate;
    if (endDate) filters.endDate = endDate;
    if (city) filters.city = city;
    if (country) filters.country = country;

    // * Set limit for pagination
    const limitCount = limit ? Number(limit) : null;
    // * Set sort field and order for customed by order

    const sortSetting = {};

    if (sort) {
      const validFieldForSort = ["startDate", "endDate", "squareFootage"];
      if (validFieldForSort.includes(sort)) {
        sortSetting[sort] = order === "desc" ? -1 : 1;
      } else {
        throw new Error(`Invalid sort field: ${sort}`);
      }
    }
    const selectedBuildings = await BuildingModel.find(filters)
      .populate("images", "_id src -building")
      .select("-__v -createdAt -updatedAt")
      .sort(sortSetting)
      .limit(limitCount);
    return selectedBuildings;
};

// * Get one building service
const findById = async (buildingId) => {

    const selectedBuilding = await BuildingModel.findById(buildingId)
      .populate("images", "_id src -building").populate("projectExecutive" , "_id firstName lastName employeeId")
      .select("-__v -createdAt -updatedAt");
    return selectedBuilding;

};

// * Get All by employeeId building service
const findByEmployeeId = async (employeeId) => {
  const buildings = await BuildingModel.find({employeeId}).limit(4);
  return buildings;
}

// * Delete one building service
const remove = async (buildingId) => {
    const deleteResult = await BuildingModel.deleteOne({ _id: buildingId });
    return deleteResult;

};

// * Update one building service
const update = async (buildingId, buildingData) => {
    // * Fetch employeeIds for define project executives ID
    const employeeIds = buildingData.projectExecutiveEmployeeId;

    // * Define the ID of project executives by employeeId before store data tnto the DB
    const projectExecutivesIds = [];
    for (const employeeId of employeeIds) {
      const projectExecutive = await projectExecutiveService.findByEmployeeId(
        employeeId
      );
      if (!projectExecutive) {
        throw new Error(
          `There is no project executive with this employeeId: ${employeeId}`
        );
      }
      projectExecutivesIds.push(projectExecutive._id);
    }

    // * Update building
    const updatedBuilding = await BuildingModel.findOneAndUpdate(
      { _id: buildingId },
      {
        $set: {
          ...buildingData,
          startDate: new Date(buildingData.startDate),
          endDate: new Date(buildingData.endDate),
          // * Access to project executive objectId and store the objectId as a relation field by employeeId
          projectExecutive: projectExecutivesIds,
        },
      },
      {
        new: true,
      }
    ).select("-__v  -createdAt -id");
    return updatedBuilding;

};

// * Find related project
const findRelatedProjects = async (currentBuildingId , limitCount) => {

    // * Fetch current building datas
    const currentBuilding = await findById(currentBuildingId);

    if(!currentBuilding) return [];

    const relatedBuildings = await BuildingModel.find({
      _id: {$ne: currentBuilding._id} ,
      marketSector: {$in: currentBuilding.marketSector}
    }).select("-__v -createdAt -updatedAt").populate("images" , "-_id").limit(limitCount);

    return relatedBuildings;

}


module.exports = { create, findAll, findById, remove, update , findRelatedProjects , findByEmployeeId};
