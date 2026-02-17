const express = require("express");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const studentRoutes = require("./routes/studentRoutes");
app.use("/", studentRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
