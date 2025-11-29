import { useState } from "react";
import "./Submissions.css";

function Submissions() {
  const [formData, setFormData] = useState({
    title: "",
    abstract: "",
    file: null
  });

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setFormData({ ...formData, file: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submissions = JSON.parse(localStorage.getItem('paperSubmissions') || '[]');
    const newSubmission = {
      id: Date.now(),
      title: formData.title,
      abstract: formData.abstract,
      fileName: formData.file?.name || 'No file',
      submittedAt: new Date().toLocaleDateString(),
      studentEmail: localStorage.getItem('userEmail') || 'student@example.com'
    };
    submissions.push(newSubmission);
    localStorage.setItem('paperSubmissions', JSON.stringify(submissions));
    alert('Paper submitted successfully!');
    setFormData({ title: "", abstract: "", file: null });
  };

  return (
    <div className="page">
      <h1>Paper Submissions</h1>
      <div className="submission-form">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Paper Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter paper title"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Abstract</label>
            <textarea
              name="abstract"
              value={formData.abstract}
              onChange={handleChange}
              placeholder="Enter paper abstract"
              rows="6"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Upload File</label>
            <input
              type="file"
              onChange={handleChange}
              accept=".pdf,.doc,.docx"
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">Submit Paper</button>
        </form>
      </div>
    </div>
  );
}

export default Submissions;