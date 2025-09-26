
const mongoose = require("mongoose");

const db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✔ Monogo Server Work")

  } catch (e) {
    console.error("Error Connectio",e.message)
    process.exit(1);
  }
};
module.exports = db;
