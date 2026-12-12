

const jwt = require("jsonwebtoken");
const adminService = require("../services/admin.service"); 

const authAPI = ({ required = true } = {}) => {
  return async (req, res, next) => {
    try {
      // * Get token from cookies
      const token = req.cookies.accessToken;

      if (!token) {
        if (required) {
          return res.status(401).json({ message: "Unauthorized. No token provided." });
        }
        req.user = null;
        return next();
      }

    // * Verify token  
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      const user = await adminService.findOne(decoded.sub);

      if (!user) {
        if (required) {
          return res.status(401).json({ message: "Unauthorized. User not found." });
        }
        req.user = null;
        return next();
      }

      req.user = user;

      next();

    } catch (err) {
      if (required) {
        return res.status(401).json({ message: "Unauthorized. Invalid token." });
      }
      req.user = null;
      next();
    }
  };
};

module.exports = authAPI;


