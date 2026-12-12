

// * Import adminService for works on collection
const adminService = require("../../services/admin.service");

exports.addAdminPage = (req , res) => {
    res.status(200).render("add-admin" , {
        pageTitle: "Dashboard - ArchLine Construction"
    });
}

exports.adminListPage = async (req , res , next) => {

    try{

      const admins = await adminService.findAll();       


    res.status(200).render("admins-list" , {
        pageTitle: "Dashboard - ArchLine Construction" ,
        admins
    });

    }catch(error){
        console.error("Error in adminController.adminListPage: " , error);
        next(error);
    }


}

