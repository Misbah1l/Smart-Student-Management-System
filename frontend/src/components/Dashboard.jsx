import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  ArrowUpRight
} from "lucide-react";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/students"
      );

      setStudents(response.data.data);
    } catch (error) {
      console.error("Unable to fetch students:", error);
    } finally {
      setLoading(false);
    }
  };

  const departments = [
    ...new Set(students.map((student) => student.department))
  ];

  const averageSemester = students.length
    ? (
        students.reduce(
          (total, student) => total + student.semester,
          0
        ) / students.length
      ).toFixed(1)
    : 0;

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      description: "Registered students"
    },
    {
      title: "Departments",
      value: departments.length,
      icon: GraduationCap,
      description: "Available departments"
    },
    {
      title: "Average Semester",
      value: averageSemester,
      icon: BookOpen,
      description: "Student academic level"
    },
    {
      title: "Sections",
      value: new Set(students.map((s) => s.section)).size,
      icon: Layers,
      description: "Active sections"
    }
  ];

  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="welcome-text">
            Welcome to your Student Management System.
            Manage student records with ease.
          </p>
        </div>

        <div className="dashboard-date">
          <span>ACADEMIC PORTAL</span>
          <strong>Student Records</strong>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={23} />
                </div>
                <ArrowUpRight size={19} />
              </div>

              <h2>{loading ? "..." : stat.value}</h2>
              <h3>{stat.title}</h3>
              <p>{stat.description}</p>
            </div>
          );
        })}
      </div>

      <div className="recent-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DATABASE OVERVIEW</p>
            <h2>Recent Students</h2>
          </div>

          <span className="record-count">
            {students.length} Records
          </span>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5">Loading student records...</td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan="5">No students found.</td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.studentName}</td>
                    <td>{student.rollNumber}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>
                      <span className="section-badge">
                        {student.section}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
