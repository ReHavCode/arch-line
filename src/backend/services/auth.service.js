

// * Import admin model
const AdminModel = require("../models/admin.model");
// * Import auth utils
const {comparePassword} = require("../utils/password.util"); 
const {createAccessToken , createRefreshToken} = require("../utils/token.util");

// * Login admin (compare password)
const login = async (email , password) => {

    const user = await AdminModel.findOne({email});

    // * If there was no admin with this email
    if(!user) throw {status: 404 , message: "User not found"};

    
    const isValidPassword = await comparePassword(password , user.password);
    //* If the password was not valid
    if(!isValidPassword) throw {status: 401 , message: "Incorrect password"}
    

  return {
    user,
    accessToken: createAccessToken(user),
    refreshToken: createRefreshToken(user),
  };

}


module.exports = {login};