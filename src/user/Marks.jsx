import { useState, useEffect } from "react";
import "./Marks.css";

function Marks() {
  const [userSubmissions, setUserSubmissions] = useState([]);
  const userEmail = localStorage.getItem('userEmail');

  useEffect(() => {
    const allSubmissions = JSON.parse(localStorage.getItem('paperSubmissions') || '[]');
    const mySubmissions = allSubmissions.filter(submission => 
      submission.studentEmail === userEmail
    );
    setUserSubmissions(mySubmissions);
  }, [userEmail]);

  return (
    <div className="page">
      <h1>Grades</h1>
      
      <div className="marks-container">
        {userSubmissions.length > 0 ? userSubmissions.map(submission => (
          <div key={submission.id} className="marks-card">
            <h3>{submission.title}</h3>
            <p><strong>Submitted on:</strong> {submission.submittedAt}</p>
            <div className="marks-display">
              {submission.marks !== undefined ? (
                <div className="marks-awarded">
                  <span className="marks-label">Marks Awarded:</span>
                  <span className="marks-value">{submission.marks}/100</span>
                  <div className="marks-bar">
                    <div 
                      className="marks-fill" 
                      style={{ width: `${submission.marks}%` }}
                    ></div>
                  </div>
                </div>
              ) : (
                <div className="marks-pending">
                  <span className="pending-label">Marks Pending</span>
                </div>
              )}
            </div>
          </div>
        )) : (
          <div className="no-submissions">
            <p>No paper submissions found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Marks;