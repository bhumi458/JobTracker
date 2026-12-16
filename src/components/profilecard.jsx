import React from 'react';

import { CgProfile } from "react-icons/cg";
import { CiSettings } from "react-icons/ci";
import { MdLogout } from "react-icons/md";

import "../styles/Profilecard.css";

const Profilecard = ({ onNavigate }) => {

  return (

    <div className="profile-card">

      <div className="profile-page">

        <div className="profile-info">

          <p className="profile-name">
            Name of user
          </p>

          <p className="profile-email">
            Email
          </p>

        </div>


        <ul>

          <li onClick={() => onNavigate("myprofile")}>
            <CgProfile />
            My Profile
          </li>


          <li onClick={() => onNavigate("setting")}>
            <CiSettings />
            Settings
          </li>

        </ul>


        <button
          className="profile-logout"
          onClick={() => onNavigate("login")}
        >

          <MdLogout />

          Logout

        </button>

      </div>

    </div>

  );
};

export default Profilecard;