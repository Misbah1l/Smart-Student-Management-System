import { useState, useEffect } from "react";
import axios from "axios";
import { UserPlus, CheckCircle, AlertCircle } from "lucide-react";

function AddStudent() {

  const initialForm = {
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    semester: "",
    section: "",
    contactNumber: "",
    address: ""
  };

  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  // Automatically hide success message after 8 seconds
  useEffect(() => {
    if (message && messageType === "success") {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [message, messageType]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validate student information
  const validateStudent = () => {

    const {
      studentName,
      rollNumber,
      email,
      department,
      semester,
      section,
      contactNumber,
      address
    } = formData;

    if (
      !studentName.trim() ||
      !rollNumber.trim() ||
      !email.trim() ||
      !department ||
      !semester ||
      !section.trim() ||
      !contactNumber.trim() ||
      !address.trim()
    ) {
      return "Please fill in all required fields.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return "Please enter a valid email address.";
    }

    if (Number(semester) < 1 || Number(semester) > 8) {
      return "Semester must be between 1 and 8.";
    }

    return null;
  };

  // Add student to MongoDB
  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setMessageType("");

    const validationError = validateStudent();

    if (validationError) {
      setMessage(validationError);
      setMessageType("error");
      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/students",
        {
          ...formData,
          semester: Number(formData.semester)
        }
      );

      setMessage(
        response.data.message || "Student added successfully!"
      );

      setMessageType("success");

      setFormData({ ...initialForm });

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Unable to add student. Please try again."
      );

      setMessageType("error");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="form-page">

      <div className="page-heading">
        <div>
          <h1>Add New Student</h1>
          <p>Enter student information to register a new student.</p>
        </div>

        <div className="heading-icon">
          <UserPlus size={25} />
        </div>
      </div>

      <div className="form-card">

        <div className="form-card-header">
          <div>
            <h2>Student Information</h2>
            <p>All fields are required.</p>
          </div>

          <span className="required-label">* Required</span>
        </div>

        {/* Success and Error Messages */}

        {message && (
          <div className={`form-message ${messageType}`}>

            {messageType === "success"
              ? <CheckCircle size={19} />
              : <AlertCircle size={19} />
            }

            <span>{message}</span>

          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Student Name *</label>

              <input
                type="text"
                name="studentName"
                placeholder="Enter full name"
                value={formData.studentName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Roll Number *</label>

              <input
                type="text"
                name="rollNumber"
                placeholder="e.g. BSCS-2024-011"
                value={formData.rollNumber}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>

              <input
                type="email"
                name="email"
                placeholder="student@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Department *</label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Data Science">Data Science</option>
              </select>
            </div>

            <div className="form-group">
              <label>Semester *</label>

              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
              >
                <option value="">Select Semester</option>

                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                  <option key={number} value={number}>
                    Semester {number}
                  </option>
                ))}

              </select>
            </div>

            <div className="form-group">
              <label>Section *</label>

              <input
                type="text"
                name="section"
                placeholder="e.g. A"
                value={formData.section}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Contact Number *</label>

              <input
                type="tel"
                name="contactNumber"
                placeholder="03XXXXXXXXX"
                value={formData.contactNumber}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label>Address *</label>

              <textarea
                name="address"
                placeholder="Enter complete address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-actions">

            <button
              type="button"
              className="reset-button"
              onClick={() => {
                setFormData({ ...initialForm });
                setMessage("");
                setMessageType("");
              }}
            >
              Clear Form
            </button>

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              <UserPlus size={18} />

              {loading ? "Adding Student..." : "Add Student"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddStudent;