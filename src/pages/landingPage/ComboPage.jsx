import React, { useState } from "react";
import { Link } from "react-router-dom";

export const pricingData = {
  Python: [
    {
      type: "Python Beginner",
      price: 35000,
      period: "per month",
      features: [
        "Introduction to Basics",
        "Hands-on coding exercises",
        "Access to beginner resources",
        "Guided project: Build a calculator",
        "Community support forum",
        "Interactive quizzes and tests",
        "Certificate upon completion",
      ],
    },
    {
      type: "Internship Ready",
      price: 25000,
      period: "per month",
      features: [
        "Internship for one month",
        "Real-world project experience",
        "Hands-on coding with mentors",
        "Resume and interview preparation",
        "Soft skills and career guidance",
        "Mentorship by industry experts",
        "Certificate upon completion",
      ],
    },
    {
      type: "Project Portfolio",
      price: 15000,
      period: "per month",
      features: [
        "Work on 5 industry projects",
        "Code review and expert feedback",
        "Automated testing and debugging",
        "Portfolio setup on GitHub",
        "Hands-on real-world exposure",
        "Project-based learning certificate",
        "Networking with professionals",
      ],
    },
    {
      type: "Exclusive Deal",
      price: 49999,
      mrp: 75000,
      period: "per month",
      features: [],
    },
  ],
  Java: [
    {
      type: "Java Beginner",
      price: 35000,
      period: "per month",
      features: [
        "Introduction to Basics",
        "Hands-on coding exercises",
        "Access to beginner resources",
        "Guided project: Build a calculator",
        "Community support forum",
        "Interactive quizzes and tests",
        "Certificate upon completion",
      ],
    },
    {
      type: "Internship Ready",
      price: 25000,
      period: "per month",
      features: [
        "Internship for one month",
        "Real-world project experience",
        "Hands-on coding with mentors",
        "Resume and interview preparation",
        "Soft skills and career guidance",
        "Mentorship by industry experts",
        "Certificate upon completion",
      ],
    },
    {
      type: "Project Portfolio",
      price: 15000,
      period: "per month",
      features: [
        "Work on 5 industry projects",
        "Code review and expert feedback",
        "Automated testing and debugging",
        "Portfolio setup on GitHub",
        "Hands-on real-world exposure",
        "Project-based learning certificate",
        "Networking with professionals",
      ],
    },
    {
      type: "Exclusive Deal",
      price: 49999,
      mrp: 75000,
      period: "per month",
      features: [],
    },
  ],
  Testing: [
    {
      type: "Software Testing Beginner",
      price: 30000,
      period: "per month",
      features: [
        "Introduction to Manual Testing",
        "Basics of SDLC and STLC",
        "Test case writing and execution",
        "Bug tracking and reporting",
        "Community support forum",
        "Interactive quizzes and tests",
        "Certificate upon completion",
      ],
    },
    {
      type: "Internship Ready",
      price: 20000,
      period: "per month",
      features: [
        "Internship for one month",
        "Real-world testing experience",
        "Hands-on practice with tools",
        "Resume and interview preparation",
        "Soft skills and career guidance",
        "Mentorship by industry experts",
        "Certificate upon completion",
      ],
    },
    {
      type: "Project Portfolio",
      price: 10000,
      period: "per month",
      features: [
        "Live project testing experience",
        "Automated testing with Selenium",
        "Bug reporting and test cases",
        "Portfolio setup on GitHub",
        "Hands-on real-world exposure",
        "Project-based learning certificate",
        "Networking with professionals",
      ],
    },
    {
      type: "Exclusive Deal",
      price: 49999,
      mrp: 60000,
      period: "per month",
      features: [],
    },
  ],
};


