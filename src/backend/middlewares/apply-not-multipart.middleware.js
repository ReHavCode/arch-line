

const applyIfNotMultipart = (middleware) => {
    try{
            return (req , res, next) => {
        if(!req.is("multipart/form-data")){
            console.log("test1");
            return middleware(req , res , next);
        }
        console.log("test 2");
        next();
    }
    }catch(e){
        console.error("saada");
    }
}

module.exports = applyIfNotMultipart;

