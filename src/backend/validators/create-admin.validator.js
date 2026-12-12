

const Validator = require("fastest-validator");

const v = new Validator();

const schema = {
    firstName: {
        type: "string" ,
        min: 3 ,
        max: 15
    } ,
    lastName: {
        type: "string" ,      
        min: 3 ,
        max: 15
    } ,
    email: {
        type: "email" 
    } ,
    password: {
        type: "string" ,
        min: 6 ,
        max: 128
    } ,
    role: {
        type: "enum" ,
        values: ["admin" , "superadmin"] ,
        optional: true ,
    } ,
    $$strict: true
}

const check = v.compile(schema);


module.exports = check;
