

const mongoose = require("mongoose");

// * Connect To MongoDB With ODM Mongoose
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Server Connected To DB Successfully");
  })
  .catch((error) => {
    console.error("Database Connection Error:", error);
    process.exit(1);
  });
