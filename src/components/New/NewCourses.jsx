import React, { useEffect, useRef, useState } from "react";
import "./NewCourse.css";
import sdlc from "../../../public/assets/img/coursesflow/sdlc.png";
import css from "../../../public/assets/img/coursesflow/css.png";
import python from "../../../public/assets/img/coursesflow/python.png";
import sql from "../../../public/assets/img/coursesflow/sql.png";
import test from "../../../public/assets/img/coursesflow/test.png";
import learning from "../../../public/assets/img/coursesflow/learning.png";
import hourglass from "../../../public/assets/img/coursesflow/hourglass.png";
import lesson from "../../../public/assets/img/coursesflow/lesson.png";
import schedule from "../../../public/assets/img/coursesflow/schedule.png";
import cyberSecurity from "../../../public/assets/img/coursesflow/cyberSecurity.png";
import adaptation from "../../../public/assets/img/coursesflow/adaptation.png";
import artificial from "../../../public/assets/img/coursesflow/artificial-intelligence.png";
import dashboard from "../../../public/assets/img/coursesflow/dashboard.png";
import empathy from "../../../public/assets/img/coursesflow/empathy.png";
import enterprise from "../../../public/assets/img/coursesflow/enterprise.png";
import project from "../../../public/assets/img/coursesflow/project.png";
import resume from "../../../public/assets/img/coursesflow/resume.png";
import training from "../../../public/assets/img/coursesflow/training.png";
import jobinterview from "../../../public/assets/img/coursesflow/job-interview.png";
import meeting from "../../../public/assets/img/coursesflow/meeting.png";
import OnlineBookingModal from "./OnlineBookingModal";

