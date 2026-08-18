// import multer from "multer"
// import path from "path"
// //multer ka function dS
// const storage = multer.diskStorage(

//     {
//         destination: "./public/profilePics", //multer ka pre defined attricute/property; destination is reserved word 
//         filename: (req, file, cb) => {

//             const uniqueSuffix = Date.now();
//             cb(null, `${file.originalname}_${uniqueSuffix}`) //originalname comes from the file parameter it cannot be changed
//         }
//     }


// )

// const image_upload=multer({storage:storage}).single("userPic")

// export {image_upload}

import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: './public/profilePics',

    // filename is not reserved word and file parameter is an object
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now();
        const ext = path.extname(file.originalname);
        const nameWithoutExt = path.basename(file.originalname, ext);
        cb(null, `${nameWithoutExt}_${uniqueSuffix}${ext}`); // null is for error
    }
})

const image_upload = multer({ storage: storage }).single('userPic')

export { image_upload }