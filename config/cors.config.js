

// * Define valid origins for send request to server | origin => protcol + domain(IP) + port
const whiteList = ["http://localhost:3000" , "http://127.0.0.1:3000"];

// * Define CORS options
const corsOptions = {
    origin: function(origin , callback) {
        // * Allowed requests without origin (PostMan)
        if(!origin) return callback(null , true);

        if(whiteList.includes(origin)){
            callback(null , true);
        }else{
            callback(new Error("Not allowed by CORS"));
        }
    }
}

module.exports = corsOptions;

