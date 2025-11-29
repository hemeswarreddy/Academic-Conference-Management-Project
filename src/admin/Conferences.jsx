import { useState } from "react";
import "./Conferences.css";

function Conferences() {
  const [formData, setFormData] = useState({
    name: "",
    link: "",
    description: "",
    timings: "",
  });

  const [createdData, setCreatedData] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newConference = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toLocaleDateString()
    };
    
    const conferences = JSON.parse(localStorage.getItem('conferences') || '[]');
    conferences.push(newConference);
    localStorage.setItem('conferences', JSON.stringify(conferences));
    
    setCreatedData(newConference);
    alert('Conference created successfully!');
  };

  return (
    <div className="main-content">
      <div className="conference-wrapper">
        
        {/* Left side — form */}
        <div className="form-section">
          <h2>Create Conference</h2>

          <form className="conf-form" onSubmit={handleSubmit}>
            <label>Conference Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter conference name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Conference Link</label>
            <input
              type="text"
              name="link"
              placeholder="Enter meeting link"
              value={formData.link}
              onChange={handleChange}
              required
            />

            <label>Conference Description</label>
            <textarea
              name="description"
              placeholder="Enter description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>

            <label>Conference Timings</label>
            <input
              type="text"
              name="timings"
              placeholder="e.g., 10:00 AM - 12:00 PM"
              value={formData.timings}
              onChange={handleChange}
              required
            />

            <button type="submit">Create Conference</button>
          </form>
        </div>

        {/* Right side — display data */}
        <div className="display-section">
          <h2>Created Conference</h2>

          {createdData ? (
            <div className="created-card">
              <h3>{createdData.name}</h3>

              <p>
                <strong>Link: </strong>
                <a href={createdData.link} target="_blank" rel="noreferrer">
                  {createdData.link}
                </a>
              </p>

              <p>
                <strong>Description:</strong> {createdData.description}
              </p>

              <p>
                <strong>Timings:</strong> {createdData.timings}
              </p>
            </div>
          ) : (
            <p>No conference created yet...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Conferences;