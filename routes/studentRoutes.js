const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");

router.get("/", controller.showStudents);
router.post("/add", controller.createStudent);
router.post("/delete/:id", controller.deleteStudent);

module.exports = router;
