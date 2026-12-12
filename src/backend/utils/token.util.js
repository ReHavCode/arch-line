

const jwt = require("jsonwebtoken");


// * Generate Access Token when loged in successfuly

const createAccessToken = (user) => {
  console.log("ACCESS_TOKEN_SECRET:", process.env.ACCESS_TOKEN_SECRET);

  return jwt.sign(
    {
      sub: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m" }
  );
};

// * Generate Refresh Token for get new accessToken

const createRefreshToken = (user) => {
  console.log("REFRESH_TOKEN_SECRET:", process.env.REFRESH_TOKEN_SECRET);

  return jwt.sign(
    { sub: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || "7d" }
  );
};

module.exports = {createAccessToken , createRefreshToken}

