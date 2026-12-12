

// * Validating information before sending information to the database

const Validator = require("fastest-validator");

const v = new Validator();

const schema = {
    title: {
        type: "string" ,
        min: 5 ,
    } ,
    description: {
        type: "string" 
    } ,
    startDate: {
        type: "string" ,
        // * Valid regex pattern for date
        pattern: [
            /^\d{4}-\d{1,2}-\d{1,2}$/ ,
            /^\d{4}\/\d{1,2}\/\d{1,2}$/ 
        ] 
    } ,
    endDate: {
        type: "string" ,
        // * Valid regex pattern for date
        pattern: [
            /^\d{4}-\d{1,2}-\d{1,2}$/ ,
            /^\d{4}\/\d{1,2}\/\d{1,2}$/
        ]
    } ,
    client: {
        type: "string"
    } ,
    squareFootage: {
        type: "number"
    } ,
    marketSector:{
        type: "array" ,
        items: "string"
    } ,
    projectExecutiveEmployeeId: {
        type: "array" ,
        items: {
            type: "string" ,
            length: 10
        }
    } ,
    architects: {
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
    progress: {
        type: "number" ,
        optional: true ,
        min: 0 ,
        max: 100
    } ,
    summary: {
        type: "string"
    } , 
    location: {
        type: "object",
        props: {
            // * For latitude from -90 to 90
            lat: {type: "number"},
            // * For longitude form -180 to 180
            lng: {type: "number"}
        }
    } ,
    $$strict: true
};

const check = v.compile(schema);

module.exports = check;