const NewCourse = () => {
  const [activeSection, setActiveSection] = useState(1);
  const rightSectionRef = useRef(null);
  const leftSectionRef = useRef(null);
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const courseImages = { sdlc, css, python, sql };

  const handleClick = (index) => {
    setActiveIndex(index); // Update the active section when clicked
  };

  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    const handleScroll = () => {
      if (rightSectionRef.current) {
        const rightSection = rightSectionRef.current;
        const timeline = timelineRef.current;
        const leftSection = leftSectionRef.current;

        const scrollPosition = rightSection.scrollTop;
        const sectionHeight = window.innerHeight;
        const totalHeight = rightSection.scrollHeight - sectionHeight;

        // Calculate active section (1, 2, or 3)
        const progress = scrollPosition / totalHeight;
        const newActiveSection = Math.min(3, Math.ceil(progress * 3));

        setActiveSection(newActiveSection);

        // Timeline fill animation
        if (timeline) {
          const timelineProgress = (scrollPosition / totalHeight) * 100;
          timeline.style.height = `${Math.min(timelineProgress, 100)}%`;
        }

        // Curve animation at the bottom
        const isNearBottom =
          scrollPosition + sectionHeight >= rightSection.scrollHeight - 100;
        if (timeline) {
          timeline.style.borderRadius = isNearBottom ? "0 0 0 24px" : "0";
        }

        // Sync left section scroll when timeline reaches bottom
        if (isNearBottom) {
          const extraScroll =
            scrollPosition + sectionHeight - rightSection.scrollHeight + 100;
          if (leftSection) {
            leftSection.style.transform = `translateY(-${extraScroll}px)`;
          }
        } else {
          if (leftSection) {
            leftSection.style.transform = "translateY(0)";
          }
        }
      }
    };

    const rightSection = rightSectionRef.current;
    if (rightSection) {
      rightSection.addEventListener("scroll", handleScroll);
      return () => rightSection.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div ref={containerRef} className="course-container">
      <OnlineBookingModal showModal={showModal} closeModal={closeModal} />
      {/* Left Fixed Section */}
      <div ref={leftSectionRef} className="left-section">
        <div className="left-content">
          <h1 className="main-title">
            Become a Coder
            <br />
            in 3 Steps
            <div className="title-underline"></div>
          </h1>
          <div className="batch-info d-flex align-items-center justify-content-center">
            <div className="batch-dot"></div>
            <p>Next batch starts on March 1st</p>
          </div>
          <button
            className="cta-button"
            style={{
              backgroundColor: "rgb(20,3,66)",
            }}
            onClick={openModal}
          >
            Book a Free Demo
          </button>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="timeline mt-5">
        <div ref={timelineRef} className="timeline-fill"></div>
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`timeline-step ${step <= activeSection ? "active" : ""}`}
            style={{ top: `${((step - 1) / 2) * 50}%` }}
          >
            {step}
          </div>
        ))}
      </div>

      {/* Right Scrollable Section */}
      <div ref={rightSectionRef} className="right-section mt-5">
        {/* Section 1: Fundamentals */}
        <section className="course-section">
          <div className="diagonal-sections">
            <button
              className={`section ${activeIndex === 0 ? "active" : ""}`}
              onClick={() => handleClick(0)} // Make it clickable
            >
              <div
                className={`background ${activeIndex === 0 ? "active" : ""}`}
              ></div>
              <span className="text">Web Tek School</span>
              <div className="diagonal-divider"></div>
            </button>
            <button
              className={`section ${activeIndex === 1 ? "active" : ""}`}
              onClick={() => handleClick(1)} // Make it clickable
            >
              <div
                className={`background ${activeIndex === 1 ? "active" : ""}`}
              ></div>
              <span className="text">AI Tek School</span>
              <div className="diagonal-divider"></div>
            </button>
            <button
              className={`section ${activeIndex === 2 ? "active" : ""}`}
              onClick={() => handleClick(2)} // Make it clickable
            >
              <div
                className={`background ${activeIndex === 2 ? "active" : ""}`}
              ></div>
              <span className="text">Junior Tek School</span>
            </button>
            <style>
              {`
          .diagonal-sections {
            display: flex;
            height: 5vh;
            width: ${isMobile ? "100%" : "50%"};
            background-color: #f3f4f6;
            position: relative;
          }

          .section {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            font-weight: bold;
            color: white;
            position: relative;
            transition: font-weight 0.3s ease;
            cursor: pointer;
            background: none;
            border: none;
            padding: 0; /* Remove padding */
          }

          .section:nth-child(1) .background {
            background-color: #6b46c1; /* Purple */
          }

          .section:nth-child(2) .background {
            background-color: #319795; /* Teal */
          }

          .section:nth-child(3) .background {
            background-color: #dd6b20; /* Orange */
          }

          .background {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            transition: opacity 0.3s ease;
          }

          .text {
            position: relative;
            z-index: 1; /* Ensure text is on top */
          }

          .diagonal-divider {
            position: absolute;
            top: 0;
            right: 0;
            width: 1rem;
            height: 100%;
            background-color: #f3f4f6;
          }

          /* Active section styling */
          .section.active .background {
            opacity: 0.8;
            font-weight: 900; /* Make text bold when active */
          }

          .section:not(.active) .background {
            opacity: 0.1; /* Make inactive sections slightly transparent */
          }

          .section:not(.active) .text {
            color: black; /* Change text color for inactive sections */
          }

          /* Tick Icon styling for active section */
          .section.active::after {
            content: "✓";
            position: absolute;
            top: -10px;
            right: 10px;
            font-size: 1.5rem;
            color: black; /* Explicitly set the color of the tick */
            font-weight: bold;
          }
        `}
            </style>
          </div>

          <h2 className="section-title mt-3">Fundamentals</h2>
          <div className="section-content">
            <div className="info-item">
              <img src={hourglass} className="icon-small" />
              <span className="info-label">Duration:</span>
              <span className="info-value">
                {activeIndex === 0
                  ? "2 Months"
                  : activeIndex === 1
                  ? "2 Months"
                  : activeIndex === 2
                  ? "3 Months"
                  : "N/A"}
              </span>
            </div>

            <div className="info-item">
              <img src={schedule} className="icon-small" />
              <span className="info-label">Schedule:</span>
              <span className="info-value">
                {activeIndex === 0
                  ? "3 Hours of Classes and 3 Hours of Labs per day"
                  : activeIndex === 1
                  ? "3 Hours of Classes and 3 Hours of Labs per day"
                  : activeIndex === 2
                  ? "2 Hours of Fun Activities per day"
                  : "N/A"}
              </span>
            </div>

            <div>
              <div>
                <img src={lesson} className="icon-small" />
                <p className="info-label d-inline ml-5">Courses Include</p>
              </div>
              <div className="course-list">
                 {activeIndex === 0 &&
                   ["SDLC", "CSS", "Python", "SQL"].map((tech) => (
                    <div key={tech} className="course-item p-2">
                      <img
                        src={courseImages[tech.toLowerCase()]}
                        alt={tech}
                        className="course-item-image"
                      />
                    </div>
                  ))}
                {activeIndex === 1 &&
                  ["Learning", "AI"].map((tech) => (
                    <div key={tech} className="course-item p-2">
                      <img
                        src={tech === "Learning" ? learning : cyberSecurity}
                        alt={tech}
                        className="course-item-image"
                      />
                    </div>
                  ))}
                 {activeIndex === 2 &&
                   ["SDLC", "CSS", "Python"].map((tech) => (
                    <div key={tech} className="course-item p-2">
                      <img
                        src={courseImages[tech.toLowerCase()]}
                        alt={tech}
                        className="course-item-image"
                      />
                    </div>
                  ))}
              </div>
            </div>
            <div>
              <img src={test} className="icon-small" />
              <p className="info-label d-inline ml-5">Fundamentals Exam</p>
            </div>
          </div>
        </section>

        {/* Section 2: Choose your Job Track */}
        {activeIndex !== 2 ? (
          <section className="course-section">
            <h2 className="section-title">
              <h3>
                {activeIndex === 0
                  ? "Mern Full Stack Development"
                  : activeIndex === 1
                  ? "Artificial Intelligence and Machine Learning"
                  : ""}
              </h3>
            </h2>
            <p className="section-description">
              Based on your Fundamentals exam score, you'll be moving to the
              next level.
            </p>

            <div className="job-tracks">
              {activeIndex === 0 || activeIndex === 1 ? (
                <div className="job-track">
                  <div className="track-option">
                    {activeIndex === 0 ? "MERN" : "AI & ML"}
                  </div>
                  <div className="track-details">
                    <div className="info-item">
                      <span className="info-label">Duration:</span>
                      <span>6 Months</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Fresher Salaries:</span>
                      <span>3 LPA - 12 LPA In India</span>
                    </div>
                    <div className="info-item">
                      <span className="check">✓</span>
                      <span>Real-time project</span>
                    </div>
                    <div className="seats-available">
                      <span className="check">✓</span>
                      <span>Seats Available</span>
                    </div>
                    <div></div>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Section 2: Choose Your Activity Track */}
        {activeIndex === 2 ? (
          <section className="course-section">
            <h2 className="section-title">Choose Your Activity Track</h2>
            <p className="section-description">
              Based on your interests and age group, we recommend fun and
              educational activity tracks.
            </p>
            <div className="activity-tracks">
              <div className="activity-track-container">
                <div className="activity-track">
                  <div className="track-option">Arts & Crafts</div>
                  <div className="track-details">
                    <div className="info-item">
                      <span className="info-label">Duration:</span>
                      <span>3 Months</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Age Group:</span>
                      <span>5 - 10 Years</span>
                    </div>
                    <div className="info-item">
                      <span className="check">✓</span>
                      <span>Creative Projects</span>
                    </div>
                    <div className="seats-available">
                      <span className="check">✓</span>
                      <span>Seats Available</span>
                    </div>
                  </div>
                </div>

                <div className="activity-track">
                  <div className="track-option">Robotics & Coding</div>
                  <div className="track-details">
                    <div className="info-item">
                      <span className="info-label">Duration:</span>
                      <span>6 Months</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Age Group:</span>
                      <span>8 - 14 Years</span>
                    </div>
                    <div className="info-item">
                      <span className="check">✓</span>
                      <span>Hands-on Projects</span>
                    </div>
                    <div className="seats-available">
                      <span className="check">✓</span>
                      <span>Seats Available</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Additional activity tracks can go here */}
            </div>
          </section>
        ) : null}

        {/* Section 3: Placement Assistance */}
        {activeIndex === 0 || activeIndex === 1 ? (
          <section className="course-section">
            <h2 className="section-title">Placement Assistance for Your Job</h2>
            <p className="section-description">
              Up to 16 Months from the date of joining
            </p>
            <div className="placement-assistance">
              <h3 className="subsection-title">Free Add-ons:</h3>
              <div className="addons-list">
                {[
                  { name: "Aptitude Training", img: empathy },
                  {
                    name: "Soft Skills Training",
                    img: adaptation,
                  },
                  { name: "Resume Preparation", img: resume },
                  {
                    name: "AI-Powered Mock Interviews",
                    img: artificial,
                  },
                  {
                    name: "Mock Interviews by Tech and HR Panels",
                    img: jobinterview,
                  },
                  {
                    name: "Scheduling Interviews",
                    img: project,
                  },
                  {
                    name: "Access to 300+ Senior Interview Experiences",
                    img: meeting,
                  },
                  {
                    name: "Access to Placement Portal",
                    img: dashboard,
                  },
                  {
                    name: "Mega Offline Placement Drives",
                    img: training,
                  },
                  {
                    name: "Negotiation with companies for higher salaries",
                    img: enterprise,
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="addon-item"
                    style={{
                      display: isMobile ? "block" : "flex",
                    }}
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="addon-icon"
                    />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Section 3: Kids Training Assistance */}
        {activeIndex === 2 ? (
          <section className="course-section">
            <h2 className="section-title">
              Fun Learning and Activities for Kids
            </h2>
            <p className="section-description">
              Engaging and interactive learning experiences for children
            </p>
            <div className="kids-training-assistance">
              <h3 className="subsection-title">Fun Add-ons:</h3>
              <div className="addons-list">
                {[
                  "Creative Arts & Crafts",
                  "Interactive Storytelling",
                  "STEM Activities (Science, Technology, Engineering, Math)",
                  "Robotics & Coding for Kids",
                  "Music and Dance Classes",
                  "Outdoor Sports and Games",
                  "Mindfulness and Yoga for Kids",
                  "Creative Writing Workshops",
                  "Nature Exploration and Environmental Education",
                  "Excursions and Field Trips",
                ].map((item) => (
                  <div key={item} className="addon-item">
                    <span className="check">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {activeIndex !== 2 ? (
          <section class="buy-plan-section">
            <div class="plan-container">
              <h3 class="plan-title">
                <h3>
                  {activeIndex === 0
                    ? "Mern Full Stack Development"
                    : activeIndex === 1
                    ? "Artificial Intelligence and Machine Learning"
                    : activeIndex === 2
                    ? "Junior Tek School Web Development"
                    : ""}
                </h3>
              </h3>
              <p class="plan-price">
                <span class="original-price">&#8377;1,50,000</span>
                <span class="offer-price">&#8377;74,999</span>
              </p>
              <button
                class="cta-button"
                style={{ backgroundColor: "rgb(20,3,60)", width: "60%" }}
                onClick={openModal}
              >
                Buy Now
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
};

export default NewCourse;
