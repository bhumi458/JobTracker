import React, { useState } from "react";
import { FiDownload, FiTrash2 } from "react-icons/fi";

const SettingPrivacy = () => {
  const saved = JSON.parse(localStorage.getItem("settings_privacy")) || {
    visible: false,
    recruiters: false,
    recommendations: true,
  };

  const [visible, setVisible] = useState(saved.visible);
  const [recruiters, setRecruiters] = useState(saved.recruiters);
  const [recommendations, setRecommendations] = useState(saved.recommendations);
  const [message, setMessage] = useState(null);

  const handleSave = () => {
    const data = { visible, recruiters, recommendations };
    localStorage.setItem("settings_privacy", JSON.stringify(data));
    setMessage({ type: "success", text: "Saved on this device." });
  };
 
  const handleDownload = () => {
    const keys = ["settings_account", "settings_notifications", "settings_preferences", "settings_privacy"];
    const data = {};
    keys.forEach((key) => {
      data[key] = JSON.parse(localStorage.getItem(key));
    });

    const file = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "jobpipeline-my-data.json";
    link.click();

    setMessage({ type: "success", text: "Your settings file was downloaded." });
  };

  const handleDelete = () => {
    if (!window.confirm("Delete your account permanently? This cannot be undone.")) return;
 
    setMessage({ type: "error", text: "Server not connected, so your account was NOT deleted." });
  };

  return (
    <>
      <div className="settings-card">
        <h2 className="settings-card-title">Privacy Settings</h2>
        <p className="settings-card-desc">Control how your profile and activity are used.</p>

        <div className="settings-row">
          <div className="settings-row-text">
            <p className="settings-row-title">Profile Visibility</p>
            <p className="settings-row-desc">Allow other JobPipeline members to view your profile.</p>
          </div>
          <button
            className={visible ? "settings-toggle settings-toggle-on" : "settings-toggle"}
            onClick={() => setVisible(!visible)}
          >
            <span />
          </button>
        </div>

        <div className="settings-row">
          <div className="settings-row-text">
            <p className="settings-row-title">Show Profile to Recruiters</p>
            <p className="settings-row-desc">Make your profile discoverable to verified recruiters.</p>
          </div>
          <button
            className={recruiters ? "settings-toggle settings-toggle-on" : "settings-toggle"}
            onClick={() => setRecruiters(!recruiters)}
          >
            <span />
          </button>
        </div>

        <div className="settings-row">
          <div className="settings-row-text">
            <p className="settings-row-title">Personalized Recommendations</p>
            <p className="settings-row-desc">Use your activity to improve job recommendations.</p>
          </div>
          <button
            className={recommendations ? "settings-toggle settings-toggle-on" : "settings-toggle"}
            onClick={() => setRecommendations(!recommendations)}
          >
            <span />
          </button>
        </div>

        {message && (
          <p className={"settings-message settings-message-" + message.type}>{message.text}</p>
        )}

        <div className="settings-actions settings-actions-between">
          <button className="settings-btn settings-btn-outline" onClick={handleDownload}>
            <FiDownload /> Download My Data
          </button>
          <button className="settings-btn settings-btn-primary" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>

      <div className="settings-card settings-danger-card">
        <h2 className="settings-card-title settings-danger-title">Danger Zone</h2>
        <p className="settings-card-desc settings-danger-text">
          Permanently delete your account and all of its data. This cannot be undone.
        </p>
        <div className="settings-actions settings-actions-left">
          <button className="settings-btn settings-btn-danger" onClick={handleDelete}>
            <FiTrash2 /> Delete Account
          </button>
        </div>
      </div>
    </>
  );
};

export default SettingPrivacy;