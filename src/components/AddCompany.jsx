import React, { useState } from "react";
import "../styles/AddCompany.css";
import { IoMdLink } from "react-icons/io";

const catalogNames = [
  "Google", "Microsoft", "Amazon", "Flipkart", "Razorpay",
  "Cred", "PhonePe", "Atlassian", "Groww", "Swiggy",
];

const tagOptions = ["FAANG", "Unicorn", "Fintech", "Startup", "Global", "D2C", "EdTech", "HealthTech"];

const AddCompany = ({ onNavigate }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Tech");
  const [tags, setTags] = useState([]);
  const [difficulty, setDifficulty] = useState("Medium");
  const [minLpa, setMinLpa] = useState("");
  const [maxLpa, setMaxLpa] = useState("");
  const [notSure, setNotSure] = useState(false);
  const [website, setWebsite] = useState("");
  const [websiteTouched, setWebsiteTouched] = useState(false);
 
  const savedCustom = JSON.parse(localStorage.getItem("custom_companies")) || [];
  const allNames = [...catalogNames, ...savedCustom.map((c) => c.name)];
 
  const cleanName = name.trim();
  const exactMatch = allNames.find((n) => n.toLowerCase() === cleanName.toLowerCase());
  const similar =
    cleanName.length >= 2 && !exactMatch
      ? allNames.filter((n) => n.toLowerCase().includes(cleanName.toLowerCase())).slice(0, 3)
      : [];

  const websiteOk = /^https?:\/\/\S+\.\S+$/.test(website.trim());
  const websiteError = websiteTouched && website.trim() !== "" && !websiteOk;
  const salaryError = !notSure && minLpa !== "" && maxLpa !== "" && Number(minLpa) > Number(maxLpa);

  const canSubmit = cleanName.length >= 2 && !exactMatch && websiteOk && !salaryError;

  let hint = "Looks good. Ready to add.";
  if (cleanName.length < 2) hint = "Enter a company name to continue";
  else if (exactMatch) hint = "This company is already in the catalog";
  else if (!websiteOk) hint = "Add the company website to continue";
  else if (salaryError) hint = "Minimum package can't be higher than maximum";

  const toggleTag = (tag) => {
    if (tags.includes(tag)) {
      setTags(tags.filter((t) => t !== tag));
    } else if (tags.length < 3) {
      setTags([...tags, tag]);   // maximum 3 tags
    }
  };

  const handleNotSure = (checked) => {
    setNotSure(checked);
    if (checked) {
      setMinLpa("");
      setMaxLpa("");
    }
  };

  const handleAdd = () => {
    if (!canSubmit) return;

    const newCompany = {
      name: cleanName,
      category,
      tags,
      difficulty,
      minLpa,
      maxLpa,
      notSure,
      website: website.trim(),
    };

    localStorage.setItem("custom_companies", JSON.stringify([...savedCustom, newCompany]));
    onNavigate("browse");
  };

  return (
    <div className="add-company-page">
      <div className="add-company-card">

        <button className="back-btn" onClick={() => onNavigate("browse")}>
          ← Back to Browse
        </button>

        <h1>Add new company</h1>
        <p className="subtitle">Add to browse catalog</p>
 
        <div className="form-group">
          <label htmlFor="companyName">
            Company name <b className="required-star">*</b>
          </label>

          <input
            type="text"
            id="companyName"
            placeholder="e.g. Paytm, BigSteps"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {exactMatch && (
            <div className="name-warning">
              <p>
                <strong>{exactMatch}</strong> is already in the catalog.
              </p>
              <button type="button" onClick={() => onNavigate("apply")}>
                Log application for {exactMatch} instead
              </button>
            </div>
          )}

          {similar.length > 0 && (
            <p className="field-hint">Similar companies already added: {similar.join(", ")}</p>
          )}
        </div>
 
        <div className="form-group">
          <label>Company category</label>
          <div className="option-group">
            <button
              className={category === "Tech" ? "option active" : "option"}
              onClick={() => setCategory("Tech")}
            >
              Tech
            </button>
            <button
              className={category === "Non-tech" ? "option active" : "option"}
              onClick={() => setCategory("Non-tech")}
            >
              Non-tech
            </button>
            <button
              className={category === "Hybrid" ? "option active" : "option"}
              onClick={() => setCategory("Hybrid")}
            >
              Hybrid
            </button>
          </div>
        </div>
  
        <div className="form-group">
          <label>
            Domain tags <span>(choose up to 3)</span>
          </label>
          <div className="tag-group">
            {tagOptions.map((tag) => (
              <button
                key={tag}
                className={tags.includes(tag) ? "tag active" : "tag"}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
 
        <div className="form-group">
          <label>Difficulty</label>
          <div className="option-group">
            <button
              className={difficulty === "Easy" ? "option easy active" : "option easy"}
              onClick={() => setDifficulty("Easy")}
            >
              Easy
            </button>
            <button
              className={difficulty === "Medium" ? "option medium active" : "option medium"}
              onClick={() => setDifficulty("Medium")}
            >
              Medium
            </button>
            <button
              className={difficulty === "Hard" ? "option hard active" : "option hard"}
              onClick={() => setDifficulty("Hard")}
            >
              Hard
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>
            Package range <span>(optional)</span>
          </label>

          <div className="package-group">
            <input
              type="number"
              min="0"
              placeholder="Min LPA"
              aria-label="Minimum package in LPA"
              value={minLpa}
              disabled={notSure}
              onChange={(e) => setMinLpa(e.target.value)}
            />
            <p>to</p>
            <input
              type="number"
              min="0"
              placeholder="Max LPA"
              aria-label="Maximum package in LPA"
              value={maxLpa}
              disabled={notSure}
              onChange={(e) => setMaxLpa(e.target.value)}
            />
          </div>

          {salaryError && (
            <p className="field-error">Minimum package can't be higher than maximum.</p>
          )}

          <div className="terms">
            <input
              className="checkBox"
              type="checkbox"
              id="terms"
              checked={notSure}
              onChange={(e) => handleNotSure(e.target.checked)}
            />
            <label htmlFor="terms">Not sure / varies by role</label>
          </div>
        </div>

        <div className="website-box">
          <label htmlFor="about-company">
            <IoMdLink /> Company website / about page <b className="required-star">*</b>
          </label>

          <input
            type="url"
            id="about-company"
            placeholder="https://company.com/about"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            onBlur={() => setWebsiteTouched(true)}
          />

          {websiteError ? (
            <p className="field-error">Enter a full link that starts with https://</p>
          ) : (
            <p className="field-hint">
              Shown on the company page so applicants can read about them before applying.
            </p>
          )}
        </div>

        <p className="warning">
          We don't verify real-world company names. Double-check the spelling before adding.
        </p>

        <button className="add-btn" onClick={handleAdd} disabled={!canSubmit}>
          Add to catalog
        </button>

        <p className={canSubmit ? "bottom-text ok" : "bottom-text"}>{hint}</p>
      </div>
    </div>
  );
};

export default AddCompany;