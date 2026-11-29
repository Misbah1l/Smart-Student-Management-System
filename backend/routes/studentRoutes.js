const express = require("express");
const router = express.Router();

const {
    addStudent,
    addManyStudents,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudent
} = require("../controllers/studentController");

// Search Students
router.get("/search", searchStudent);

// Add Multiple Students
router.post("/bulk", addManyStudents);

// Add Single Student
router.post("/", addStudent);

// Get All Students
router.get("/", getStudents);

// Get Student By ID
router.get("/:id", getStudentById);

// Update Student
router.put("/:id", updateStudent);

// Delete Student
router.delete("/:id", deleteStudent);

module.exports = router;
