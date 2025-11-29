import { useState, useEffect } from "react";
import "./Papers.css";

function Papers() {
  const [submissions, setSubmissions] = useState([]);
  const [marks, setMarks] = useState({});

  useEffect(() => {
    const savedSubmissions = JSON.parse(localStorage.getItem('paperSubmissions') || '[]');
    setSubmissions(savedSubmissions);
  }, []);

  const handleMarksChange = (submissionId, value) => {
    const numValue = Math.min(Math.max(0, parseInt(value) || 0), 100);
    setMarks({ ...marks, [submissionId]: numValue });
  };

  const updateMarks = (submissionId) => {
    const marksValue = Math.min(Math.max(0, marks[submissionId] || 0), 100);
    const updatedSubmissions = submissions.map(submission => {
      if (submission.id === submissionId) {
        return { ...submission, marks: marksValue };
      }
      return submission;
    });
    
    setSubmissions(updatedSubmissions);
    localStorage.setItem('paperSubmissions', JSON.stringify(updatedSubmissions));
    alert('Marks updated successfully!');
  };

  return (
    <div className="page">
      <h1>Paper Submissions</h1>

      <div className="list-container">
        {submissions.length > 0 ? submissions.map(submission => (
          <div key={submission.id} className="list-item">
            <h3>{submission.title}</h3>
            <p><strong>Abstract:</strong> {submission.abstract}</p>
            <p><strong>File:</strong> {submission.fileName}</p>
            <p><strong>Submitted by:</strong> {submission.studentEmail}</p>
            <p><strong>Date:</strong> {submission.submittedAt}</p>
            <div className="marks-section">
              <label><strong>Marks:</strong></label>
              <input
                type="number"
                min="0"
                max="100"
                placeholder={submission.marks || "Enter marks"}
                onChange={(e) => handleMarksChange(submission.id, e.target.value)}
                className="marks-input"
              />
              <button 
                onClick={() => updateMarks(submission.id)}
                className="update-marks-btn"
              >
                Update Marks
              </button>
              {submission.marks && <span className="current-marks">Current: {submission.marks}/100</span>}
            </div>
          </div>
        )) : (
          <div className="list-item">No paper submissions yet.</div>
        )}
      </div>
    </div>
  );
}

export default Papers;