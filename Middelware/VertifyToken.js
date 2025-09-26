const jwt = require("jsonwebtoken");
const appError = require("../utilites/appError");
const httpStatusText = require("../utilites/statusText");

const verifyToken = (req, res, next) => {
  const header = req.headers["authorization"];

  if (!header) {
    const error = appError.create("token is required", 400, httpStatusText.ERROR);
    return next(error);
  }

  const token = header.split(" ")[1];
  try {
    const currentuser = jwt.verify(token, process.env.SECERT_KEY_JWT);
    req.currentuser = currentuser;
    next();
  } catch (e) {
    const error = appError.create("invalid token", 401, httpStatusText.ERROR);
    return next(error);
  }
};

module.exports =verifyToken