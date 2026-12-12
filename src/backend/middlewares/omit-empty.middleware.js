

// * Import omitEmpty for remove invalid fields before send to controller
const omitEmpty = require("omit-empty");
// * Import isEmpty util for check empty fields
const isEmpty = require("../utils/is-empty.util");

// * Zeros that must be removed
const zeroInvalidFields = ["squareFootage" , "employeeId" , "age"];

// * Skip this middleware for requests with these HTTP methods, 
// * They  do not have a request body (GET, DELETE)
const skipMethod = ["GET" , "DELETE"];

const removeEmptyFieldsMiddleware = (req , res , next) => {
    try{

        // * Skip this middleware for HTTP methods that do not usually have a request body
        if(skipMethod.includes(req.method)) return next();

        // * If request body was undefiend 
        if(!req.body){
            const error = new Error("No data set in request body");
            error.statusCode = 400; // * bad request
            return next(error);
        };
        // * Remove undefiend , null , ""
        const cleanedBody = omitEmpty(req.body);

        // * Check all data from request body
        Object.entries(cleanedBody).forEach(([key , value]) => {    
            // * Trim strings & remove blank strings
            if(isEmpty(value)) delete cleanedBody[key];
            // * Remove Zero for invalid fields
            if(zeroInvalidFields.includes(key) && Number(value) === 0){
                delete cleanedBody[key];
            }
        });

        req.body = cleanedBody;

        next();
    }catch(error){
        console.error("Error in omitEmpty middleware: " , error);
        next(error);
    }
}

module.exports = removeEmptyFieldsMiddleware;
