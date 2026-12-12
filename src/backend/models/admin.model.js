

// * Import mongoose for create admin model
const mongoose = require("mongoose");

const adminSchama = new mongoose.Schema({
    firstName: {
        type: String ,
        required: true ,
        trim: true ,
        minLength: 3 ,
        maxLength: 15 ,
        lowercase: true 
    } ,
    lastName: {
        type: String ,
        required: true ,
        trim: true ,
        minLength: 3 ,
        maxLength: 15 ,
        lowercase: true
    } ,
    email: {
        type: String ,
        required: true ,
        unique: true ,
        lowercase: true ,
        trim: true
    } ,
    password: {
        type: String , 
        required: true ,
        minLenth: 6 ,
        maxLength: 128
    } ,
    role: {
        type: String ,
        enum: ["superadmin" , "admin"] ,
        default: "admin"
    }
} , {timestamps: true});


const AdminModel = mongoose.model("admins" , adminSchama);

module.exports = AdminModel;

