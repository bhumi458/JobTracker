import React from "react";
import { FaBriefcase } from "react-icons/fa";
import { LuBicepsFlexed } from "react-icons/lu";
import "../styles/frontPage2.css";

const FrontPage2 = ({ onNavigate }) => {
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
            Your placement journey,
            <br />
            tracked <span className="orange-text">beautifully</span>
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
          <div className="signup-box">

            <h1 className="welcome-title">Create Account</h1>

            <p className="welcome-subtitle">
              Create your JobTracker account.
            </p>

            <form
              className="Signup-form"
              onSubmit={(event) => {
                event.preventDefault();
                onNavigate("login");
              }}
            >
              <div className="form-group">
                <label htmlFor="fullname">Full Name</label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Enter your username"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                />
              </div>

              <div className="terms">
                <input
                  className="checkBox"
                  type="checkbox"
                  id="terms"
                />

                <label htmlFor="terms">
                  I agree to the{" "}
                  <span className="S1">Terms of Service</span> and{" "}
                  <span className="S2">Privacy Policy</span>
                </label>
              </div>

              <button type="submit" className="create-btn">
                Create Account
              </button>
            </form>

            <p className="signup-text">
              Already have an account?{" "}
              <button
                type="button"
                className="login-link"
                onClick={() => onNavigate("login")}
              >
                Log In
              </button>
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FrontPage2;
