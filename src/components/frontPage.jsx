import React from 'react'
import { FaBriefcase } from "react-icons/fa";
import { LuBicepsFlexed } from "react-icons/lu";
import "../styles/frontPage.css";

const FrontPage = ({ onNavigate }) => {
 
   return (
       /*main section of the page*/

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
        

          <form
           className="login-form"
           onSubmit={(event) => {
           event.preventDefault();
           onNavigate("dashboard");
            }}
            >
            <div className="form-group">
              <label htmlFor="email">Email</label>
              
           
              <input 
               type="email"
               id="email"
               name="email"
               placeholder="Enter your email"/>
            </div>


             <div className="form-group">
              <label htmlFor="password">Password</label>
              
              {/*password input box*/}
              <input 
               type="password"
               id="password"
               name="password"
               placeholder="Enter your password"/>
            </div>


             <p className="forgot-password" onClick={() => onNavigate("forgotPassword")}>
              Forgot Password?
             </p>

             <button type="submit" className="login-btn">
              Log In
             </button>
          </form>


          <p className="signup-text">Don't have an account? <button
           type="button"
           className="signup-btn"
           onClick={() => onNavigate("signUp")}
           >
             Sign Up
          </button></p>
          </div>
        </div>
       </section>
   );
};

export default FrontPage
