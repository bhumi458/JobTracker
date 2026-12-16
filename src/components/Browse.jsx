import React, {useState} from "react";
import "../styles/Browse.css";
import Navbar from "./Navbar";
 
import { IoIosSearch } from "react-icons/io";
import { TbMathGreater } from "react-icons/tb";

const Browse = ({onNavigate}) => {

  const [search, setSearch] = useState("");

  const companies = [
    {
      letter: "G",
      name: "Google",
      salary: "₹1.8L/month",
      category: "FAANG",
      difficulty: "Hard",
      categoryColor: "orange",
      difficultyColor: "red"
    },
    {
      letter: "M",
      name: "Microsoft",
      salary: "₹45 LPA",
      category: "FAANG",
      difficulty: "Hard",
      categoryColor: "orange",
      difficultyColor: "red"
    },
    {
      letter: "A",
      name: "Amazon",
      salary: "₹38 LPA",
      category: "FAANG",
      difficulty: "Hard",
      categoryColor: "orange",
      difficultyColor: "red"
    },
    {
      letter: "F",
      name: "Flipkart",
      salary: "₹42 LPA",
      category: "Unicorn",
      difficulty: "Medium",
      categoryColor: "purple",
      difficultyColor: "yellow"
    },
    {
      letter: "R",
      name: "Razorpay",
      salary: "₹32 LPA",
      category: "Fintech",
      difficulty: "Medium",
      categoryColor: "blue",
      difficultyColor: "yellow"
    },
    {
      letter: "C",
      name: "Cred",
      salary: "₹35 LPA",
      category: "Fintech",
      difficulty: "Medium",
      categoryColor: "blue",
      difficultyColor: "yellow"
    },
    {
      letter: "P",
      name: "PhonePe",
      salary: "₹28 LPA",
      category: "Fintech",
      difficulty: "Medium",
      categoryColor: "blue",
      difficultyColor: "yellow"
    },
    {
      letter: "A",
      name: "Atlassian",
      salary: "₹40 LPA",
      category: "Global",
      difficulty: "Medium",
      categoryColor: "green",
      difficultyColor: "yellow"
    },
    {
      letter: "G",
      name: "Groww",
      salary: "₹28 LPA",
      category: "Fintech",
      difficulty: "Easy",
      categoryColor: "blue",
      difficultyColor: "green"
    },
    {
      letter: "Z",
      name: "Zepto",
      salary: "₹25 LPA",
      category: "D2C",
      difficulty: "Easy",
      categoryColor: "red",
      difficultyColor: "green"
    },
    {
      letter: "S",
      name: "Swiggy",
      salary: "₹30 LPA",
      category: "D2C",
      difficulty: "Medium",
      categoryColor: "red",
      difficultyColor: "yellow"
    },
    {
      letter: "M",
      name: "Meesho",
      salary: "₹26 LPA",
      category: "D2C",
      difficulty: "Easy",
      categoryColor: "red",
      difficultyColor: "green"
    }
  ];

      const filteredCompanies = companies.filter((company) => 
      company.name.toLowerCase().includes(search.toLowerCase()));


  return (
    <div className="browse">

      <Navbar onNavigate={onNavigate} />
      
      <section className="browse-header">

        <div className="header-left">

          <h4>BROWSE</h4>

          <h1>Top Companies</h1>

          <p className="header-text">
            Pick a company and log your application instantly
          </p>

        </div>

        <button className="browse-add-btn"
              onClick={() => onNavigate("add")}>
          + Add Applications
        </button>

        <button className="browse-add-btn"
        onClick={() => onNavigate("apply")}
        >
          Log Applications
        </button>

      </section>

       

      <section className="search">

        <IoIosSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search Companies..."
          className="search-input"

          value={search}

          onChange={(event) => setSearch(event.target.value)}
        />

      </section>

    

      <section className="bottom-section">

        <div className="company-section">

          {filteredCompanies.map((company, index) => (

            <div className="company-card" key={index}>

              <div className="company-logo">
                {company.letter}
              </div>

              <h3>{company.name}</h3>

              <p className="salary">
                {company.salary}
              </p>

              <div className="tags">

                <span className={`tag ${company.categoryColor}`}>
                  {company.category}
                </span>

                <span className={`tag ${company.difficultyColor}`}>
                  {company.difficulty}
                </span>

              </div>


              <button className="view-btn" 
              onClick={() => onNavigate("about")}>
                   View process
                <TbMathGreater />
              </button>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
};

export default Browse;
