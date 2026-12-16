import React from "react";
import { FaBriefcase } from "react-icons/fa";
import { LuBicepsFlexed } from "react-icons/lu";
import "../styles/frontPage1.css";

const FrontPage1 = ({ onNavigate }) => {

  return (
    <section className="front-page">
      <div className="auth-container">

        {/* Left Panel */}
        <div className="left-panel">
          <header>
            <h2 className="header">
              <span className="logo-btn">
                <FaBriefcase />
              </span>
              JobTracker
            </h2>
          </header>

          <h1 className="hero-title">
            Your placement journey, tracked{" "}
            <span className="orange-text">beautifully</span>
          </h1>

          <p className="description">
            From first application to final offer - keep every company,
            every round, every note in one place.
          </p>

          <footer className="footer">
            <p>
              Made for campus placement grind
              <span className="footer-logo">
                <LuBicepsFlexed />
              </span>
            </p>
          </footer>
        </div>

        {/* Right Panel */}
        <div className="right-panel">
          <div className="welcome-box">
          <h1 className="welcome-title">Welcome to JobTracker</h1>

          <p className="welcome-subtitle">
            Organize your placements, interviews and offers in one place.
          </p>

           <button
            className="main-btn login-btn"
            onClick={() => onNavigate("login")}>
            Log in
           </button>

           <button
            className="main-btn sign-up-btn"
            onClick={() => onNavigate("signUp")}
            >
            Sign Up
           </button>

          {/* Login Form will come here */}
         </div> 
        </div> 
      </div>
    </section>
  );
};

export default FrontPage1;
