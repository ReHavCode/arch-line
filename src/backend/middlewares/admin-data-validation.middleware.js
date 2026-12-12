

// * Import createAdminValidator for validate data before send to DB
const createAdminValidator = require("../validators/create-admin.validator");

const adminValidationMiddleware = (req , res , next) => {
    // * Fetch datas from request
    const {firstName , lastName , email , password , role} = req.body;

    const adminData = {
        firstName ,
        lastName ,
        email ,
        password ,
        role
    }

    // * Validate data before send to DB
    const validationResult = createAdminValidator(adminData);

    if(validationResult !== true){
        return res.status(422).json({errors: validationResult});
    } 
    
    req.adminData = adminData;
    next();

}


module.exports = adminValidationMiddleware;

