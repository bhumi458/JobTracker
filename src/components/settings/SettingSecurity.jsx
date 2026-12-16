import React, { useState } from "react";
import { FiEye, FiEyeOff, FiCheck, FiKey, FiMonitor, FiLogOut } from "react-icons/fi";

const SettingSecurity = () => {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
 
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState(null);
 
  const hasLength = newPw.length >= 8;
  const hasUpper = /[A-Z]/.test(newPw);
  const hasNumber = /[0-9]/.test(newPw);
  const hasSpecial = /[^A-Za-z0-9]/.test(newPw);

  const handleUpdate = () => {
    if (currentPw === "") {
      setMessage({ type: "error", text: "Enter your current password." });
      return;
    }
    if (!hasLength || !hasUpper || !hasNumber || !hasSpecial) {
      setMessage({ type: "error", text: "Your new password does not meet all the rules." });
      return;
    }
    if (newPw !== confirmPw) {
      setMessage({ type: "error", text: "New password and confirm password do not match." });
      return;
    }
 
    setMessage({ type: "error", text: "Server not connected, so your password was NOT changed." });
  };

  const handleLogoutAll = () => {
    if (!window.confirm("Log out from all devices?")) return;
 
    setMessage({ type: "error", text: "Server not connected, so other devices were NOT logged out." });
  };

  return (
    <>
      <div className="settings-card">
        <h2 className="settings-card-title">Change Password</h2>
        <p className="settings-card-desc">Use a strong password you do not use elsewhere.</p>

        <div className="settings-field settings-field-full">
          <label className="settings-label">Current Password</label>
          <div className="settings-pw-wrap">
            <input
              className="settings-input"
              type={showCurrent ? "text" : "password"}
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
            />
            <button className="settings-eye" onClick={() => setShowCurrent(!showCurrent)}>
              {showCurrent ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <div className="settings-field settings-field-full">
          <label className="settings-label">New Password</label>
          <div className="settings-pw-wrap">
            <input
              className="settings-input"
              type={showNew ? "text" : "password"}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
            />
            <button className="settings-eye" onClick={() => setShowNew(!showNew)}>
              {showNew ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>
 
        <div className="settings-rules">
          <p className={hasLength ? "settings-rule settings-rule-ok" : "settings-rule"}>
            <span className="settings-rule-dot">{hasLength && <FiCheck />}</span>
            At least 8 characters
          </p>
          <p className={hasUpper ? "settings-rule settings-rule-ok" : "settings-rule"}>
            <span className="settings-rule-dot">{hasUpper && <FiCheck />}</span>
            One uppercase letter
          </p>
          <p className={hasNumber ? "settings-rule settings-rule-ok" : "settings-rule"}>
            <span className="settings-rule-dot">{hasNumber && <FiCheck />}</span>
            One number
          </p>
          <p className={hasSpecial ? "settings-rule settings-rule-ok" : "settings-rule"}>
            <span className="settings-rule-dot">{hasSpecial && <FiCheck />}</span>
            One special character
          </p>
        </div>

        <div className="settings-field settings-field-full">
          <label className="settings-label">Confirm New Password</label>
          <div className="settings-pw-wrap">
            <input
              className="settings-input"
              type={showConfirm ? "text" : "password"}
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
            />
            <button className="settings-eye" onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        {message && (
          <p className={"settings-message settings-message-" + message.type}>{message.text}</p>
        )}

        <div className="settings-actions settings-actions-left">
          <button className="settings-btn settings-btn-primary" onClick={handleUpdate}>
            <FiKey /> Update Password
          </button>
        </div>
      </div>

      <div className="settings-card">
        <h2 className="settings-card-title">Active Sessions</h2>

        <div className="settings-session">
          <span className="settings-session-icon"><FiMonitor /></span>
          <div className="settings-row-text">
            <p className="settings-row-title">This device</p>
            <p className="settings-row-desc">Active now</p>
          </div>
          <span className="settings-badge">Current session</span>
        </div>

        <div className="settings-actions settings-actions-left">
          <button className="settings-btn settings-btn-outline" onClick={handleLogoutAll}>
            <FiLogOut /> Log out from all devices
          </button>
        </div>
      </div>
    </>
  );
};

export default SettingSecurity;