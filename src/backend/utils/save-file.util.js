

// // * This operation is to save uploaded files to disk from memory after successful validation.
// const fs = require("fs");
// const path = require("path");

// const saveToDisk = (file , folder) => {
//     if(!fs.existsSync(folder)){
//         fs.mkdirSync(folder , {recursive: true});
//     }

//     const ext = path.extname(file.originalname);
//     const fileName = Date.now() + Math.random() + ext;

//     // * Join for file path
//     const filePath = path.join(folder , fileName);

//     fs.writeFileSync(filePath , file.buffer);

//     return filePath;
// }

// module.exports = saveToDisk;

