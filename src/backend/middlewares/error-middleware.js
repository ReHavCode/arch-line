

// * Error handeling middleware
const errorMiddleware = (err , req , res , next) => {
    return res.status(err.status || 500).json({
        statusCode: err.status || 500 ,
        message: err.message || "Server Error" ,
        success: false
    });
}

module.exports = errorMiddleware;


