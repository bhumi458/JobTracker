import React, { useEffect, useState } from "react";

import FrontPage1 from "./components/frontPage1";
import FrontPage from "./components/frontPage";
import FrontPage2 from "./components/frontPage2";
import ForgotPassword from "./components/forgotPassword";

import Dashboard from "./components/Dashboard";
import MyApps from "./components/MyApps";
import Browse from "./components/Browse";
import Calendar from "./components/Calendar";
import AddCompany from "./components/AddCompany";
import AboutCompany from "./components/AboutCompany";
import ApplyCompany from "./components/ApplyCompany";
import Myprofile from "./components/Myprofile";
import Setting from "./components/Setting";

export default function App() {

  const getPageFromHash = () => {
    const hash = window.location.hash.replace("#", "");

    return [
      "front",
      "login",
      "signUp",
      "forgotPassword",
      "dashboard",
      "browse",
      "apps",
      "calendar",
      "profile",
      "add",
      "about",
      "apply",
      "myprofile",
      "setting"
    ].includes(hash)
      ? hash
      : "front";
  };


  const [page, setPage] = useState(getPageFromHash());


  useEffect(() => {

    const handleHashChange = () => {
      setPage(getPageFromHash());
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };

  }, []);


  const navigate = (nextPage) => {
    window.location.hash = nextPage;
    setPage(nextPage);
  };


  if (page === "front") {
    return <FrontPage1 onNavigate={navigate} />;
  }


  if (page === "login") {
    return <FrontPage onNavigate={navigate} />;
  }


  if (page === "signUp") {
    return <FrontPage2 onNavigate={navigate} />;
  }


  if (page === "forgotPassword") {
    return <ForgotPassword onNavigate={navigate} />;
  }


  if (page === "dashboard") {
    return <Dashboard onNavigate={navigate} />;
  }


  if (page === "browse") {
    return <Browse onNavigate={navigate} />;
  }


  if (page === "apps") {
    return <MyApps onNavigate={navigate} />;
  }


  if (page === "calendar") {
    return <Calendar onNavigate={navigate} />;
  }

  
  if (page === "add") {
    return <AddCompany onNavigate={navigate} />;
  }


  if (page === "about") {
    return <AboutCompany onNavigate={navigate} />;
  }


  if (page === "apply") {
    return <ApplyCompany onNavigate={navigate} />;
  }

  if (page === "myprofile"){
    return <Myprofile onNavigate={navigate} />;
  }

  if (page === "setting"){
    return <Setting onNavigate={navigate} />;
  }


  return <FrontPage1 onNavigate={navigate} />;
}