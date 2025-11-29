import { useState, useEffect } from "react";
import "./Conferences.css";

function Conferences() {
  const [conferences, setConferences] = useState([]);

  useEffect(() => {
    const savedConferences = JSON.parse(localStorage.getItem('conferences') || '[]');
    setConferences(savedConferences);
  }, []);

  return (
    <div className="page">
      <h1>All Conferences</h1>
      
      <div className="conferences-grid">
        {conferences.length > 0 ? conferences.map(conference => (
          <div key={conference.id} className="conference-card">
            <h3>{conference.name}</h3>
            <p><strong>Description:</strong> {conference.description}</p>
            <p><strong>Timings:</strong> {conference.timings}</p>
            <div className="conference-link">
              <strong>Link:</strong> 
              <a href={conference.link} target="_blank" rel="noreferrer">
                Join Conference
              </a>
            </div>
          </div>
        )) : (
          <p>No conferences available yet.</p>
        )}
      </div>
    </div>
  );
}

export default Conferences;