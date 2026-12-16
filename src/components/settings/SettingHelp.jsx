import React, { useState } from "react";
import {
  FiPlus, FiCheckSquare, FiCalendar, FiChevronRight, FiChevronDown, FiChevronUp, FiSend, FiFlag,
} from "react-icons/fi";

const SUPPORT_EMAIL = "support@example.com"; // TODO: put your real email here

const SettingHelp = () => {
  // which question is open (0, 1 or 2). -1 means all are closed
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <div className="settings-card">
        <h2 className="settings-card-title">Quick Guides</h2>

        <div className="settings-guides">
          <div className="settings-guide">
            <span className="settings-guide-icon"><FiPlus /></span>
            <p className="settings-row-title">Add a job application</p>
            <p className="settings-row-desc">From Browse or My Apps</p>
            <FiChevronRight className="settings-guide-arrow" />
          </div>

          <div className="settings-guide">
            <span className="settings-guide-icon"><FiCheckSquare /></span>
            <p className="settings-row-title">Update application status</p>
            <p className="settings-row-desc">Keep your pipeline current</p>
            <FiChevronRight className="settings-guide-arrow" />
          </div>

          <div className="settings-guide">
            <span className="settings-guide-icon"><FiCalendar /></span>
            <p className="settings-row-title">Track interview deadlines</p>
            <p className="settings-row-desc">Never miss an important date</p>
            <FiChevronRight className="settings-guide-arrow" />
          </div>
        </div>
      </div>
 
      <div className="settings-card">
        <h2 className="settings-card-title">Frequently Asked Questions</h2>

        <div className="settings-faq-item">
          <button className="settings-faq-q" onClick={() => setOpenFaq(openFaq === 0 ? -1 : 0)}>
            <span>How do I move an application to a new stage?</span>
            {openFaq === 0 ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          {openFaq === 0 && (
            <p className="settings-faq-a">
              Open My Apps, find the application, and use the stage selector. Your dashboard updates instantly.
            </p>
          )}
        </div>

        <div className="settings-faq-item">
          <button className="settings-faq-q" onClick={() => setOpenFaq(openFaq === 1 ? -1 : 1)}>
            <span>Can I export my application history?</span>
            {openFaq === 1 ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          {openFaq === 1 && (
            <p className="settings-faq-a">
              Use Download My Data in the Privacy tab to export the settings saved on this device.
              Exporting your full application history needs the server.
            </p>
          )}
        </div>

        <div className="settings-faq-item">
          <button className="settings-faq-q" onClick={() => setOpenFaq(openFaq === 2 ? -1 : 2)}>
            <span>Why are my changes stored only on this device?</span>
            {openFaq === 2 ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          {openFaq === 2 && (
            <p className="settings-faq-a">
              The server is not connected yet, so your changes are kept in this browser's storage only.
            </p>
          )}
        </div>
      </div>
 
      <div className="settings-card">
        <h2 className="settings-card-title">Need more help?</h2>
        <p className="settings-card-desc">Our support team is here for you.</p>

        <div className="settings-actions settings-actions-left">
          <a
            className="settings-btn settings-btn-primary"
            href={"mailto:" + SUPPORT_EMAIL + "?subject=JobPipeline%20support"}
          >
            <FiSend /> Contact Support
          </a>
          <a
            className="settings-btn settings-btn-outline"
            href={"mailto:" + SUPPORT_EMAIL + "?subject=JobPipeline%20problem%20report"}
          >
            <FiFlag /> Report a Problem
          </a>
        </div>
      </div>
    </>
  );
};

export default SettingHelp;