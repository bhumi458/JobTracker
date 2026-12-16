import React, { useState } from "react";
import { FiEdit2 } from "react-icons/fi";

const SettingAccount = () => {
  const saved = JSON.parse(localStorage.getItem("settings_account")) || {
    displayName: "",
    email: "",
    college: "",
    course: "",
    gradYear: "2026",
    city: "",
    bio: "",
  };

  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(saved.displayName);
  const [email, setEmail] = useState(saved.email);
  const [college, setCollege] = useState(saved.college);
  const [course, setCourse] = useState(saved.course);
  const [gradYear, setGradYear] = useState(saved.gradYear);
  const [city, setCity] = useState(saved.city);
  const [bio, setBio] = useState(saved.bio);
  const [message, setMessage] = useState(null);

  const handleSave = () => {
    if (displayName.trim().length < 2) {
      setMessage({ type: "error", text: "Name must be at least 2 letters." });
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setMessage({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    const data = { displayName, email, college, course, gradYear, city, bio };
    localStorage.setItem("settings_account", JSON.stringify(data));
    setMessage({ type: "success", text: "Saved on this device." });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDisplayName(saved.displayName);
    setEmail(saved.email);
    setCollege(saved.college);
    setCourse(saved.course);
    setGradYear(saved.gradYear);
    setCity(saved.city);
    setBio(saved.bio);
    setMessage(null);
    setIsEditing(false);
  };

  return (
    <div className="settings-card">
      <h2 className="settings-card-title">Profile Details</h2>
      <p className="settings-card-desc">
        Keep your personal and academic information up to date.
      </p>

      <div className="settings-grid">
        <div className="settings-field">
          <label className="settings-label">Display Name</label>
          <input
            className="settings-input"
            value={displayName}
            disabled={!isEditing}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>

        <div className="settings-field">
          <label className="settings-label">Email Address</label>
          <input
            className="settings-input"
            type="email"
            value={email}
            disabled={!isEditing}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="settings-field">
          <label className="settings-label">College Name</label>
          <input
            className="settings-input"
            placeholder="e.g. Manipal University Jaipur"
            value={college}
            disabled={!isEditing}
            onChange={(e) => setCollege(e.target.value)}
          />
        </div>

        <div className="settings-field">
          <label className="settings-label">Course / Degree</label>
          <input
            className="settings-input"
            placeholder="e.g. B.Tech Computer Science"
            value={course}
            disabled={!isEditing}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>

        <div className="settings-field">
          <label className="settings-label">Graduation Year</label>
          <select
            className="settings-input"
            value={gradYear}
            disabled={!isEditing}
            onChange={(e) => setGradYear(e.target.value)}
          >
            <option>2024</option>
            <option>2025</option>
            <option>2026</option>
            <option>2027</option>
            <option>2028</option>
            <option>2029</option>
            <option>2030</option>
          </select>
        </div>

        <div className="settings-field">
          <label className="settings-label">City</label>
          <input
            className="settings-input"
            placeholder="e.g. Jaipur"
            value={city}
            disabled={!isEditing}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
      </div>

      <div className="settings-field settings-field-full">
        <label className="settings-label">Short Bio</label>
        <textarea
          className="settings-input settings-textarea"
          placeholder="Tell recruiters what drives you..."
          maxLength={300}
          value={bio}
          disabled={!isEditing}
          onChange={(e) => setBio(e.target.value)}
        />
        <span className="settings-char-count">{bio.length}/300</span>
      </div>

      {message && (
        <p className={"settings-message settings-message-" + message.type}>{message.text}</p>
      )}

      <div className="settings-actions">
        {isEditing ? (
          <>
            <button className="settings-btn settings-btn-outline" onClick={handleCancel}>
              Cancel
            </button>
            <button className="settings-btn settings-btn-primary" onClick={handleSave}>
              Save Changes
            </button>
          </>
        ) : (
          <button className="settings-btn settings-btn-outline" onClick={() => setIsEditing(true)}>
            <FiEdit2 /> Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default SettingAccount;