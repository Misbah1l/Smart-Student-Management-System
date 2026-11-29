import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddStudent from "./components/AddStudent";
import ViewStudents from "./components/ViewStudents";
import SearchStudent from "./components/SearchStudent";
import {
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  X
} from "lucide-react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Add Student":
        return <AddStudent />;

      case "View Students":
        return <ViewStudents />;

      case "Search Student":
        return <SearchStudent />;

      case "Admin Profile":
        return (
          <div className="view-page">
            <div className="view-heading">
              <div>
                <h1>Admin Profile</h1>
                <p>Manage your administrator account information.</p>
              </div>
              <div className="view-heading-icon">
                <User size={25} />
              </div>
            </div>

            <div className="students-card admin-profile-card">
              <div className="admin-large-avatar">MS</div>
              <h2>Misbah Saeed</h2>
              <p>System Administrator</p>

              <div className="admin-details">
                <div>
                  <span>Account Type</span>
                  <strong>Administrator</strong>
                </div>
                <div>
                  <span>Portal</span>
                  <strong>Misbah Student Management System</strong>
                </div>
                <div>
                  <span>Access Status</span>
                  <strong className="active-status">Active</strong>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">

        <header className="topbar">

          <div className="topbar-left">
            <span>Student Portal</span>
            <span className="breadcrumb">/ {activePage}</span>
          </div>

          <div className="topbar-right">

            {/* Global Search */}
            <button
              className="icon-button"
              title="Search Students"
              onClick={() => {
                setActivePage("Search Student");
                setShowNotifications(false);
                setShowProfile(false);
              }}
            >
              <Search size={20} />
            </button>

            {/* Notifications */}
            <div className="header-dropdown-container">

              <button
                className={`icon-button ${showNotifications ? "selected" : ""}`}
                title="Notifications"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
              >
                <Bell size={20} />
                <span className="notification-dot"></span>
              </button>

              {showNotifications && (
                <div className="header-dropdown notification-dropdown">

                  <div className="dropdown-heading">
                    <h3>Notifications</h3>
                    <button onClick={() => setShowNotifications(false)}>
                      <X size={17} />
                    </button>
                  </div>

                  <div className="notification-item">
                    <div className="notification-icon">
                      <User size={17} />
                    </div>
                    <div>
                      <strong>Student Management</strong>
                      <p>Your student portal is ready to use.</p>
                    </div>
                  </div>

                  <div className="notification-item">
                    <div className="notification-icon">
                      <Settings size={17} />
                    </div>
                    <div>
                      <strong>System Status</strong>
                      <p>Manage student records from your dashboard.</p>
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* Admin Profile */}
            <div className="header-dropdown-container">

              <button
                className="profile-avatar"
                title="Admin Profile"
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
              >
                MS
              </button>

              {showProfile && (
                <div className="header-dropdown profile-dropdown">

                  <div className="profile-dropdown-info">
                    <div className="admin-small-avatar">MS</div>
                    <div>
                      <strong>Misbah Saeed</strong>
                      <p>Administrator</p>
                    </div>
                  </div>

                  <button
                    className="dropdown-action"
                    onClick={() => {
                      setActivePage("Admin Profile");
                      setShowProfile(false);
                    }}
                  >
                    <User size={17} />
                    My Profile
                  </button>

                  <button
                    className="dropdown-action"
                    onClick={() => {
                      setActivePage("Dashboard");
                      setShowProfile(false);
                    }}
                  >
                    <Settings size={17} />
                    Dashboard
                  </button>

                </div>
              )}

            </div>

          </div>
        </header>

        {renderPage()}

      </main>
    </div>
  );
}

export default App;
