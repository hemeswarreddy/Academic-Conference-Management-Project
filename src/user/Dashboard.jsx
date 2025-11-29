import "./Dashboard.css";

function Dashboard() {
  const userStats = {
    totalConferences: 5,
    papersSubmitted: 3,
    registrations: 2
  };

  return (
    <div className="page">
      <h1>Student Dashboard</h1>
      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Conferences</h3>
          <p>{userStats.totalConferences}</p>
        </div>
        <div className="card">
          <h3>Papers Submitted</h3>
          <p>{userStats.papersSubmitted}</p>
        </div>
        <div className="card">
          <h3>My Registrations</h3>
          <p>{userStats.registrations}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;