import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import AdminSidebar from "./admin/Sidebar";
import AdminDashboard from "./admin/Dashboard";
import AdminConferences from "./admin/Conferences";
import AdminPapers from "./admin/Papers";
import AdminRegistrations from "./admin/Registrations";
import UserSidebar from "./user/Sidebar";
import UserDashboard from "./user/Dashboard";
import UserConferences from "./user/Conferences";
import UserSubmissions from "./user/Submissions";
import UserRegistrations from "./user/Registrations";
import UserMarks from "./user/Marks";
import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminStatus);
    
    if (adminStatus) {
      setUser({ email: 'admin' });
      setLoading(false);
      return;
    }
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  const handleLogout = () => {
    if (isAdmin) {
      localStorage.removeItem('isAdmin');
      window.location.reload();
    } else {
      signOut(auth);
    }
  };

  if (loading) return <div>Loading...</div>;
  
  if (!user) return <Login />;

  const SidebarComponent = isAdmin ? AdminSidebar : UserSidebar;
  const DashboardComponent = isAdmin ? AdminDashboard : UserDashboard;
  const ConferencesComponent = isAdmin ? AdminConferences : UserConferences;
  const RegistrationsComponent = isAdmin ? AdminRegistrations : UserRegistrations;

  return (
    <div className="app-container">
      <SidebarComponent onToggle={setSidebarCollapsed} darkMode={darkMode} />
      <div className={`content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="top-bar">
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <div className="user-info">
            <span className="user-email">{isAdmin ? 'admin' : user?.email}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
        <Routes>
          <Route path="/" element={<DashboardComponent />} />
          <Route path="/dashboard" element={<DashboardComponent />} />
          <Route path="/conferences" element={<ConferencesComponent />} />
          <Route path="/conference" element={<ConferencesComponent />} />
          {isAdmin ? (
            <Route path="/papers" element={<AdminPapers />} />
          ) : (
            <>
              <Route path="/submissions" element={<UserSubmissions />} />
              <Route path="/marks" element={<UserMarks />} />
            </>
          )}
          <Route path="/registrations" element={<RegistrationsComponent />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;