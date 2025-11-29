import { useState, useEffect } from "react";
import "./Registrations.css";

function Registrations() {
  const [conferences, setConferences] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const savedConferences = JSON.parse(localStorage.getItem('conferences') || '[]');
    const savedRegistrations = JSON.parse(localStorage.getItem('userRegistrations') || '[]');
    setConferences(savedConferences);
    setRegistrations(savedRegistrations);
  }, []);

  const handleRegister = (conference) => {
    const newRegistration = {
      id: Date.now(),
      conferenceId: conference.id,
      conferenceName: conference.name,
      registeredAt: new Date().toLocaleDateString(),
      userEmail: localStorage.getItem('userEmail') || 'student@example.com'
    };
    
    const updatedRegistrations = [...registrations, newRegistration];
    setRegistrations(updatedRegistrations);
    localStorage.setItem('userRegistrations', JSON.stringify(updatedRegistrations));
    alert(`Successfully registered for ${conference.name}!`);
  };

  const isRegistered = (conferenceId) => {
    return registrations.some(reg => reg.conferenceId === conferenceId);
  };

  return (
    <div className="page">
      <h1>Conference Registrations</h1>
      
      <div className="section">
        <h2>Available Conferences</h2>
        <div className="conferences-list">
          {conferences.length > 0 ? conferences.map(conference => (
            <div key={conference.id} className="conference-card">
              <h3>{conference.name}</h3>
              <p><strong>Description:</strong> {conference.description}</p>
              <p><strong>Timings:</strong> {conference.timings}</p>
              <p><strong>Link:</strong> <a href={conference.link} target="_blank" rel="noreferrer">{conference.link}</a></p>
              <button 
                onClick={() => handleRegister(conference)}
                disabled={isRegistered(conference.id)}
                className={isRegistered(conference.id) ? 'registered-btn' : 'register-btn'}
              >
                {isRegistered(conference.id) ? 'Registered' : 'Register'}
              </button>
            </div>
          )) : (
            <p>No conferences available yet.</p>
          )}
        </div>
      </div>

      <div className="section">
        <h2>My Registrations</h2>
        <div className="registrations-list">
          {registrations.length > 0 ? registrations.map(registration => (
            <div key={registration.id} className="registration-item">
              <h4>{registration.conferenceName}</h4>
              <p>Registered on: {registration.registeredAt}</p>
            </div>
          )) : (
            <p>No registrations yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Registrations;