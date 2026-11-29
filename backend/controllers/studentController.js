const Student = require("../models/Student");

// 1. Add New Student
const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            success: true,
            message: "Student added successfully!",
            data: student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "This roll number already exists."
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Add Multiple Students
const addManyStudents = async (req, res) => {
    try {
        const students = req.body;

        if (!Array.isArray(students) || students.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide an array of students."
            });
        }

        const savedStudents = await Student.insertMany(students);

        res.status(201).json({
            success: true,
            message: "Multiple students added successfully!",
            count: savedStudents.length,
            data: savedStudents
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.code === 11000
                ? "Duplicate roll number found."
                : error.message
        });
    }
};


// 3. Get All Students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Get Student By ID
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid student ID."
        });
    }
};


// 5. Update Student
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully!",
            data: student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "This roll number already exists."
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 6. Delete Student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully!"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid student ID."
        });
    }
};


// 7. Search Student
const searchStudent = async (req, res) => {
    try {
        const { name, rollNumber } = req.query;

        if (!name && !rollNumber) {
            return res.status(400).json({
                success: false,
                message: "Please provide a name or roll number to search."
            });
        }

        const searchConditions = [];

        if (name) {
            searchConditions.push({
                studentName: { $regex: name, $options: "i" }
            });
        }

        if (rollNumber) {
            searchConditions.push({
                rollNumber: { $regex: rollNumber, $options: "i" }
            });
        }

        const students = await Student.find({
            $or: searchConditions
        });

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Export All Controller Functions
module.exports = {
    addStudent,
    addManyStudents,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudent
};
