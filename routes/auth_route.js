const express = require("express");
const usersController = require("../controllers/auth_con");
const verifyToken = require("../Middelware/VertifyToken");
const appError = require("../utilites/appError");

router = express.Router();

const multer = require("multer");
const diskStorage = multer.diskStorage({   // for define the path file upload in storage 
    destination: function (req,file,cb) {
        console.log("file",file);
        cb(null,"upload")
    },
    filename: function (req,file,cb){  // for stop override repeated files name 
        const ext = file.mimetype.split("/")[1];
        const filename = `user-${Date.now()}.${ext}`;
        cb(null,filename)
    }
})

const fileFilter = (req,file,cb) => {
    const imageType = file.mimetype.split("/")[0];
    if(imageType == "image"){
        return cb(null,true)
    }else {
        return appError.create("this is not image",400)
    }

}

const upload = multer({
    storage:diskStorage,
    fileFilter  //both have same name so delete the value
})

router.route("/").get(verifyToken, usersController.getAllUsers);

router.route("/register").post(upload.single('avatar'),usersController.register);
router.route("/login").post(usersController.login);

module.exports = router;
