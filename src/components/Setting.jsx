import React, { useState, useEffect } from "react";
import {
  FiUser, FiBell, FiSliders, FiLock, FiShield, FiDroplet, FiHelpCircle, FiWifiOff,
} from "react-icons/fi";
import "../styles/Setting.css";

import SettingAccount from "./settings/SettingAccount";
import SettingNotifications from "./settings/SettingNotifications";
import SettingPreferences from "./settings/SettingPreferences";
import SettingSecurity from "./settings/SettingSecurity";
import SettingPrivacy from "./settings/SettingPrivacy";
import SettingAppearance from "./settings/SettingAppearance";
import SettingHelp from "./settings/SettingHelp";

const Setting = () => {
  const [activeTab, setActiveTab] = useState("account");

  useEffect(() => {
    const theme = localStorage.getItem("jobpipeline_theme") || "light";
    document.documentElement.setAttribute("data-jp-theme", theme);
  }, []);

  return (
    <div className="settings-page">
      <div className="settings-container">
        <p className="settings-eyebrow">SETTINGS</p>
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">
          Manage your account, preferences, privacy and notifications.
        </p>

        <div className="settings-layout">
          <aside className="settings-sidebar">
            <button
              className={activeTab === "account" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("account")}
            >
              <FiUser /> <span>Account</span>
            </button>

            <button
              className={activeTab === "notifications" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("notifications")}
            >
              <FiBell /> <span>Notifications</span>
            </button>

            <button
              className={activeTab === "preferences" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("preferences")}
            >
              <FiSliders /> <span>Preferences</span>
            </button>

            <button
              className={activeTab === "security" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("security")}
            >
              <FiLock /> <span>Security</span>
            </button>

            <button
              className={activeTab === "privacy" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("privacy")}
            >
              <FiShield /> <span>Privacy</span>
            </button>

            <button
              className={activeTab === "appearance" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("appearance")}
            >
              <FiDroplet /> <span>Appearance</span>
            </button>

            <button
              className={activeTab === "help" ? "settings-menu-item settings-menu-item-active" : "settings-menu-item"}
              onClick={() => setActiveTab("help")}
            >
              <FiHelpCircle /> <span>Help &amp; Support</span>
            </button>
          </aside>
 
          <main className="settings-content">
            <div className="settings-banner">
              <FiWifiOff className="settings-banner-icon" />
              <div>
                <p className="settings-banner-title">Server not connected</p>
                <p className="settings-banner-text">Changes are saved on this device only.</p>
              </div>
            </div>

            {activeTab === "account" && <SettingAccount />}
            {activeTab === "notifications" && <SettingNotifications />}
            {activeTab === "preferences" && <SettingPreferences />}
            {activeTab === "security" && <SettingSecurity />}
            {activeTab === "privacy" && <SettingPrivacy />}
            {activeTab === "appearance" && <SettingAppearance />}
            {activeTab === "help" && <SettingHelp />}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Setting;