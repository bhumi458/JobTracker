import React, { useState } from "react";
import { FiCheck } from "react-icons/fi";

const roleOptions = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Software Engineer", "Data Analyst"];
const locationOptions = ["Jaipur", "Delhi", "Bangalore", "Hyderabad", "Pune", "Mumbai", "Remote"];
const workModeOptions = ["Remote", "Hybrid", "On-site"];
const jobTypeOptions = ["Internship", "Full-time", "Part-time"];

const SettingPreferences = () => {
  const saved = JSON.parse(localStorage.getItem("settings_preferences")) || {
    roles: [],
    locations: [],
    workModes: [],
    jobTypes: [],
    minCtc: "",
    maxCtc: "",
  };

  const [roles, setRoles] = useState(saved.roles);
  const [locations, setLocations] = useState(saved.locations);
  const [workModes, setWorkModes] = useState(saved.workModes);
  const [jobTypes, setJobTypes] = useState(saved.jobTypes);
  const [minCtc, setMinCtc] = useState(saved.minCtc);
  const [maxCtc, setMaxCtc] = useState(saved.maxCtc);
  const [message, setMessage] = useState(null);

  const toggleItem = (list, setList, item) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleSave = () => {
    if (minCtc !== "" && maxCtc !== "" && Number(minCtc) > Number(maxCtc)) {
      setMessage({ type: "error", text: "Minimum salary cannot be higher than maximum salary." });
      return;
    }

    const data = { roles, locations, workModes, jobTypes, minCtc, maxCtc };
    localStorage.setItem("settings_preferences", JSON.stringify(data));
    setMessage({ type: "success", text: "Saved on this device." });
  };

  return (
    <div className="settings-card">
      <h2 className="settings-card-title">Job Preferences</h2>
      <p className="settings-card-desc">
        Fine-tune the opportunities and recommendations you see.
      </p>

      <p className="settings-group-title">Preferred Job Roles</p>
      <div className="settings-chips">
        {roleOptions.map((item) => (
          <button
            key={item}
            className={roles.includes(item) ? "settings-chip settings-chip-on" : "settings-chip"}
            onClick={() => toggleItem(roles, setRoles, item)}
          >
            {roles.includes(item) && <FiCheck />} {item}
          </button>
        ))}
      </div>

      <p className="settings-group-title">Preferred Locations</p>
      <div className="settings-chips">
        {locationOptions.map((item) => (
          <button
            key={item}
            className={locations.includes(item) ? "settings-chip settings-chip-on" : "settings-chip"}
            onClick={() => toggleItem(locations, setLocations, item)}
          >
            {locations.includes(item) && <FiCheck />} {item}
          </button>
        ))}
      </div>

      <p className="settings-group-title">Work Mode</p>
      <div className="settings-chips">
        {workModeOptions.map((item) => (
          <button
            key={item}
            className={workModes.includes(item) ? "settings-chip settings-chip-on" : "settings-chip"}
            onClick={() => toggleItem(workModes, setWorkModes, item)}
          >
            {workModes.includes(item) && <FiCheck />} {item}
          </button>
        ))}
      </div>

      <p className="settings-group-title">Preferred Employment Type</p>
      <div className="settings-chips">
        {jobTypeOptions.map((item) => (
          <button
            key={item}
            className={jobTypes.includes(item) ? "settings-chip settings-chip-on" : "settings-chip"}
            onClick={() => toggleItem(jobTypes, setJobTypes, item)}
          >
            {jobTypes.includes(item) && <FiCheck />} {item}
          </button>
        ))}
      </div>

      <p className="settings-group-title">
        Expected Salary <span className="settings-small">(CTC in LPA)</span>
      </p>
      <div className="settings-grid">
        <input
          className="settings-input"
          type="number"
          min="0"
          placeholder="Minimum, e.g. 8"
          value={minCtc}
          onChange={(e) => setMinCtc(e.target.value)}
        />
        <input
          className="settings-input"
          type="number"
          min="0"
          placeholder="Maximum, e.g. 18"
          value={maxCtc}
          onChange={(e) => setMaxCtc(e.target.value)}
        />
      </div>

      {message && (
        <p className={"settings-message settings-message-" + message.type}>{message.text}</p>
      )}

      <div className="settings-actions">
        <button className="settings-btn settings-btn-primary" onClick={handleSave}>
          Save Preferences
        </button>
      </div>
    </div>
  );
};

export default SettingPreferences;