// * Import createExecutiveValidator for validation datas
const createExecutiveValidator = require("../../validators/create-executive.validator");
// * Import projectExecutiveService
const projectExecutiveService = require("../../services/project-executive.service");

// * Url: / | method: POST | Description: Create new project executive
exports.create = async (req, res, next) => {
  try {
    const profileImagePath = req.file ? `/uploads/profile-images/project-executives/${req.file.filename}` : null;

    // * fetch data needed to projectExecutive from the request to validate (object destructring).  fetch the data needed to build the building from the request to validate it (Object destructring).

    const {
      firstName,
      lastName,
      biography,
      employeeId,
      education,
      experience,
      trainingExpertiseCertification,
      age,
      city ,
      country
    } = req.body;

    const projectExecutiveData = {
      firstName,
      lastName,
      biography,
      employeeId,
      education,
      experience,
      trainingExpertiseCertification,
      age: age ? Number(age) : null,
      profileImage: profileImagePath,
      city ,
      country
    };

    // * Validattion data before send to DB

    const validationResault = createExecutiveValidator(projectExecutiveData);

    if (validationResault !== true) {
      return res.status(422).json(validationResault);
    }

    // * If validation is successfully
    const newProjectExecutive = await projectExecutiveService.register(
      projectExecutiveData,
      profileImagePath
    );

    return res.status(201).json({
      message: "New project execute registered successfully",
      data: newProjectExecutive,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: / | method: GET | Description: Get all project executive
exports.getAll = async (req, res, next) => {
  try {
    const projectExecutives = await projectExecutiveService.findAll();
    return res.status(200).json({
      message: "Ok",
      data: projectExecutives,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:projectExecutiveId method: GET | Description: Get one project executive
exports.getOne = async (req, res, next) => {
  try {
    const { employeeId } = req.params;
    const projectExecutive = await projectExecutiveService.findByEmployeeId(
      employeeId
    );
    if (!projectExecutive) {
      return res.status(404).json({
        message: `There is not project executive with this employeeId: ${employeeId}`,
      });
    }
    return res.status(200).json({
      message: "Ok",
      data: projectExecutive,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:projectExecutiveId | method: DELETE | Description: Remove one project executive
exports.deleteOne = async (req, res, next) => {
  try {
    const { employeeId } = req.params;
    const deleteResault = await projectExecutiveService.remove(employeeId);

    return res.status(200).json({
      message: "Project executive deleted successfully",
      deletedCount: deleteResault.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

// * Url: /:id | method: PATCH | Description: Update details of project executive
exports.updateDetails = async (req , res , next) => {
  try{
        const {projectExecutiveId} = req.params;

    const updateData = req.body;

    const updatedProjectExecutive = await projectExecutiveService.updateDetails(id , updateData);

    res.status(200).json({
      message: "Project executive updated successfully" ,
      data: updatedProjectExecutive ,
      success: true
    });
  }catch(error){
    next(error);
  }

}

// * Url: /:id | method: PATCH | Description: Update avatar of project executive
exports.updateAvatar = async (req , res , next) => {

  try{
      const {projectExecutiveId} = req.params;

    const profileImagePath = req.file ? `/uploads/profile-images/project-executives/${req.file.filename}` : null;


    const projectExecute = await projectExecutiveService.updateAvatar(id , profileImagePath);

    res.status(200).json({
      message: "Avatar updated successfully" ,
      success: true ,
      projectExecute
    });
  }catch(error){
    next(error);
  }



}
