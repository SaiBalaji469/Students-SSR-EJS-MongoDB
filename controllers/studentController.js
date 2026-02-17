const Student = require("../models/studentModel");

exports.showStudents = async (req, res) => {
  const students = await Student.find();
  res.render("students", { students });
};


exports.createStudent = async (req, res) => {
  await Student.create({ name: req.body.name });
  res.redirect("/");
};

exports.deleteStudent = async (req, res)=>{
  const id = req.params.id
  await Student.findByIdAndDelete(id)
  res.redirect("/")
}



