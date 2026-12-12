

// * Import isValidObjectId mongoose ODM for validate objectId
const {isValidObjectId} = require("mongoose");

const validateObjectId = (paramsName , source = "params") => {
    return (req , res , next) => {
        for(let paramName of paramsName){
            const objectId = req[source]?.[paramName];
            if(!objectId || !isValidObjectId(objectId)){
                return res.status(400).json({
                    message: `${paramName} must be a valid objectId`
                });
            }
        }
        next();
    }
}

module.exports = validateObjectId;

