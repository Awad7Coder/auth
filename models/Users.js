const mongoose = require("mongoose");
const userRoles = require("../utilites/Role")
const userInfo = new mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
    minlength: 6,
  },
  role: {
    type: String, // ["USER", "ADMIN", "MANGER"]
    enum: [userRoles.USER, userRoles.ADMIN, userRoles.MANGER],
    default: userRoles.USER,
  },
  avatar:{
    type:String,
    default:"upload/img.JPG"
  },
  creatAt: {
    type: Date,
    default: Date.now,
  },
});

userInfo.method.toJson = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userInfo);
