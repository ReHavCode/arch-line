

// * Import admin service for works on admin collection
const adminService = require("../../services/admin.service");


// * Url: / | method: POST | Description: Create one admin
exports.create = async (req , res , next) => {
    try{

        const {adminData} = req;

    // * If validation was successfully
    const newAdmin = await adminService.register(adminData);

    return res.status(201).json({
        message: "New admin created successfully" ,
        data: newAdmin
    });

    }catch(error){
        next(error);
    }

}

// * Url: /:adminId | method: DELETE | Description: delete one admin by id
exports.delete = async (req , res , next) => {

    try{

        const {adminId} = req.params;

        const deleteResult = await adminService.remove(adminId);

        if(!deleteResult.deletedCount) {
            return res.starus(404).json({
                message: "There is no admin"
            });
        }

        return res.status(200).json({
            message: "َAdmin Deleted successfully"
        });

    }catch(error){
        next(error);
    }

}

