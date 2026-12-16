import React from 'react';
import "../styles/AboutCompany.css";

const AboutCompany = ({onNavigate}) => {
  return (
    <div className="about-company-page">

      <div className="about-company-card">

        
        <button className="back-btn" onClick={() => onNavigate("browse")}>
          ← Back to Browse
        </button>


      
        <div className="company-header">

          <div className="company-logo">
            G
          </div>

          <div className="company-info">
            <h2>GOOGLE</h2>
            <p>12-18 LPA</p>
          </div>

          <button className="link-btn">
            Link ↗
          </button>

        </div>


        
        <div className="company-tags">

          <button>Tech</button>
          <button>Hard</button>
          <button>FAANG</button>
          <button>Global</button>

        </div>


       
        <p className="company-description">
          Global technology company specializing in internet
          services, cloud computing, and AI products used by billions.
        </p>


    
        <div className="hiring-process">

          <p className="section-title">
            HIRING PROCESS
          </p>

          <ul>
            <li>Resume Shortlist</li>
            <li>Online Assessment</li>
            <li>Tech Interviews</li>
            <li>HR Round</li>
          </ul>

        </div>


        
        <button className="apply-btn"
         onClick={() => onNavigate("apply")}
        >
          + Log My Application for Google
        </button>

      </div>

    </div>
  );
};

export default AboutCompany;
