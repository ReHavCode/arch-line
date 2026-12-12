
const bcrypt = require("bcrypt");

// * Hash util for hashing pass before save to DB
const hashPassword = async (password) => {

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password , salt);
    return hashedPassword;

} 


// * To compare the password that the user enters with the hashed password stored in the DB
const comparePassword = async (password , hashedPassword) => {

    const isMatch = await bcrypt.compare(password , hashedPassword);    
    return isMatch;

}


module.exports = {hashPassword , comparePassword};

