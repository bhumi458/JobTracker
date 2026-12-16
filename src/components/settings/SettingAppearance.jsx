import React, { useState } from "react";
import { FiSun, FiMoon, FiMonitor, FiCheckCircle, FiStar } from "react-icons/fi";

const SettingAppearance = () => {
 
  const [theme, setTheme] = useState(localStorage.getItem("jobpipeline_theme") || "light");

  const chooseTheme = (choice) => {
    setTheme(choice);
    localStorage.setItem("jobpipeline_theme", choice);               // remember it
    document.documentElement.setAttribute("data-jp-theme", choice);  // apply it now
  };

  return (
    <div className="settings-card">
      <h2 className="settings-card-title">Appearance</h2>
      <p className="settings-card-desc">Choose how JobPipeline looks on this device.</p>

      <div className="settings-theme-grid">
       
        <button
          className={theme === "light" ? "settings-theme-card settings-theme-card-on" : "settings-theme-card"}
          onClick={() => chooseTheme("light")}
        >
          <div className="settings-preview settings-preview-light"><i /><i /></div>
          <div className="settings-theme-info">
            <FiSun />
            <div>
              <p className="settings-row-title">Light Mode</p>
              <p className="settings-row-desc">Bright and clear</p>
            </div>
            {theme === "light" && <FiCheckCircle className="settings-theme-check" />}
          </div>
        </button>
 
        <button
          className={theme === "dark" ? "settings-theme-card settings-theme-card-on" : "settings-theme-card"}
          onClick={() => chooseTheme("dark")}
        >
          <div className="settings-preview settings-preview-dark"><i /><i /></div>
          <div className="settings-theme-info">
            <FiMoon />
            <div>
              <p className="settings-row-title">Dark Mode</p>
              <p className="settings-row-desc">Easy on the eyes</p>
            </div>
            {theme === "dark" && <FiCheckCircle className="settings-theme-check" />}
          </div>
        </button>
 
        <button
          className={theme === "system" ? "settings-theme-card settings-theme-card-on" : "settings-theme-card"}
          onClick={() => chooseTheme("system")}
        >
          <div className="settings-preview settings-preview-system"><i /><i /></div>
          <div className="settings-theme-info">
            <FiMonitor />
            <div>
              <p className="settings-row-title">System Default</p>
              <p className="settings-row-desc">Match your device</p>
            </div>
            {theme === "system" && <FiCheckCircle className="settings-theme-check" />}
          </div>
        </button>
      </div>

      <div className="settings-info-bar">
        <FiStar />
        <span>Your selected theme is previewed instantly and saved on this device.</span>
      </div>
    </div>
  );
};

export default SettingAppearance;