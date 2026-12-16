import React from 'react'
import "../styles/forgotPassword.css"
import { FaBriefcase } from "react-icons/fa";
import { LuBicepsFlexed } from "react-icons/lu";

const ForgotPassword = ({onNavigate}) => {
     return (
  
         <section className="front-page">
         {/*left panel*/}
  
          <div className="auth-container">
  
            <div className="left-panel">
            <header>
              <h2 className="header">
                 <span  className="logo-btn">
                        <FaBriefcase />
                 </span>
  
                JobTracker</h2>
            </header>
  
              <h1 className="hero-title">Your placement journey, tracked <span className="orange-text">beautifully</span></h1>
  
              <p className="description">From first application to final offer - keep every company, 
                 every round, every note in one place.
              </p>
  
              
            <footer className="footer">
              <p>Made for campus placement grind
                 <span className="footer-logo">
                      <LuBicepsFlexed />
                  </span>
              </p>
            </footer>
             </div>
          
  

            {/*right panel*/}
             <div className="right-panel">
              <div className="password-box">
          
            <h1 className="welcome-title">
              Reset Password
            </h1>

            <p className="welcome-subtitle">
              Enter your new password below.
            </p>
  
            <form
             className="password-form"
             onSubmit={(event) => {
             event.preventDefault();
             onNavigate("login");
              }}
              >
              <div className="form-group">
                <label htmlFor="password">New password</label>
            
                <input 
                 type="password"
                 id="password"
                 name="password"
                 placeholder="Enter your new password"/>
              </div>
  
  
               <div className="form-group">
                <label htmlFor="confirmPassword">Confirm password</label>
                
                <input 
                 type="password"
                 id="confirmPassword"
                 name="confirmPassword"
                 placeholder="Confirm your new password"/>
              </div>

               <button type="submit" className="submit-btn" 
               >Reset Password</button>
            </form>
  
  </div>
            </div>
          </div>
         </section>
     );
  }; 
export default ForgotPassword;
