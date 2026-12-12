

// * Import normalize utils for convert fields
const {normalizeArray} = require("../utils/normalize.util");
const {normalizeNumber} = require("../utils/normalize.util");
const {normalizeObject} = require("../utils/normalize.util");


// * Convert fields to valid types
const normalizeFieldsMiddleware = (fieldsConfig , defaultValues) => {
    return (req , res , next) => {
            console.log("BODY BEFORE NORMALIZE:", req.body);
        for(const field in fieldsConfig){
            const type = fieldsConfig[field];
            switch(type){
                case "array": 
                    req.body[field] = normalizeArray(req.body[field]);
                    break;
                case "number": 
                    req.body[field] = normalizeNumber(req.body[field] , defaultValues.number);
                    break;
                case "object":
                    req.body[field] = normalizeObject(req.body[field]);
            }
        }
        console.log("7");
        next();
    }
}

module.exports = normalizeFieldsMiddleware;


