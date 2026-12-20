import React, { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import "../styles/ApplyCompany.css";

const ApplyCompany = ({ onNavigate }) => {
  const company = localStorage.getItem("selected_company") || "";

  const saved = JSON.parse(localStorage.getItem("applicant_profile")) || {};

  const [fullName, setFullName] = useState(saved.fullName || "");
  const [phone, setPhone] = useState(saved.phone || "");
  const [email, setEmail] = useState(saved.email || "");
  const [tenth, setTenth] = useState(saved.tenth || "");
  const [twelfth, setTwelfth] = useState(saved.twelfth || "");
  const [collegePercent, setCollegePercent] = useState(saved.collegePercent || "");
  const [collegeName, setCollegeName] = useState(saved.collegeName || "");
  const [degree, setDegree] = useState(saved.degree || "");
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState("");

  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const badPercent = (value) => value !== "" && (Number(value) < 0 || Number(value) > 100);

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = {};
    if (fullName.trim().length < 2) found.fullName = "Enter your full name.";
    if (phone.replace(/\D/g, "").length !== 10) found.phone = "Enter a 10-digit phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) found.email = "Enter a valid email address.";
    if (badPercent(tenth)) found.tenth = "Enter a value from 0 to 100.";
    if (badPercent(twelfth)) found.twelfth = "Enter a value from 0 to 100.";
    if (badPercent(collegePercent)) found.collegePercent = "Enter a value from 0 to 100.";
    if (role.trim().length < 2) found.role = "Enter the role you are applying for.";

    const apps = JSON.parse(localStorage.getItem("applications")) || [];
    const duplicate = apps.some(
      (a) => a.company === company && a.role.toLowerCase() === role.trim().toLowerCase()
    );
    if (duplicate && !found.role) found.role = "You already logged this role at " + company + ".";

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    apps.push({
      id: Date.now(),
      company: company,
      role: role.trim(),
      skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
      stage: "Applied",
      dateApplied: new Date().toLocaleDateString("en-CA"), // today, like 2026-12-18
    });
    localStorage.setItem("applications", JSON.stringify(apps));

    localStorage.setItem(
      "applicant_profile",
      JSON.stringify({ fullName, phone, email, tenth, twelfth, collegePercent, collegeName, degree })
    );

    setDone(true);
  };

  if (!company) {
    return (
      <div className="log-page">
        <div className="log-card">
          <button className="log-back" onClick={() => onNavigate("browse")}>
            ← Back to Browse
          </button>
          <h1 className="log-title">Log Application</h1>
          <p className="log-subtitle">Choose a company on the Browse page first.</p>
          <button className="log-btn-primary" onClick={() => onNavigate("browse")}>
            Go to Browse
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="log-page">

      <div className="log-card">
        <button className="log-back" onClick={() => onNavigate("about")}>
          ← Back to Browse
        </button>

        {done ? (
          <div className="log-success">
            <FiCheckCircle className="log-success-icon" />
            <h2>Application logged</h2>
            <p>{company} was added to My Apps as Applied. Nothing was sent to the company.</p>
            <div className="log-success-buttons">
              <button type="button" className="log-btn-outline" onClick={() => onNavigate("browse")}>
                Back to Browse
              </button>
              <button type="button" className="log-btn-primary" onClick={() => onNavigate("apps")}>
                View My Apps
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="log-title">Log My Application for {company}</h1>
            <p className="log-subtitle">
              Adds an entry to My Apps on this device. Nothing is sent to the company.
            </p>

            <form onSubmit={handleSubmit} noValidate>

              <div className="log-field">
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={errors.fullName ? "log-input log-has-error" : "log-input"}
                />
                {errors.fullName && <p className="log-error">{errors.fullName}</p>}
              </div>

              <div className="log-row">
                <div className="log-field">
                  <label htmlFor="phone">Phone number</label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={errors.phone ? "log-input log-has-error" : "log-input"}
                  />
                  {errors.phone && <p className="log-error">{errors.phone}</p>}
                </div>

                <div className="log-field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={errors.email ? "log-input log-has-error" : "log-input"}
                  />
                  {errors.email && <p className="log-error">{errors.email}</p>}
                </div>
              </div>

              <div className="log-row">
                <div className="log-field">
                  <label htmlFor="tenth">10th percentage (%)</label>
                  <input
                    id="tenth"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    value={tenth}
                    onChange={(e) => setTenth(e.target.value)}
                    className={errors.tenth ? "log-input log-has-error" : "log-input"}
                  />
                  {errors.tenth && <p className="log-error">{errors.tenth}</p>}
                </div>

                <div className="log-field">
                  <label htmlFor="twelfth">12th percentage (%)</label>
                  <input
                    id="twelfth"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    value={twelfth}
                    onChange={(e) => setTwelfth(e.target.value)}
                    className={errors.twelfth ? "log-input log-has-error" : "log-input"}
                  />
                  {errors.twelfth && <p className="log-error">{errors.twelfth}</p>}
                </div>
              </div>

              <div className="log-row">
                <div className="log-field">
                  <label htmlFor="collegePercent">College percentage (%)</label>
                  <input
                    id="collegePercent"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    value={collegePercent}
                    onChange={(e) => setCollegePercent(e.target.value)}
                    className={errors.collegePercent ? "log-input log-has-error" : "log-input"}
                  />
                  {errors.collegePercent && <p className="log-error">{errors.collegePercent}</p>}
                </div>

                <div className="log-field">
                  <label htmlFor="collegeName">College name</label>
                  <input
                    id="collegeName"
                    type="text"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    className="log-input"
                  />
                </div>
              </div>

              <div className="log-row">
                <div className="log-field">
                  <label htmlFor="degree">Degree</label>
                  <input
                    id="degree"
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="log-input"
                  />
                </div>

                <div className="log-field">
                  <label htmlFor="role">Role you're applying for</label>
                  <input
                    id="role"
                    type="text"
                    placeholder="SWE Intern"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className={errors.role ? "log-input log-has-error" : "log-input"}
                  />
                  {errors.role && <p className="log-error">{errors.role}</p>}
                </div>
              </div>

              <div className="log-field">
                <label htmlFor="skills">Skills</label>
                <textarea
                  id="skills"
                  placeholder="e.g. JavaScript, React, SQL"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="log-input log-textarea"
                />
              </div>

              <button type="submit" className="log-submit">
                Submit
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplyCompany;