

const jwt = require("jsonwebtoken");
const adminService = require("../services/admin.service");

const authPage = ({ required = true } = {}) => {
  return async (req, res, next) => {
    try {
    // * Get access token form cookies
      const token = req.cookies.accessToken;


      if (!token) {
        if (required) {
          return res.redirect("/login");
        }

        req.user = null;
        res.locals.user = null;
        return next();
      }

      // * Verify access token
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      // * Find user data for id
        const user = await adminService.findOne(decoded.sub);

     
        
       if (!user) {
        // * Login is optional or not
        if (required) {
          return res.redirect("/login");
        }
        // * Login by guest
        req.user = null;
        res.locals.user = null;
        return next();
      }


      req.user = user;
      res.locals.user = user; 
      next();

    } catch (err) {
      if (required) {
        return next(err);
      }
      req.user = null;
      res.locals.user = null;
      next(); 
    }
  };
};


module.exports = authPage;
