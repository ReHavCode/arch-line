

// * Skip this middleware for requests with these HTTP methods, 
// * They  do not have a request body (GET, DELETE)
const skipMethod = ["GET" , "DELETE"];

const camelCaseMiddleware = async (req , res , next) => {
    try{    

        // * Skip this middleware for HTTP methods that do not usually have a request body
        if(skipMethod.includes(req.method)) return next();

        // * Import camelCase with ES-Module in CommonJS-Module format (dynamic import)
        const {default: camelCaseKeys} = await import("camelcase-keys");

        // * Change requet body , params , query to cameCase format if are not
        req.body = await camelCaseKeys(req.body , {deep: true});
        req.params = await camelCaseKeys(req.params);
        req.query = await camelCaseKeys(req.query);

        next();
    }catch(error){
        console.error("Error in cameCase middleware: " , error);
        next(error);
    }

}

module.exports = camelCaseMiddleware;
