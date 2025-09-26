const dotenv = require("dotenv");
const db = require("./DB/connect");
const express = require("express");
const morgan = require("morgan");
const path = require("path");
const httpStatusText = require("./utilites/statusText")
 
dotenv.config();
db();
const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use('/upload',express.static(path.join(__dirname,"upload")))

const usersRouter = require("./routes/auth_route"); 
app.use("/api/users", usersRouter); // /api/users


// global middleware for not found router
app.use((req, res) => {
  res.status(404).json({
    status: httpStatusText.ERROR,
    message: "this resource is not available",
  });
});

// global error handler
app.use((error, req, res, next) => {
  res
    .status(error.statusCode || 500)
    .json({
      status: error.statusText || httpStatusText.ERROR,
      message: error.message,
      code: error.statusCode || 500,
      data: null,
    });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running${PORT}`));
