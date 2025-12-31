import { useState } from "react";
import FooterOne from "../../layout/footer/footer-one";
import SEOCom from "../../components/seo";
import HeaderOne from "../../layout/header/header-one";
import Wrapper from "../../layout/wrapper";
import { FaCheckCircle } from "react-icons/fa";
import { MdCheckCircle, MdExpandMore, MdExpandLess } from "react-icons/md";
// import { FiArrowRight } from "react-icons/fi";
import "./course.css";
import { MdOutlineComputer } from "react-icons/md";

import java1 from "../../../public/assets/images/cource/java1.png";
import java2 from "../../../public/assets/images/cource/java2.jpg";
import java3 from "../../../public/assets/images/cource/java6.jpg";
import java4 from "../../../public/assets/images/cource/java4.jpg";
import java5 from "../../../public/assets/images/cource/java5.jpg";
import java6 from "../../../public/assets/images/cource/sir1.jpeg";
import TestimonialCarousel from "./TestimonialCarousel";
import ModalForm from "./ModalForm";

function JavaPage() {
  const [expandedSection, setExpandedSection] = useState<number>(0);
  const [showModal, setShowModal] = useState<boolean>(true);

  const curriculumSections = [
    {
      topic: "Frontend Development",
      subtopics: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "Bootstrap & Responsive Design",
        "React.js Basics & Advanced Concepts",
        "React Hooks and Router",
        "State Management using Context API/Redux",
        "API Integration using Axios/Fetch",
        "Form Handling & Validation",
        "UI/UX Best Practices",
      ],
    },
    {
      topic: "Core Java",
      subtopics: [
        "Java Basics (Syntax, OOPs Concepts)",
        "Exception Handling",
        "Collections Framework",
        "Multithreading",
        "File I/O",
        "Java 8 Features (Lambda, Streams, Functional Interfaces)",
      ],
    },
    {
      topic: "Advanced Java",
      subtopics: [
        "JDBC",
        "Servlets",
        "JSP",
        "MVC Architecture",
        "Session Management",
        "Web Application Deployment",
      ],
    },
    {
      topic: "Spring & Hibernate",
      subtopics: [
        "Spring Core & Dependency Injection",
        "Spring MVC",
        "Spring Boot",
        "Spring REST API",
        "Spring Security Basics",
        "Hibernate ORM",
        "JPA (Java Persistence API)",
      ],
    },
    {
      topic: "Database",
      subtopics: [
        "MySQL / PostgreSQL",
        "CRUD Operations",
        "Joins, Indexes, Views",
        "Stored Procedures",
        "MongoDB Basics",
      ],
    },
    {
      topic: "Tools & Deployment",
      subtopics: [
        "Git & GitHub",
        "Maven",
        "Postman",
        "Visual Studio Code / Eclipse / IntelliJ",
        "Basic Docker and CI/CD Concepts",
        "Hosting Full Stack App on Cloud (Render/Heroku)",
      ],
    },
  ];

  const features = [
    {
      title: "Industry Professional Led Sessions",
      description: "Get guidance from qualified industry professionals.",
    },
    {
      title: "Project Portfolio",
      description:
        "Start building a job-ready profile with a dynamic project portfolio.",
    },
    {
      title: "Career Assistance",
      description:
        "Prepare for interviews with guidance and opportunities to showcase skills.",
    },
    {
      title: "Dedicated Peer Network",
      description:
        "Build connections with like-minded learners to exchange ideas and experiences.",
    },
    {
      title: "Learn Industry Skills",
      description:
        "Fast-track your upskilling journey with industry skills and personalized guidance.",
    },
    {
      title: "Certification",
      description:
        "Attain your certificate upon course completion to showcase your capabilities.",
    },
  ];

  const whyLearnPoints = [
    "Java is one of the most popular and versatile programming languages with strong community support.",
    "Full stack developers are in high demand for their ability to manage entire projects end-to-end.",
    "You'll learn to develop enterprise-grade applications with Java backend and modern frontend technologies.",
    "Opportunities in top companies and startups for Java-based projects across various industries.",
    "Work with trending technologies like Spring Boot, Hibernate, React, and cloud deployment.",
    "Strong foundation for learning other languages and frameworks due to Java's robust ecosystem.",
  ];

  const toggleSection = (index: number) => {
    setExpandedSection(index);
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <div className="bg-white">
      <Wrapper>
        <SEOCom title="Java Full Stack Course in Bangalore | Tek School" />

        <div className="main-page-wrapper">
          <HeaderOne />
          <ModalForm showModal={showModal} closeModal={closeModal} />
          <main
            className="overflow-hidden"
            style={{
              paddingTop: "5rem",
            }}
          >
            {/* Hero Section */}
            <section className="hero-section">
              <div className="hero-container">
                <div className="hero-content">
                  <h1 className="hero-title">
                    Java Full Stack Course in Bangalore
                  </h1>
                  <p className="hero-description">
                    Join Bangalore's top-rated Java Full Stack training program
                    with real-time projects, internships, and 100% placement
                    assistance
                  </p>
                  <button onClick={openModal} className="hero-button">
                    {/* <span className="button-icon">
                      <FiArrowRight className="icon" />
                    </span> */}
                    <span className="button-text">Enroll Now</span>
                    <span className="button-hidden">Enroll Now</span>
                  </button>
                </div>

                <div className="hero-image-container">
                  <div className="image-wrapper">
                    <img
                      src={java1}
                      alt="Java Full Stack Course in Bangalore"
                      className="hero-image"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Course Highlights Section */}
            <section className="course-highlights-section">
              {/* Background elements */}
              <div className="section-background-gradient"></div>
              <div className="section-background-overlay"></div>

              {/* Animated dots pattern */}
              <div className="dots-pattern">
                <div className="dot dot-1"></div>
                <div className="dot dot-2"></div>
                <div className="dot dot-3"></div>
                <div className="dot dot-4"></div>
              </div>

              <div className="section-container">
                {/* Title and Introduction */}
                <div className="section-header">
                  <h2 className="section-title">
                    <span className="title-highlight">
                      <span className="title-text">Course Highlights</span>
                      <span className="title-underline"></span>
                    </span>
                  </h2>
                  <div className="title-divider"></div>
                  <p className="section-description">
                    Start your journey as a Full Stack Developer by learning
                    cutting-edge technologies, building real-world projects, and
                    gaining hands-on experience.
                  </p>
                </div>

                {/* Highlight Box */}
                <div className="highlight-box">
                  {/* Floating background elements */}
                  <div className="highlight-bg-circle top-left"></div>
                  <div className="highlight-bg-circle bottom-right"></div>

                  {/* Decorative corner accents */}
                  <div className="highlight-corner top-right"></div>
                  <div className="highlight-corner bottom-left"></div>

                  {/* Content */}
                  <div className="highlight-content">
                    <div className="highlight-header">
                      <div className="highlight-icon">
                        {/* <svg className="icon" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z"
                          ></path>
                        </svg> */}

                        <MdOutlineComputer />
                      </div>
                      <h3 className="highlight-title">
                        What is Java Full Stack Development?
                      </h3>
                    </div>

                    <div className="highlight-text">
                      <p>
                        Java Full Stack Development encompasses both front-end
                        (client-side) and back-end (server-side) development
                        using Java and associated technologies. A Full Stack
                        Developer proficient in Java is skilled with:
                      </p>

                      <ul className="highlight-list">
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          <span>
                            HTML, CSS, and JavaScript for interactive UIs
                          </span>
                        </li>
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          <span>Java, Spring Boot for backend systems</span>
                        </li>
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          <span>Hibernate for database operations</span>
                        </li>
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          <span>Modern frameworks like React or Angular</span>
                        </li>
                      </ul>

                      <p className="highlight-conclusion">
                        This holistic skillset empowers you to build end-to-end
                        scalable and dynamic web applications that solve
                        real-world problems.
                      </p>
                    </div>

                    {/* <div className="highlight-footer">
                      <button className="highlight-button">
                        Explore Full Curriculum
                        <svg className="button-icon" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          ></path>
                        </svg>
                      </button>
                    </div> */}
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
              <div className="features-container">
                <div className="features-header">
                  <h2 className="features-title">Why Choose Our Course?</h2>
                  <div className="features-divider"></div>
                </div>

                <div className="features-content">
                  <div className="features-text">
                    <p className="features-description">
                      Start your journey as a developer by mastering Java for
                      backend and modern frameworks for frontend, building
                      full-stack applications with real-world use cases and
                      expert mentorship.
                    </p>

                    <div className="features-grid">
                      {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                          <div className="feature-content">
                            <div className="feature-icon-container">
                              <FaCheckCircle className="feature-icon" />
                            </div>
                            <div>
                              <h4 className="feature-title">{feature.title}</h4>
                              <p className="feature-desc">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="features-image">
                    <div className="image-wrapper">
                      <img
                        src={java2}
                        alt="Java Full Stack Course Features"
                        className="course-image"
                      />
                      <div className="image-backdrop"></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why Learn Section */}
            <section className="why-learn-section">
              <div className="section-container">
                <div className="content-wrapper">
                  {/* Left Column - Content */}
                  <div className="content-column">
                    <h2 className="section-title">
                      Why Learn Java Full Stack at Tek School?
                    </h2>

                    <div className="points-container">
                      {whyLearnPoints.map((point, index) => (
                        <div key={index} className="point-card">
                          <div className="point-icon">
                            <MdCheckCircle className="check-icon" />
                          </div>
                          <p className="point-text">{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - Image */}
                  <div className="image-column">
                    <div className="image-wrapper">
                      <div className="image-container">
                        <img
                          src={java3}
                          alt="Why Learn Java Full Stack"
                          className="feature-image"
                        />
                        <div className="image-overlay" />
                      </div>
                      <div className="decorative-circle" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Benefits Section */}
            <section className="benefits-section">
              <div className="benefits-container">
                {/* First Card */}
                <div className="benefit-card">
                  <div className="card-content">
                    <h2 className="card-title">How we, at Tek School, help you?</h2>
                    <p className="card-description">
                      Our Java Full Stack course bridges theory with practical
                      experience. Learn through live projects, interactive
                      sessions, and expert mentorship. Get career guidance,
                      resume reviews, GitHub project building, and more. Whether
                      fresher or professional, this is your gateway to a
                      development career.
                    </p>
                  </div>
                  <div className="card-image">
                    <img
                      src={java4}
                      alt="Tek School Learning Approach"
                      className="benefit-img"
                    />
                  </div>
                </div>

                {/* Second Card */}
                <div className="benefit-card reverse-card">
                  <div className="card-image">
                    <img
                      src={java5}
                      alt="Java Career Opportunities"
                      className="benefit-img"
                    />
                  </div>
                  <div className="card-content">
                    <h2 className="card-title">
                      Job Opportunities for Java Full Stack Developers
                    </h2>
                    <p className="card-description">
                      Open doors to roles like Full Stack Developer, Java
                      Developer, Backend Developer, and Software Engineer. Top
                      companies hire developers skilled in Spring Boot,
                      Hibernate, React, and database management.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Curriculum Section */}
            <section className="curriculum">
              <div className="curriculum__container">
                <header className="curriculum__header">
                  <h2 className="curriculum__title">
                    🚀 Comprehensive Curriculum
                  </h2>
                </header>

                <div className="curriculum__wrapper">
                  {/* Syllabus Navigation Panel */}
                  <aside className="curriculum__sidebar">
                    <h3 className="curriculum__sidebar-title">
                      Java Full Stack Development Syllabus
                    </h3>
                    <nav className="curriculum__nav">
                      {curriculumSections.map((section, index) => (
                        <button
                          key={index}
                          onClick={() => toggleSection(index)}
                          className={`
                curriculum__nav-item 
                ${
                  expandedSection === index
                    ? "curriculum__nav-item--active"
                    : ""
                }
              `}
                        >
                          <span className="curriculum__nav-text">
                            {section.topic}
                          </span>
                          <span className="curriculum__nav-icon">
                            {expandedSection === index ? (
                              <MdExpandLess />
                            ) : (
                              <MdExpandMore />
                            )}
                          </span>
                        </button>
                      ))}
                    </nav>
                  </aside>

                  {/* Main Content Area */}
                  <main className="curriculum__content">
                    <div className="curriculum__topic-header">
                      <div className="curriculum__topic-icon">
                        <MdCheckCircle className="curriculum__check-icon" />
                      </div>
                      <h3 className="curriculum__topic-title">
                        {curriculumSections[expandedSection].topic}
                      </h3>
                    </div>

                    <div className="curriculum__subtopics">
                      {curriculumSections[expandedSection].subtopics.map(
                        (subtopic, subIndex) => (
                          <div key={subIndex} className="curriculum__subtopic">
                            <span className="curriculum__subtopic-icon">
                              <MdCheckCircle className="curriculum__check-icon--small" />
                            </span>
                            <p className="curriculum__subtopic-text">
                              {subtopic}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </main>
                </div>
              </div>
            </section>

            {/* Trainer Section */}
            <section className="trainer-section">
              <div className="trainer-container">
                <h2 className="trainer-heading">Meet Your Trainer</h2>

                <div className="trainer-card">
                  <div className="trainer-details">
                    <p className="trainer-point">
                      Trainers with 7+ years of real-time development
                      experience.
                    </p>
                    <p className="trainer-point">
                      Mentored over 2000+ students and professionals.
                    </p>
                    <p className="trainer-point">
                      Working professionals from MNCs like TCS, Infosys, IBM,
                      and Capgemini.
                    </p>
                    <p className="trainer-point">
                      Hands-on project-based training approach.
                    </p>
                    <p className="trainer-point">
                      Expert in Java, Spring Boot, React, and DevOps basics.
                    </p>
                    <p className="trainer-point">
                      Helps students with resume preparation, interview
                      training, and placements.
                    </p>
                  </div>

                  <div className="trainer-photo">
                    <div className="photo-wrapper">
                      <img
                        src={java6}
                        alt="Java Full Stack Trainer"
                        className="trainer-image"
                      />
                      <div className="photo-overlay"></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <TestimonialCarousel />
          </main>

          <FooterOne />
        </div>
      </Wrapper>
    </div>
  );
}

export default JavaPage;
