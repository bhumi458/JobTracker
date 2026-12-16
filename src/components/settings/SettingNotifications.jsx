import React, { useState } from "react";
import { FiMail, FiClock, FiBarChart2, FiSmartphone, FiCalendar, FiBriefcase } from "react-icons/fi";

const SettingNotifications = () => {
  const saved = JSON.parse(localStorage.getItem("settings_notifications")) || {
    email: true,
    deadline: true,
    weekly: false,
    push: false,
    interview: true,
    status: true,
  };

  const [email, setEmail] = useState(saved.email);
  const [deadline, setDeadline] = useState(saved.deadline);
  const [weekly, setWeekly] = useState(saved.weekly);
  const [push, setPush] = useState(saved.push);
  const [interview, setInterview] = useState(saved.interview);
  const [status, setStatus] = useState(saved.status);
  const [message, setMessage] = useState(null);
 
  const handlePush = async () => {
    if (!push) {
      if (!("Notification" in window)) {
        setMessage({ type: "error", text: "This browser does not support notifications." });
        return;
      }
      const result = await Notification.requestPermission();
      if (result !== "granted") {
        setMessage({ type: "error", text: "Notifications are blocked. Allow them in your browser settings." });
        return;
      }
    }
    setPush(!push);
  };

  const handleSave = () => {
    const data = { email, deadline, weekly, push, interview, status };
    localStorage.setItem("settings_notifications", JSON.stringify(data));
    setMessage({ type: "success", text: "Saved on this device." });
  };

  return (
    <div className="settings-card">
      <h2 className="settings-card-title">Notification Preferences</h2>
      <p className="settings-card-desc">
        Choose what JobPipeline should keep you updated about.
      </p>
 
      <div className="settings-row">
        <span className="settings-row-icon"><FiMail /></span>
        <div className="settings-row-text">
          <p className="settings-row-title">Email Notifications</p>
          <p className="settings-row-desc">Receive important account and application updates.</p>
        </div>
        <button
          className={email ? "settings-toggle settings-toggle-on" : "settings-toggle"}
          onClick={() => setEmail(!email)}
        >
          <span />
        </button>
      </div>
 
      <div className="settings-row">
        <span className="settings-row-icon"><FiClock /></span>
        <div className="settings-row-text">
          <p className="settings-row-title">Deadline Reminders</p>
          <p className="settings-row-desc">24 hours before an OA or interview deadline.</p>
        </div>
        <button
          className={deadline ? "settings-toggle settings-toggle-on" : "settings-toggle"}
          onClick={() => setDeadline(!deadline)}
        >
          <span />
        </button>
      </div>
 
      <div className="settings-row">
        <span className="settings-row-icon"><FiBarChart2 /></span>
        <div className="settings-row-text">
          <p className="settings-row-title">Weekly Summary</p>
          <p className="settings-row-desc">A progress summary every Sunday morning.</p>
        </div>
        <button
          className={weekly ? "settings-toggle settings-toggle-on" : "settings-toggle"}
          onClick={() => setWeekly(!weekly)}
        >
          <span />
        </button>
      </div>
 
      <div className="settings-row">
        <span className="settings-row-icon"><FiSmartphone /></span>
        <div className="settings-row-text">
          <p className="settings-row-title">Push Notifications</p>
          <p className="settings-row-desc">Real-time browser alerts for time-sensitive updates.</p>
        </div>
        <button
          className={push ? "settings-toggle settings-toggle-on" : "settings-toggle"}
          onClick={handlePush}
        >
          <span />
        </button>
      </div>
 
      <div className="settings-row">
        <span className="settings-row-icon"><FiCalendar /></span>
        <div className="settings-row-text">
          <p className="settings-row-title">Interview Reminders</p>
          <p className="settings-row-desc">Helpful reminders before every scheduled interview.</p>
        </div>
        <button
          className={interview ? "settings-toggle settings-toggle-on" : "settings-toggle"}
          onClick={() => setInterview(!interview)}
        >
          <span />
        </button>
      </div>
 
      <div className="settings-row">
        <span className="settings-row-icon"><FiBriefcase /></span>
        <div className="settings-row-text">
          <p className="settings-row-title">Application Status Updates</p>
          <p className="settings-row-desc">Know when an application moves to a new stage.</p>
        </div>
        <button
          className={status ? "settings-toggle settings-toggle-on" : "settings-toggle"}
          onClick={() => setStatus(!status)}
        >
          <span />
        </button>
      </div>

      {message && (
        <p className={"settings-message settings-message-" + message.type}>{message.text}</p>
      )}

      <div className="settings-actions">
        <button className="settings-btn settings-btn-primary" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default SettingNotifications;