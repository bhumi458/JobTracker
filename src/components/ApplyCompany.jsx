import React from 'react'
import "../styles/ApplyCompany.css";

const ApplyCompany = ({onNavigate}) => {
  return (
    <div className="apply-company-card">
        <div className="apply-company-div">
            
        <button className="back-btn" onClick={() => onNavigate("browse")}>
              ← Back to Browse
        </button>
            <h2>Log Application</h2>
            <p>Track a company from the catalog</p>

            <p>Search Catalog Companies *</p>

            <input 
             type="text"
             placeholder="Search catalog companies..."
             />

             <p>Role/Position</p>

             <input
               type="text"
               placeholder="e.g. SDE-1, Backend Intern.."
             />

             <div className="about-salary">
                <p>CTC/STIPEND</p>

                 <input
                  type="text"
                  placeholder="30 LPA"
                  />

                  <p>DIFFICULTY</p>

                  <input 
                    type="text"
                    placeholder="Medium"
                  />
             </div>

             <div className="about-tags">
                <p>COMPANY TAGS</p>
                 <button>FAANG</button>
                 <button>Unicorn</button>
                 <button>Fintech</button>
                 <button>Startup</button>
                 <button>Global</button>
                 <button>D2C</button>
                 <button>EdTech</button>
                 <button>HealthTech</button>
             </div>

             <div className="about-tags">
                <p>CURRENT STAGE</p>
                <button>Applied</button>
                <button>OA</button>
                <button>Interview</button>
                <button>Offer</button>
                <button>Rejected</button>
             </div>

             <div className="applications">
                <p>DATE APPLIED</p>
                <input
                  type="date"
                  placeholder="DD-MM-YY"
                />
             </div>

             <button className="about-button"
             >Log Applications</button>
        </div>
      
    </div>
  )
}

export default ApplyCompany;
