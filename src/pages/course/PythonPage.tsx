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

import python1 from "../../../public/assets/images/cource/python.jpg";
import python2 from "../../../public/assets/images/cource/python2.jpg";
import python3 from "../../../public/assets/images/cource/python3.jpeg";
import python4 from "../../../public/assets/images/cource/python4.jpg";
import python5 from "../../../public/assets/images/cource/python5.jpg";
import python6 from "../../../public/assets/images/cource/sir2.jpeg";
import TestimonialCarousel from "./TestimonialCarousel";
import ModalForm from "./ModalForm";

function PythonPage() {
  const [expandedSection, setExpandedSection] = useState<number>(0);
  const [showModal, setShowModal] = useState<boolean>(true);

  const curriculumSections = [
    {
      topic: "Python Fundamentals",
      subtopics: [
        "Python Syntax & Data Types",
        "Control Structures & Loops",
        "Functions & Modules",
        "Object-Oriented Programming",
        "Exception Handling",
        "File I/O Operations",
        "Python Standard Library",
      ],
    },
    {
      topic: "Web Development with Django",
      subtopics: [
        "Django Architecture (MVT)",
        "Models & Databases (ORM)",
        "Views & Templates",
        "Forms & Authentication",
        "REST APIs with Django REST Framework",
        "Middleware & Signals",
        "Deployment to Production",
      ],
    },
    {
      topic: "Web Development with Flask",
      subtopics: [
        "Flask Fundamentals",
        "Routing & Views",
        "Templates & Static Files",
        "Database Integration",
        "RESTful APIs with Flask",
        "Authentication & Authorization",
        "Flask Extensions",
      ],
    },
    {
      topic: "Frontend Integration",
      subtopics: [
        "HTML5 & CSS3 Fundamentals",
        "JavaScript ES6+",
        "React.js Basics",
        "Django-React Integration",
        "API Consumption with Axios",
        "State Management",
        "Responsive Design Principles",
      ],
    },
    {
      topic: "Database Technologies",
      subtopics: [
        "PostgreSQL with Python",
        "MongoDB with PyMongo",
        "Database Design Principles",
        "ORM Concepts",
        "Database Migrations",
        "Redis for Caching",
        "SQL vs NoSQL Comparison",
      ],
    },
    {
      topic: "DevOps & Deployment",
      subtopics: [
        "Git & GitHub Workflows",
        "Docker & Containerization",
        "CI/CD Pipelines",
        "AWS/GCP Deployment",
        "Nginx Configuration",
        "Performance Optimization",
        "Monitoring & Logging",
      ],
    },
  ];

  const features = [
    {
      title: "Industry Expert Instructors",
      description:
        "Learn from Python professionals with real-world experience.",
    },
    {
      title: "Project Portfolio",
      description: "Build 5+ portfolio projects including a capstone project.",
    },
    {
      title: "Career Support",
      description:
        "Resume prep, mock interviews, and job placement assistance.",
    },
    {
      title: "Peer Learning Network",
      description: "Join our community of Python developers and learners.",
    },
    {
      title: "Modern Tech Stack",
      description: "Learn Django, Flask, React, and cloud deployment.",
    },
    {
      title: "Certification",
      description: "Earn a recognized certificate upon completion.",
    },
  ];

  const whyLearnPoints = [
    "Python is the #1 language for web development, data science, and automation.",
    "Full stack Python developers earn 20-30% more than backend-only developers.",
    "Django and Flask are among the most popular web frameworks globally.",
    "Python's simplicity makes it ideal for rapid application development.",
    "High demand across startups and Fortune 500 companies alike.",
    "Strong foundation for branching into AI/ML or data science later.",
  ];

  const toggleSection = (index: number) => {
    setExpandedSection(index);
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <div>
      <Wrapper>
        <SEOCom title="Python Full Stack Course" />

        <div className="main-page-wrapper">
          <HeaderOne />
          <ModalForm showModal={showModal} closeModal={closeModal} />
          <main className="overflow-hidden" style={{ paddingTop: "5rem" }}>
            {/* Hero Section */}
            <section className="hero-section">
              <div className="hero-container">
                <div className="hero-content">
                  <h1 className="hero-title">
                    Python Full Stack Course in Bangalore
                  </h1>
                  <p className="hero-description">
                    Master Django, Flask, and modern frontend technologies in
                    our industry-aligned Python Full Stack program with 100%
                    placement support.
                  </p>
                  <button onClick={openModal} className="hero-button">
                    <span className="button-text">Enroll Now</span>
                    <span className="button-hidden">Enroll Now</span>
                  </button>
                </div>

                <div className="hero-image-container">
                  <div className="image-wrapper">
                    <img
                      src={python1}
                      alt="Python Full Stack Course"
                      className="hero-image"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Course Highlights Section */}
            <section className="course-highlights-section">
              <div className="section-background-gradient"></div>
              <div className="section-background-overlay"></div>

              <div className="dots-pattern">
                <div className="dot dot-1"></div>
                <div className="dot dot-2"></div>
                <div className="dot dot-3"></div>
                <div className="dot dot-4"></div>
              </div>

              <div className="section-container">
                <div className="section-header">
                  <h2 className="section-title">
                    <span className="title-highlight">
                      <span className="title-text">Course Highlights</span>
                      <span className="title-underline"></span>
                    </span>
                  </h2>
                  <div className="title-divider"></div>
                  <p className="section-description">
                    Become job-ready by building real applications with Python,
                    Django/Flask, and React while learning industry best
                    practices.
                  </p>
                </div>

                <div className="highlight-box">
                  <div className="highlight-bg-circle top-left"></div>
                  <div className="highlight-bg-circle bottom-right"></div>
                  <div className="highlight-corner top-right"></div>
                  <div className="highlight-corner bottom-left"></div>

                  <div className="highlight-content">
                    <div className="highlight-header">
                      <div className="highlight-icon">
                        <MdOutlineComputer />
                      </div>
                      <h3 className="highlight-title">
                        What is Python Full Stack Development?
                      </h3>
                    </div>

                    <div className="highlight-text">
                      <p>
                        Python Full Stack Development combines backend Python
                        frameworks with modern frontend technologies to build
                        complete web applications.
                      </p>

                      <ul className="highlight-list">
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span>Django/Flask for scalable backends</span>
                        </li>
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span>React.js for interactive frontends</span>
                        </li>
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span>PostgreSQL/MongoDB databases</span>
                        </li>
                        <li className="highlight-list-item">
                          <svg className="list-icon" viewBox="0 0 24 24">
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span>REST API development</span>
                        </li>
                      </ul>

                      <p className="highlight-conclusion">
                        This comprehensive training prepares you for high-demand
                        roles in web development and beyond.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
              <div className="features-container">
                <div className="features-header">
                  <h2 className="features-title">
                    Why Choose Our Python Course?
                  </h2>
                  <div className="features-divider"></div>
                </div>

                <div className="features-content">
                  <div className="features-text">
                    <p className="features-description">
                      Gain hands-on experience building production-ready
                      applications with Python's most popular frameworks and
                      libraries.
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
                        src={python2}
                        alt="Python Course Features"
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
                  <div className="content-column">
                    <h2 className="section-title">
                      Why Learn Python Full Stack?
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

                  <div className="image-column">
                    <div className="image-wrapper">
                      <div className="image-container">
                        <img
                          src={python3}
                          alt="Why Learn Python"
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
                <div className="benefit-card">
                  <div className="card-content">
                    <h2 className="card-title">Our Python Training Approach</h2>
                    <p className="card-description">
                      We focus on practical, project-based learning with Python.
                      Each module includes hands-on labs, code reviews, and
                      real-world projects. Our curriculum covers everything from
                      Python basics to advanced topics like microservices
                      architecture and cloud deployment.
                    </p>
                  </div>
                  <div className="card-image">
                    <img
                      src={python4}
                      alt="Python Training Approach"
                      className="benefit-img"
                    />
                  </div>
                </div>

                <div className="benefit-card reverse-card">
                  <div className="card-image">
                    <img
                      src={python5}
                      alt="Python Career Opportunities"
                      className="benefit-img"
                    />
                  </div>
                  <div className="card-content">
                    <h2 className="card-title">
                      Python Developer Career Paths
                    </h2>
                    <p className="card-description">
                      Python opens doors to roles like Full Stack Developer,
                      Backend Engineer, DevOps Engineer, and Data Engineer. Top
                      companies using Python include Google, Instagram, Spotify,
                      and NASA. Average salaries range from ₹6-25 LPA depending
                      on experience.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Curriculum Section */}
            <section className="curriculum">
              <div className="curriculum__container">
                <header className="curriculum__header">
                  <h2 className="curriculum__title">🚀 Python Curriculum</h2>
                </header>

                <div className="curriculum__wrapper">
                  <aside className="curriculum__sidebar">
                    <h3 className="curriculum__sidebar-title">
                      Python Full Stack Syllabus
                    </h3>
                    <nav className="curriculum__nav">
                      {curriculumSections.map((section, index) => (
                        <button
                          key={index}
                          onClick={() => toggleSection(index)}
                          className={`curriculum__nav-item ${
                            expandedSection === index
                              ? "curriculum__nav-item--active"
                              : ""
                          }`}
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
                <h2 className="trainer-heading">Meet Your Python Trainer</h2>

                <div className="trainer-card">
                  <div className="trainer-details">
                    <p className="trainer-point">
                      10+ years of Python development experience
                    </p>
                    <p className="trainer-point">
                      Contributed to open-source Python projects
                    </p>
                    <p className="trainer-point">
                      Former lead developer at Python-based startups
                    </p>
                    <p className="trainer-point">
                      Certified Python instructor since 2015
                    </p>
                    <p className="trainer-point">
                      Specializes in Django and Flask architectures
                    </p>
                    <p className="trainer-point">
                      Mentored 500+ students into Python careers
                    </p>
                  </div>

                  <div className="trainer-photo">
                    <div className="photo-wrapper">
                      <img
                        src={python6}
                        alt="Python Trainer"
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

export default PythonPage;
