import "./Dashboard.css";

function Dashboard() {
  return (
    
    <div className="page">
      <h1>Dashboard</h1>
      <div className="dashboard-cards">
        <div className="card">Total Conferences: 12</div>
        <div className="card">Total Papers: 54</div>
        <div className="card">Total Registrations: 89</div>
      </div>
    </div>
  );
}

export default Dashboard;