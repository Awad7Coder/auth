const jwt = require("jsonwebtoken")

module.exports = (payload) =>{
    const token =  jwt.sign(
        payload,
        process.env.SECERT_KEY_JWT,
    { expiresIn: process.env.JWT_EXPIRES_IN } // must be an object
    )
    return token
}