import { useState } from "react";
import axios from "axios";
import { Search, Users } from "lucide-react";

const API_URL = "http://localhost:5000/api/students";

function SearchStudent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  // Search Student by Name or Roll Number
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) {
      setError("Please enter a student name or roll number.");
      setStudents([]);
      setSearched(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSearched(true);
      setStudents([]);

      const response = await axios.get(
        `${API_URL}/search`,
        {
          params: {
            name: searchTerm.trim(),
            rollNumber: searchTerm.trim()
          }
        }
      );

      setStudents(response.data.data || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to search student records."
      );

      setStudents([]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="view-page">

      {/* Page Heading */}
      <div className="view-heading">
        <div>
          <h1>Search Students</h1>
          <p>Find student records using their name or roll number.</p>
        </div>

        <div className="view-heading-icon">
          <Search size={25} />
        </div>
      </div>

      {/* Search Card */}
      <div className="students-card">

        <div className="students-card-header">
          <div>
            <h2>Find a Student</h2>
            <p>Enter student information below.</p>
          </div>
        </div>

        {/* Search Form */}
        <form
          className="students-toolbar"
          onSubmit={handleSearch}
        >

          <div className="students-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Enter student name or roll number..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setError("");
                setStudents([]);
                setSearched(false);
              }}
            />
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            <Search size={17} />
            {loading ? "Searching..." : "Search"}
          </button>

        </form>

        {/* Error Message */}
        {error && (
          <div className="view-message error">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="table-status">
            Searching student records...
          </div>
        )}

        {/* No Results */}
        {!loading && searched && students.length === 0 && !error && (
          <div className="table-status">
            No students found.
          </div>
        )}

        {/* Search Results */}
        {!loading && students.length > 0 && (
          <>
            <div className="students-card-header">
              <div>
                <h2>Search Results</h2>
                <p>
                  {students.length} matching student(s) found.
                </p>
              </div>
            </div>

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
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student._id}>
                      <td>{student.studentName}</td>
                      <td>{student.rollNumber}</td>
                      <td>{student.email}</td>
                      <td>{student.department}</td>
                      <td>{student.semester}</td>
                      <td>{student.section}</td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          </>
        )}

        {/* Initial State */}
        {!searched && !loading && !error && (
          <div className="table-status">
            <Users size={24} />
            <p>Search results will appear here.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default SearchStudent;