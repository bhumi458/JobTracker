import React from "react";
import "../styles/AboutCompany.css";
import companyDetails from "../data/companyDetails";

const AboutCompany = ({ onNavigate }) => {
  const selected = localStorage.getItem("selected_company") || "";
  const company = companyDetails[selected];

  if (!company) {
    return (
      <div className="about-company-page">
        <div className="about-company-card">
          <button className="back-btn" onClick={() => onNavigate("browse")}>
            ← Back to Browse
          </button>
          <p className="company-description">
            {selected
              ? "Details for " + selected + " are not available yet."
              : "Choose a company on the Browse page first."}
          </p>
        </div>
      </div>
    );
  }

  const tags = company.tags || [];
  const rounds = company.rounds || [];

  return (
    <div className="about-company-page">
      <div className="about-company-card">

        <button className="back-btn" onClick={() => onNavigate("browse")}>
          ← Back to Browse
        </button>
 
        <div className="company-header">
          <div className="company-logo">{company.name[0]}</div>

          <div className="company-info">
            <h2>{company.name}</h2>
            <p>{company.package ? company.package : "Package not published"}</p>
          </div>

          {company.website && (
            <a className="link-btn" href={company.website} target="_blank" rel="noreferrer">
              Visit website ↗
            </a>
          )}
        </div>

        {company.package && company.packageSource && company.packageSource.name && (
          <p className="source-note">
            Source: {company.packageSource.name}
            {company.packageSource.updatedOn ? ", updated " + company.packageSource.updatedOn : ""}
          </p>
        )}
 
        <div className="company-tags">
          {tags.map((tag) => (
            <button key={tag}>{tag}</button>
          ))}
        </div>

        <p className="company-description">{company.description}</p>

        <div className="company-details">
          {company.hq && (
            <div className="detail-item">
              <span>HQ</span>
              <b>{company.hq}</b>
            </div>
          )}

          {company.founded && (
            <div className="detail-item">
              <span>Founded</span>
              <b>{company.founded}</b>
            </div>
          )}

          {company.careersLink && (
            <div className="detail-item">
              <span>Careers</span>
              <a href={company.careersLink} target="_blank" rel="noreferrer">
                Open ↗
              </a>
            </div>
          )}

          {company.campusLink && (
            <div className="detail-item">
              <span>Campus hiring</span>
              <a href={company.campusLink} target="_blank" rel="noreferrer">
                Open ↗
              </a>
            </div>
          )}
        </div>
 
        <div className="hiring-process">
          <p className="section-title">HIRING PROCESS</p>

          {rounds.length === 0 ? (
            <p className="source-note">Hiring process details are not added yet.</p>
          ) : (
            <>
              <ul className="round-list">
                {rounds.map((round, index) => (
                  <li key={round.name}>
                    <span className="round-number">{index + 1}</span>
                    <div>
                      <b>{round.name}</b>
                      <p>{round.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {company.processSource && company.processSource.name && (
                <p className="source-note">
                  Varies by role and level. Source: {company.processSource.name}
                  {company.processSource.updatedOn ? ", " + company.processSource.updatedOn : ""}
                </p>
              )}
            </>
          )}
        </div>
 
        <button
          className="apply-btn"
          onClick={() => {
            localStorage.setItem("selected_company", company.name); // so the form knows the company
            onNavigate("apply");
          }}
        >
          + Log My Application for {company.name}
        </button>
      </div>
    </div>
  );
};

export default AboutCompany;