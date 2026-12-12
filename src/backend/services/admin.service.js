

// * Import admin model
const AdminModel = require("../models/admin.model");
// * Import auth utils
const {hashPassword} = require("../utils/password.util");


// * Add admin service
const register = async (adminData) => {


        // * Check if an admin with this email already exists.
        const adminWithEmail = await AdminModel.findOne({email: adminData.email});

        // * If exists
        if(adminWithEmail){
            throw new Error("An admin with this email already exists");
        }

        // * Hash password before save to DB
        const hashedPassword = await hashPassword(adminData.password);
        adminData.password = hashedPassword;

        const newAdmin = await AdminModel.create(adminData);

        return newAdmin;

}

// * Find all admin service
const findAll = async () => {

        const admins = await AdminModel.find();

        return admins;
}

// * Remove admin by id
const remove = async (adminId) => {
    

        // * Find admin with this id
        const admin = await AdminModel.findById(adminId);

        if(!admin){
            throw new Error("There is no admin with this id");
        }

        // * If access was superadmin
        if(admin.role === "superadmin"){
            const superAdmins = await AdminModel.find({role: "superadmin"});
            // * Not all superadmins should be removed and there should be at least one superadmin.
             if(superAdmins.length <= 1){
                throw new Error("Cannot delete the last super admin!");
            }
        }

        const deleteResult = await AdminModel.deleteOne({_id: adminId});

        return deleteResult;


}

// * Find one by id admin service
const findOne = async (adminId) => {
    const admin = await AdminModel.findById(adminId);
    if(!admin) throw {status: 404 , message: "User not found"}
    return admin;
}

module.exports = {register , findAll , remove , findOne};