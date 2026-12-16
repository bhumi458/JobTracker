import React from 'react'
import Navbar from "./Navbar";
import "../styles/Myprofile.css";


import { FaGraduationCap } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";

const Myprofile = ({onNavigate}) => {
  return (
    <div className="profile-container">
        <Navbar onNavigate={onNavigate} />

        <div className="profile-content" >
             <div className="profile-header">
                   <button className="edit-profile-btn">
                      <FaPencil />
                       Edit Profile
                   </button>

              <FaGraduationCap className="graduation-icon" />
             </div>

          <div className="profile-user-info">
             <div className="large-avater">
                B 
             </div>

              <div className="user-details" >
                  <div className="name-row">
                      <h1>Bhumi singhal</h1>
                      <span className="status">
                          Not started yet
                      </span>
                  </div>

                  <p>
                    bhumi@gmail.com
                  </p>
              </div>
          </div>

          <div className="profile-tabs">
              <button className="active-tab">
                  Overview 
              </button>

               <button>
                    Links
               </button>

               <button>
                    Skills
               </button>
          </div>


        <div className="stats-container">
            <div className="profile-stat">
                <h2 className="blue-number">0</h2>
                <p>Applied</p>
            </div>

             <div className="profile-stat">
                <h2 className="orange-number">0</h2>
                <p>OA</p>
            </div>

             <div className="profile-stat">
                <h2 className="purple-number">0</h2>
                <p>Interview</p>
            </div>

             <div className="profile-stat">
                <h2 className="green-number">0</h2>
                <p>Offer</p>
            </div>

             <div className="profile-stat">
                <h2 className="red-number">0</h2>
                <p>Rejected</p>
            </div>

        </div>


        <div className="placement-card">
            <div className="placement-left">
                 <h3>PLACEMENT SCORE</h3>
                  <div className="progress-bar">
                       <div className="progress"></div>
                  </div>

                <div className="placement-bottom">
                  <span>
                      Start applying to build your score
                  </span>

                   <span>
                       0%
                    </span>

                </div>

            </div>
        </div>


        
<div className="my-profile-card">
    <h3>
        ABOUT
    </h3>

    <p className="empty-text">
        No bio yet. Click edit profile to add one.
    </p>
        
</div>


<div className="my-profile-card">
      <h3>
          ACADEMIC INFO
      </h3>

      <div className="academic-grid">
          <div className="academic-feild">

               <label>
                   COLLEGE
               </label>

                <div className="field-value">
                     Not set
                </div>
          </div>
 
           <div className="academic-feild">

               <label>
                   COURSE/BRANCH 
               </label>

                <div className="field-value">
                     Not set
                </div>
            </div>


             <div className="academic-feild">

               <label>
                   GRADUATION YEAR 
               </label>

                <div className="field-value">
                     2026
                </div>
            </div>


             <div className="academic-feild">

                    <label>
                        CITY 
                    </label>

                     <div className="field-value">
                          Not set
                      </div>
             </div> 

      </div>

</div>


<div className="my-profile-card" >
    <h3>
        LOOKING FOR
    </h3>

    <div className="looking-options">
        <button>
            Internship
        </button>

        <button>
            Full-time
        </button>

        <button className="selected-option">
            Both
        </button>
    </div>
</div>

    </div>
</div>
  );
};

export default Myprofile;
