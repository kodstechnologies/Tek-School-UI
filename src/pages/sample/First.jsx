import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import "./FirstResponsive.css"; // Import the CSS file
import salary from "../landingPage/LandingPage/salary.png";
import collaboration from "../landingPage/LandingPage/collaboration.png";
import check from "../landingPage/LandingPage/check.png";
import medal from "../landingPage/LandingPage/medal.png";
import mainPic from "../landingPage/LandingPage/mainPic.jpg";
import star from "../landingPage/LandingPage/star.png";
import { useNavigate } from "react-router-dom";
import ModalForm from "./BookingModal";

const First = () => {
  const color = "rgba(0,50,200,0.7)";
  const cirColor = "rgba(0,50,200,0.5)";
  const [showModal, setShowModal] = useState(true);

  const [currentText, setCurrentText] = useState(
    "Python Full Stack Development"
  );
  const [isAnimating, setIsAnimating] = useState(false);

  const texts = [
    "Python Full Stack Development",
    "Java Full Stack Development",
    "Software Testing",
  ];
  const navigate=useNavigate()

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);

      setTimeout(() => {
        setCurrentText((prevText) => {
          const currentIndex = texts.indexOf(prevText);
          return texts[(currentIndex + 1) % texts.length];
        });
        setIsAnimating(false);
      }, 300); // Matches animation duration
    }, 2000); // Change text every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

