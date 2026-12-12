
const jwt = require("jsonwebtoken");
const authService = require("../../services/auth.service");
const adminService = require("../../services/admin.service");
const {createAccessToken} = require("../../utils/token.util");

// * Url: /login | method: POST | Description: Login operation
exports.login = async (req , res , next) => {
    try{

    const { email, password, rememberMe } = req.body;

    const result = await authService.login(email, password);
// * Set cookie if rememberMe was active
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: rememberMe
        ? 30 * 24 * 60 * 60 * 1000
        : 24 * 60 * 60 * 1000,
    };

    // * refresh token → cookie 
    res.cookie("refreshToken", result.refreshToken, cookieOptions);

    // * access token → cookie 
    res.cookie("accessToken", result.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });


        return res.status(200).json({
            message: "Login successful" ,
            redirectTo: "/dashboard"
        });

    }catch(error){
        next(error);
    }
}

// * Url: /refresh-token | method: POST | Description: Create new access token 
exports.refreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) return res.status(401).json({ message: "No refresh token" });

    // * Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    const user = await adminService.findOne(decoded.sub);
    if (!user) return res.status(401).json({ message: "User not found" });

    // * Create new access token
    const newAccessToken = createAccessToken(user);

    // * Send access token in cookie
    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000, // 15min
    });

    res.status(200).json({ message: "Access token refreshed" });
  } catch (error) {
    res.status(401).json({ message: "Invalid refresh token" });
  }
};