export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("Java"); // Default is Python

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
  };

  return (
    <section
      className="layout-pt-lg layout-pb-md"
      style={{ marginBottom: "10vh" }}
    >
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle">
              <h2 className="sectionTitle__title">Combo's</h2>
            </div>
            <div className="d-flex justify-center items-center">
              <div className="btn-group" style={{ display: "flex" }}>
                {/* Java Button */}
                <button
                  onClick={() => handleLanguageChange("Java")}
                  style={{
                    zIndex: selectedLanguage === "Java" ? "3" : "2",
                    backgroundColor:
                      selectedLanguage === "Java" ? "#8000ff" : "#f5f5f5",
                    color: selectedLanguage === "Java" ? "white" : "black",
                    border: "1px solid transparent",
                    borderRadius: "30px",
                    padding: "12px 40px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow:
                      selectedLanguage === "Java"
                        ? "0 4px 8px rgba(0, 0, 0, 0.1)"
                        : "none",
                    background:
                      selectedLanguage === "Java"
                        ? "linear-gradient(145deg, #9b4dff, #8000ff)"
                        : "#cccccc",
                    borderColor:
                      selectedLanguage === "Java" ? "#8000ff" : "#cccccc",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                >
                  Java
                </button>

                {/* Python Button */}
                <button
                  onClick={() => handleLanguageChange("Python")}
                  style={{
                    zIndex: selectedLanguage === "Python" ? "3" : "2",
                    backgroundColor:
                      selectedLanguage === "Python" ? "#8000ff" : "#f5f5f5",
                    color: selectedLanguage === "Python" ? "white" : "black",
                    border: "1px solid transparent",
                    borderRadius: "30px",
                    marginLeft: "-35px",
                    padding: "12px 40px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow:
                      selectedLanguage === "Python"
                        ? "0 4px 8px rgba(0, 0, 0, 0.1)"
                        : "none",
                    background:
                      selectedLanguage === "Python"
                        ? "linear-gradient(145deg, #9b4dff, #8000ff)"
                        : "#cccccc",
                    borderColor:
                      selectedLanguage === "Python" ? "#8000ff" : "#cccccc",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                >
                  Python
                </button>

                {/* Testing Button */}
                <button
                  onClick={() => handleLanguageChange("Testing")}
                  style={{
                    zIndex: selectedLanguage === "Testing" ? "3" : "2",
                    backgroundColor:
                      selectedLanguage === "Testing" ? "#8000ff" : "#f5f5f5",
                    color: selectedLanguage === "Testing" ? "white" : "black",
                    border: "1px solid transparent",
                    borderRadius: "30px",
                    marginLeft: "-35px",
                    padding: "12px 40px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow:
                      selectedLanguage === "Testing"
                        ? "0 4px 8px rgba(0, 0, 0, 0.1)"
                        : "none",
                    background:
                      selectedLanguage === "Testing"
                        ? "linear-gradient(145deg, #9b4dff, #8000ff)"
                        : "#cccccc",
                    borderColor:
                      selectedLanguage === "Testing" ? "#8000ff" : "#cccccc",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                >
                  Testing
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="row y-gap-30 justify-between lg:pt-40">
          {pricingData[selectedLanguage].map((plan, index) => (
            <React.Fragment key={index}>
              <div
                className={`col-lg-3 col-md-6`}
                style={{
                  display: plan.type === "Exclusive Deal" ? "flex" : "block",
                  justifyContent:
                    plan.type === "Exclusive Deal" ? "center" : "normal",
                }}
              >
                <div
                  className="priceCard -type-1 rounded-16 bg-white shadow-2 position-relative"
                  style={{
                    backgroundColor:
                      plan.type === "Exclusive Deal" ? "#ffd700" : "white", // Exclusive Deal background color
                    transform:
                      plan.type === "Exclusive Deal" ? "scale(1)" : "none", // Enlarged effect
                    zIndex: plan.type === "Exclusive Deal" ? 10 : "auto", // Ensure it's above others
                    transition: "transform 0.3s ease",
                    border:
                      plan.type === "Exclusive Deal"
                        ? "2px solid #ffd700"
                        : "none", // Optional: Add border
                    boxShadow:
                      plan.type === "Exclusive Deal"
                        ? "0 4px 15px rgba(0, 0, 0, 0.2)"
                        : "none", // Optional: Add shadow
                    transition: "transform 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center", // Center content vertically
                    textAlign: "center",
                  }}
                >
                  {/* Console log to debug */}
                  {console.log(plan.type)}

                  <div className="priceCard__content py-25 px-30 xl:px-40 text-center">
                    {plan.type !== "Exclusive Deal" && (
                      <div className="priceCard__type text-18 lh-11 fw-500 text-dark-1">
                        {plan.type}
                      </div>
                    )}
                    <div className="priceCard">
                      {plan.type === "Exclusive Deal" && (
                        <div className="priceCard__mrp text-30 lh-11 fw-700 text-dark-1 mt-15 text-decoration-line-through text-line">
                          ₹{plan.mrp}
                        </div>
                      )}
                      <div className="priceCard__price text-45 lh-11 fw-700 text-dark-1 mt-15">
                        ₹{plan.price}
                      </div>
                    </div>

                    {plan.type !== "Exclusive Deal" && (
                      <img
                        className="mt-30"
                        src={`/assets/img/pricing/${index + 1}.svg`}
                        alt="icon"
                      />
                    )}
                    {/* <div className="priceCard__text text-left pr-15 mt-20">
                      {plan.type 
                        "Standard listing submission, active for 30 days"}
                    </div> */}

                    <div className="text-left y-gap-10 mt-40">
                      {plan.features.map((feature, i) => (
                        <div key={i}>
                          <i
                            className="text-purple-1 fa fa-check pr-8"
                            style={{ strokeWidth: 2 }}
                            data-feather="check"
                          ></i>
                          {feature}
                        </div>
                      ))}
                    </div>
                    {/* 
                    {plan.type !== "Exclusive Deal" && (
                      <div className="d-inline-block mt-30">
                        <Link
                          className="button px-40 fw-500 -purple-3 text-purple-1"
                          to="/courses-list-1"
                        >
                          Get Started Now
                        </Link>
                      </div>
                    )} */}
                  </div>

                  {/* Overlay icons */}
                  {index < 2 && (
                    <div className="position-absolute top-50 start-100 translate-middle">
                      <span className="text-30">+</span>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="position-absolute top-50 start-100 translate-middle">
                      <span className="text-30">=</span>
                    </div>
                  )}

                  <style>
                    {`
                      @media (max-width: 780px) {
  .priceCard__content {
    position: relative;
  }

  .position-absolute {
    position: static !important;  /* Remove absolute positioning */
    margin-top: 20px;             /* Add some spacing above the icons */
    margin-left:50%;
    text-align: center;           /* Center the icons */
  }
}

`}
                  </style>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