const handleNavigate = (place) => {
  const element = document.getElementById(place);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const openModal = () => setShowModal(true);
const closeModal = () => setShowModal(false);

  return (
    <div
      className="container"
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "10px",
      }}
    >
      <Row style={{marginTop:"10vh"}}>
        {/* Hero Section */}
        <div className="col-xl-6">
          <section className="text-center bg-light">
            <p className="hero-text mt-3 fs-4">
              Beginner-Friendly - No Prior Coding Experience Needed!
            </p>
            <h1
              className="fw-bold firsttext"
              style={{ textAlign: "start", lineHeight: "1.5" }}
            >
              Transform Your Career with the Ultimate skill mastery on
              <br />
              <span
                className="text-primary"
                style={{
                  animation: isAnimating
                    ? "fall-out 0.5s forwards"
                    : "fall-in 0.5s forwards",
                }}
              >
                {currentText}
              </span>{" "}
              <br />
              Program that Guarantees Assistance{" "}
              <span className="text-primary">Top-Tier Placements</span>
            </h1>
          </section>

          {/* Feature Highlights Section */}
          <section className="">
            <div className="row">
              {/* Left Section */}
              <div className="">
                <ul
                  className="list-unstyled fs-5 animated-ticks"
                  style={{
                    gap: "15px",
                    display: "flex",
                    flexDirection: "column",
                    fontWeight: "bold",
                  }}
                >
                  <li>
                    <i className="fa fa-check tick" aria-hidden="true"></i>{" "}
                    Comprehensive Full Stack Development Training
                  </li>
                  <li>
                    <i className="fa fa-check tick" aria-hidden="true"></i>{" "}
                    In-Depth Python and Java Programming Courses
                  </li>
                  <li>
                    <i className="fa fa-check tick" aria-hidden="true"></i>{" "}
                    Specialized Software Testing Certification Program
                  </li>
                  <li>
                    <i className="fa fa-check tick" aria-hidden="true"></i>{" "}
                    Guaranteed Placement Assistance with Top Tech Firms
                  </li>
                  <li>
                    <i className="fa fa-check tick" aria-hidden="true"></i>{" "}
                    Internship Opportunities to Gain Real-World Experience
                  </li>
                </ul>
              </div>
            </div>
          </section>
          {/* Call to Action Section */}
          <section className="text-start bg-light w-100">
            <button
              className="btn btn-primary btn-lg me-3 fs-4"
              style={{ padding: "10px 50px", width: "45%" }}
              onClick={() => handleNavigate("featured-courses")}
            >
              Explore Courses
            </button>
            <button
              className="btn btn-success btn-lg fs-4"
              style={{ padding: "10px 50px", width: "45%" }}
              onClick={openModal}
            >
              Free Demo
            </button>
          </section>
        </div>

        <div className="col-xl-6">
          <div
            style={{
              height: "600px",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              flexDirection: "column", // Added to stack elements in mobile view
            }}
          >
            <div
              style={{
                height: "320px",
                width: "320px",
                backgroundColor: cirColor,
                borderRadius: "50%",
                border: "20px solid rgba(229,226,247,1)",
                position: "relative",
                margin: "10px",
              }}
            >
              <img
                src={mainPic}
                style={{
                  borderRadius: "50%",
                  height: "100%",
                  width: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
            {/* Cards */}
            <div
              className={`wave-animation-card card-left`}
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={check}
                alt=""
                style={{ width: "30%", height: "auto", marginRight: "5px" }} // Adjust width to 30% and add margin for spacing
              />
              <p style={{ flex: 1, margin: 0, fontWeight: "bold" }}>
                100% Job Assistance
              </p>{" "}
              {/* Let p take remaining space */}
            </div>

            <div
              className={`wave-animation-card card-right`}
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={medal}
                alt=""
                style={{ width: "30%", height: "auto", marginRight: "5px" }} // Adjust width to 30% and add margin for spacing
              />
              <p
                style={{
                  flex: 1,
                  margin: 0,
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                }}
              >
                <span
                  style={{
                    fontSize: "1rem",
                    fontWeight: "normal",
                  }}
                >
                  Highest Sl
                </span>
                <br />
                40 LPA
              </p>{" "}
            </div>
            <div
              className={`wave-animation-card card-bottom-left`}
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={salary}
                alt=""
                style={{ width: "30%", height: "auto", marginRight: "5px" }} // Adjust width to 30% and add margin for spacing
              />
              <p style={{ flex: 1, margin: 0, fontWeight: "bold" }}>
                Avg.Sl
                <br />
                8-10LPA
              </p>{" "}
            </div>
            <div
              className={`wave-animation-card card-bottom-right`}
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={collaboration}
                alt=""
                style={{ width: "30%", height: "auto", marginRight: "5px" }} // Adjust width to 30% and add margin for spacing
              />
              <p style={{ flex: 1, margin: 0 }}>300+ Hiring partners</p>{" "}
            </div>
            {width > 800 ? (
              <div
                className="card-group col-s-12"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "20px", // Add spacing between items
                }}
              >
                {/* Card Item 1 */}
                <div
                  className="card-item col-s-3 p-2"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "10px",
                    border: "1px solid #ccc",
                    borderRadius: "10px",
                    textAlign: "center", // Center text inside paragraph
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />{" "}
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />
                    <p
                      style={{
                        display: "inline",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        margin: 0, // Remove margin for better alignment
                      }}
                    >
                      9/10
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      margin: "0px 0px 0px 2px",
                    }}
                  >
                    courses satisfaction score
                  </span>
                </div>

                {/* Card Item 2 */}
                <div
                  className="card-item col-s-3 p-2"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "10px",
                    border: "1px solid #ccc",
                    borderRadius: "10px",
                    textAlign: "center", // Center text inside paragraph
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />{" "}
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />
                    <p
                      style={{
                        display: "inline",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        margin: 0, // Remove margin for better alignment
                      }}
                    >
                      96%
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: "0.8rem",
                    }}
                  >
                    Course Completion Rate
                  </span>
                </div>

                {/* Card Item 3 */}
                <div
                  className="card-item col-s-3 p-2"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "10px",
                    border: "1px solid #ccc",
                    borderRadius: "10px",
                    textAlign: "center", // Center text inside paragraph
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />{" "}
                    <img
                      src={star}
                      alt=""
                      style={{
                        width: "8%",
                        height: "auto",
                        marginRight: "10px",
                        display: "inline",
                      }}
                    />
                    <p
                      style={{
                        display: "inline",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        margin: 0, // Remove margin for better alignment
                      }}
                    >
                      10K+
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: "0.8rem",
                    }}
                  >
                    Happy Students
                  </span>
                </div>
              </div>
            ) : (
              <div
                className="card-group"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  overflowX: "auto",
                  padding: "10px",
                }}
              >
                {/* Reusable Card Component */}
                {[
                  {
                    img: star,
                    boldText: "9/10",
                    subText: "courses satisfaction score",
                  },
                  {
                    img: star,
                    boldText: "10K+",
                    subText: "Happy Students",
                  },
                  {
                    img: star,
                    boldText: "96%",
                    subText: "Course Completion Rate",
                  },
                ].map((card, index) => (
                  <div
                    key={index}
                    className="card-item"
                    style={{
                      flex: "0 0 auto",
                      minWidth: "250px", // Fixed width for carousel items
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "column",
                      justifyContent: "center",
                      padding: "10px",
                      border: "1px solid #ccc",
                      borderRadius: "10px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img
                        src={card.img}
                        alt=""
                        style={{
                          width: "8%",
                          height: "auto",
                          marginRight: "10px",
                          display: "inline",
                        }}
                      />
                      <img
                        src={card.img}
                        alt=""
                        style={{
                          width: "8%",
                          height: "auto",
                          marginRight: "10px",
                          display: "inline",
                        }}
                      />
                      <img
                        src={card.img}
                        alt=""
                        style={{
                          width: "8%",
                          height: "auto",
                          marginRight: "10px",
                          display: "inline",
                        }}
                      />
                      <p
                        style={{
                          display: "inline",
                          fontWeight: "bold",
                          fontSize: "1rem",
                          margin: 0,
                        }}
                      >
                        {card.boldText}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        margin: "0px 0px 0px 2px",
                      }}
                    >
                      {card.subText}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <ModalForm
          showModal={showModal}
          closeModal={closeModal}
        />
      </Row>
    </div>
  );
};

export default First;
