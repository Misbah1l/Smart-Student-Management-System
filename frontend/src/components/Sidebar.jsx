import {
  LayoutDashboard,
  Users,
  UserPlus,
  Search,
  GraduationCap,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Add Student", icon: UserPlus },
    { name: "View Students", icon: Users },
    { name: "Search Student", icon: Search }
  ];

  const handleAdminClick = () => {
    if (activePage === "Admin Profile") {
      setActivePage("Dashboard");
    } else {
      setActivePage("Admin Profile");
    }
  };

  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={27} />
        </div>

        <div>
          <h2>Misbah<span>SMS</span></h2>
          <p>STUDENT MANAGEMENT</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="menu-heading">MAIN MENU</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Admin Panel */}
      <div className="sidebar-footer">
        <button
          className={`admin-panel-button ${
            activePage === "Admin Profile" ? "active" : ""
          }`}
          onClick={handleAdminClick}
        >
          <div className="footer-avatar">MS</div>

          <div className="footer-admin-info">
            <h4>Admin Panel</h4>
            <p>
              <ShieldCheck size={12} />
              System Administrator
            </p>
          </div>

          <ChevronRight size={17} className="admin-chevron" />
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;