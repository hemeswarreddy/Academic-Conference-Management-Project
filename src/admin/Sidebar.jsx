import { Link } from "react-router-dom";
import { useState } from "react";
import "./Sidebar.css";

function Sidebar({ onToggle, darkMode }) {
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    if (onToggle) onToggle(newCollapsed);
  };

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""} ${darkMode ? "dark" : ""}`}>
      <button
        className="toggle-btn"
        onClick={handleToggle}
      >
        {collapsed ? "☰" : "✖"}
      </button>

      <h2 className="logo">Admin Portal</h2>

      <nav className="sidebar-nav">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/conference">Conferences</Link>
        <Link to="/papers">Papers</Link>
        <Link to="/registrations">Registrations</Link>
      </nav>
    </div>
  );
}

export default Sidebar;