


require("dotenv").config();
const express = require("express");
const path = require("path");
// * Run DB config module to connect to MongoDB
require("../../config/db.config");
const cookieParser = require("cookie-parser");
// * Import helmet middleware to increase project security
const helmet = require("helmet");
// * Import cors middleware and cors config for define white origins to send request
const cors = require("cors");
const corsOption = require("../../config/cors.config");
// * Import applyIfNotMultipart middleware to skip multipart/form-data requests (body is handled by multer)
const applyIfNotMultipart = require("./middlewares/apply-not-multipart.middleware");
// * Import camelCase middleware for conver to camel case
const camelCase = require("./middlewares/camel-case-keys.middleware");
// * Import removeEmptyFields middleware for remove empty fields
const removeEmptyFields = require("./middlewares/omit-empty.middleware");
// * Import morgan middleware for log request informations
const morgan = require("morgan");
// * Import middleware for handling for routes that don't exist
const notFoundMiddleware = require("./middlewares/not-found.middleware");
// * Import middleware for handling errors
const errorMiddleware = require("./middlewares/error-middleware");
// * Import auth middlewares for private route
const authPageMiddleware = require("./middlewares/auth-page.middleware");
const authApiMiddleware = require("./middlewares/auth-api.middleware");
// * Import API routers
const buildingRouter = require("./routes/api/building.routes");
const projectExecutiveRouter = require("./routes/api/project-executive.routes");
const adminRouter = require("./routes/api/admin.routes");
const authRouter = require("./routes/api/auth.routes");
// * Import pages routers
const homePageRouter = require("./routes/pages/home.page");
const aboutPageRouter = require("./routes/pages/about.page");
const contactPageRouter = require("./routes/pages/contact.page");
const loginPageRouter = require("./routes/pages/login.page");
const dashboardPageRouter = require("./routes/pages/dashboard.page");
const buildingsPageRouter = require("./routes/pages/buildings.page");
const projectExecutivesPageRouter = require("./routes/pages/project-executive.page");


const app = express(); // * Server

// * Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// * Static files
app.use(express.static(path.join(__dirname, "../../public")));
// * Path template engin
app.set("views", path.join(__dirname, "../../views", "pages"));
app.set("view engine", "ejs");
// * Parse cookies
app.use(cookieParser());
// * Setting security response headers
// app.use(helmet());
// * Define white origins by cors
app.use(cors(corsOption));
// * Display information about requests sent to the server
app.use(morgan("dev"));
// * Remove empty fields before reaching controllers
// * Normalize request body keys to camelCase
app.use(applyIfNotMultipart(removeEmptyFields), applyIfNotMultipart(camelCase));

// * APIs route

app.use("/api/buildings" ,  buildingRouter);
app.use("/api/project-executives"  , projectExecutiveRouter);
app.use("/api/admins" ,  adminRouter);
app.use("/api/auth"  ,  authRouter);

// * Pages route
app.use("/" , authPageMiddleware({required: false}) , homePageRouter); // home page
app.use("/about" , aboutPageRouter); // about page
app.use("/contact" , contactPageRouter); // contact page
app.use("/login" , loginPageRouter); // login page
app.use("/dashboard" , authPageMiddleware({required: true}) , dashboardPageRouter); // dashboard page
app.use("/buildings" , authPageMiddleware({required: false}) , buildingsPageRouter);
app.use("/project-executives" , projectExecutivesPageRouter); 

// * For handling paths that do not exist in the project (not found middleware)
app.use(notFoundMiddleware);
// * Error handling middleware
app.use(errorMiddleware);

module.exports = app;
