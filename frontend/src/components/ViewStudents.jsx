import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  RefreshCw
} from "lucide-react";

const API_URL = "http://localhost:5000/api/students";

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [saving, setSaving] = useState(false);

  // Automatically hide success messages after 8 seconds
  useEffect(() => {
    if (message && messageType === "success") {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [message, messageType]);

  // Fetch Students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setStudents(response.data.data || []);

    } catch (err) {
      setError("Unable to load student records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete Student
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setMessage("");
    setMessageType("");

    try {
      await axios.delete(`${API_URL}/${id}`);

      setStudents((previous) =>
        previous.filter((student) => student._id !== id)
      );

      setMessage("Student deleted successfully!");
      setMessageType("success");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to delete student."
      );
      setMessageType("error");
    }
  };

  // Open Edit Form
  const handleEdit = (student) => {
    setEditingStudent({
      ...student,
      semester: String(student.semester)
    });

    setMessage("");
    setMessageType("");
  };

  // Handle Edit Form Changes
  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditingStudent((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Update Student
  const handleUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (
      !editingStudent.studentName.trim() ||
      !editingStudent.rollNumber.trim() ||
      !editingStudent.email.trim() ||
      !editingStudent.department ||
      !editingStudent.semester ||
      !editingStudent.section.trim() ||
      !editingStudent.contactNumber.trim() ||
      !editingStudent.address.trim()
    ) {
      setMessage("Please fill in all required fields.");
      setMessageType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(editingStudent.email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (
      Number(editingStudent.semester) < 1 ||
      Number(editingStudent.semester) > 8
    ) {
      setMessage("Semester must be between 1 and 8.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);

      const response = await axios.put(
        `${API_URL}/${editingStudent._id}`,
        {
          studentName: editingStudent.studentName,
          rollNumber: editingStudent.rollNumber,
          email: editingStudent.email,
          department: editingStudent.department,
          semester: Number(editingStudent.semester),
          section: editingStudent.section,
          contactNumber: editingStudent.contactNumber,
          address: editingStudent.address
        }
      );

      setEditingStudent(null);

      await fetchStudents();

      setMessage(
        response.data.message || "Student updated successfully!"
      );

      setMessageType("success");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Unable to update student."
      );

      setMessageType("error");

    } finally {
      setSaving(false);
    }
  };

  // Search Students
  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase();

    return (
      student.studentName?.toLowerCase().includes(search) ||
      student.rollNumber?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="view-page">

      <div className="view-heading">
        <div>
          <h1>View Students</h1>
          <p>Manage and monitor all registered student records.</p>
        </div>

        <div className="view-heading-icon">
          <Users size={25} />
        </div>
      </div>

      {message && (
        <div className={`view-message ${messageType}`}>
          {message}
        </div>
      )}

      <div className="students-card">

        <div className="students-card-header">
          <div>
            <h2>Student Records</h2>
            <p>{students.length} students registered</p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchStudents}
            title="Refresh records"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="students-toolbar">
          <div className="students-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="table-status">
            Loading student records...
          </div>
        ) : error ? (
          <div className="table-status error-text">
            {error}
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="table-status">
            No students found.
          </div>
        ) : (

          <div className="students-table-wrapper">

            <table className="students-table">

              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student._id}>

                    <td>{student.studentName}</td>
                    <td>{student.rollNumber}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.section}</td>

                    <td>
                      <div className="student-actions">

                        <button
                          className="edit-action"
                          onClick={() => handleEdit(student)}
                          title="Edit Student"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-action"
                          onClick={() => handleDelete(student._id)}
                          title="Delete Student"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* Edit Student Modal */}

      {editingStudent && (
        <div className="edit-modal-overlay">

          <div className="edit-modal">

            <div className="edit-modal-header">
              <div>
                <h2>Edit Student</h2>
                <p>Update the student's information.</p>
              </div>

              <button
                className="close-modal"
                onClick={() => {
                  setEditingStudent(null);
                  setMessage("");
                  setMessageType("");
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>

              <div className="edit-form-grid">

                {[
                  ["studentName", "Student Name"],
                  ["rollNumber", "Roll Number"],
                  ["email", "Email Address"],
                  ["department", "Department"],
                  ["semester", "Semester"],
                  ["section", "Section"],
                  ["contactNumber", "Contact Number"],
                  ["address", "Address"]
                ].map(([name, label]) => (
                  <div className="form-group" key={name}>

                    <label>{label} *</label>

                    <input
                      type={name === "email" ? "email" : "text"}
                      name={name}
                      value={editingStudent[name] ?? ""}
                      onChange={handleEditChange}
                      required
                    />

                  </div>
                ))}

              </div>

              {message && (
                <div className={`view-message ${messageType}`}>
                  {message}
                </div>
              )}

              <div className="edit-modal-actions">

                <button
                  type="button"
                  className="reset-button"
                  onClick={() => {
                    setEditingStudent(null);
                    setMessage("");
                    setMessageType("");
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-button"
                  disabled={saving}
                >
                  <Save size={17} />

                  {saving ? "Updating..." : "Save Changes"}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default ViewStudents;