

const Validator = require("fastest-validator");

const v = new Validator();

const schema = {
    firstName: {
        type: "string" ,
        min: 3  
    } ,
    lastName: {
        type: "string"
    } ,
    biography: {
        type: "string" 
    } ,
    profileImage: {
        type: "string" ,
        optional: true
    } ,
    employeeId: {
        type: "string" ,
        min: 10 ,
        max: 10 ,
        numeric: true
    } ,
    education: {
        type: "array" ,
        items: {
            type: "string"
        }
    } ,
    experience: {
        type: "array" ,
        items: {
            type: "string"
        }
    } ,
    age: {
        type: "number" ,
        min: 25
    } ,
    trainingExpertiseCertification: {
        type: "array" ,
        items: {
            type: "string"
        }
    } ,
    city: {
        type: "string"
    } ,
    country: {
        type: "string"
    } ,
    $$strict: true
};

const check = v.compile(schema);

module.exports = check;

