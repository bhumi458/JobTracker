import React, { useState } from 'react'; 
 
import { FaBriefcase } from "react-icons/fa"; 
import { MdOutlineDashboard } from "react-icons/md"; 
import { BsBrowserSafari } from "react-icons/bs"; 
import { FaList } from "react-icons/fa"; 
import { PiGreaterThan } from "react-icons/pi"; 
import { FaBell } from "react-icons/fa"; 
 
import Profilecard from "./profilecard"; 
 
const Navbar = ({ onNavigate }) => { 
 
  const [showProfile, setShowProfile] = useState(false); 
 
  return ( 
    <div> 
 
      <nav className="navbar"> 
 
        <div className="nav-left"> 
 
          <h2 className="logo"> 
 
            <span className="logo-btn"> 
              <FaBriefcase /> 
            </span> 
 
            JobTracker 
 
          </h2> 
 
 
          <div className="nav-links"> 
 
            <h3 onClick={() => onNavigate("dashboard")}> 
 
              <MdOutlineDashboard /> 
 
              Dashboard 
 
            </h3> 
 
 
            <h3 onClick={() => onNavigate("browse")}> 
 
              <BsBrowserSafari /> 
 
              Browse 
 
            </h3> 
 
 
            <h3 onClick={() => onNavigate("apps")}> 
 
              <FaList /> 
 
              My Apps 
 
            </h3> 
 
 
            <h3 onClick={() => onNavigate("calendar")}> 
 
              Calendar 
 
            </h3> 
 
          </div> 
 
        </div> 
 
 
        <div className="nav-right"> 

          
          <span className="notification-btn">
            <FaBell />
          </span>
 
 
          <div className="profile"> 
 
            <div className="avatar"> 
              E 
            </div> 
 
 
            <span 
              className="arrow-btn" 
              onClick={() => setShowProfile(!showProfile)} 
            > 
              <PiGreaterThan /> 
 
            </span> 
 
            {showProfile && ( 
              <Profilecard onNavigate={onNavigate} /> 
            )} 
 
          </div> 
 
 
          {/* <button 
            className="logout-btn" 
            onClick={() => onNavigate("login")} 
          > 
            <MdLogout /> 
          </button>  */}
 
        </div> 
 
      </nav> 
 
    </div> 
  ); 
}; 
 
export default Navbar;
