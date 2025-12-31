import { useState } from "react";
// internal
import { IProject } from "../../types/project-d-t";
import VideoPopup from "../common/video-popup";
import {project_data} from "../../data/project-data";

import hourglass from "../../../public/assets/img/coursesflow/hourglass.png";
import schedule from "../../../public/assets/img/coursesflow/schedule.png";
import lesson from "../../../public/assets/img/coursesflow/lesson.png";
import LoginModal from "../common/login-modal";
import CustomButton from "../fancy-banner/custom-button";


function FaqProjectItem({ item }: { item: IProject }) {
  // const isMobile = window.innerWidth <= 768; // Adjust breakpoint as needed
  const [isVideoOpen, setIsVideoOpen] = useState <boolean> (false);
  return (
    <>
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className={`accordion-button ${item.isShow ? "" : "collapsed"}`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#collapse-${item.id}`}
            aria-expanded={item.isShow ? "true" : "false"}
            aria-controls={`collapse-${item.id}`}
          >
            {item.title}
          </button>
        </h2>
        <div
          id={`collapse-${item.id}`}
          className={`accordion-collapse collapse ${item.isShow ? "show" : ""}`}
          data-bs-parent={`#${item.parent}`}
        >
          <div className="accordion-body">
            <div className="row">
              <div className="col-lg-6">
                <h6>{item.body_title}</h6>
                <div className="icon-grid">
                  {item.body_icons.map((icon, i) => (
                    <div key={i} className="icon-box">
                      <img 
                        src={icon} 
                        alt={`icon-${i}`} 
                        style={
                          icon.includes('github.png') 
                            ? { transform: 'scale(1.2)' } 
                            : icon.includes('sdlc.png')
                            ? { transform: 'scale(1.8)' }
                            : icon.includes('SpringBoot.png')
                            ? { transform: 'scale(0.8)' }
                            : icon.includes('restApi.png')
                            ? { transform: 'scale(1.1)' }
                            : icon.includes('flask.png')
                            ? { transform: 'scale(1.6)' }
                            : icon.includes('aiml.png')
                            ? { transform: 'scale(1.6)' }
                            : icon.includes('decision.png') || icon.includes('algorithm.png') || icon.includes('HyperTuner.png') || icon.includes('machineLearning.webp')
                            ? { transform: 'scale(1.6)' }
                            : icon.includes('PredictiveModel.png')
                            ? { transform: 'scale(1.6)' }
                            : icon.includes('metrices.png') || icon.includes('model.png')
                            ? { transform: 'scale(1.6)' }
                            : icon.includes('DeepLearning.png')
                            ? { transform: 'scale(1.3)' }
                            : { transform: 'scale(0.9)' }
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className="info-item" style={{alignItems:"center",display:"flex",textAlign:"center"}}>
                <img src={lesson} className="icon-small" />
                <h6 style={{textAlign:"center",margin:0}}>{item.body_subtitle}</h6>
                </div>
                <ul className="style-none pt-20 pb-30">
                  {item.body_lists.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
            <div className="section-content">
                <div className="info-item">
                    <img src={hourglass} className="icon-small" />
                    <span className="info-label">Duration:</span>
                    <span className="info-value">
                        {item.body_duration}
                    </span>
                </div>
                <div className="info-item">
                <img src={schedule} className="icon-small" />
                <span className="info-label">Schedule:</span>
                <span className="info-value">
                    {item.body_timing}
                </span>
            </div>
            </div>
              </div>
              <div className="col-lg-6 d-flex">
                <div
                  className="media-wrapper ms-auto me-auto w-100 d-flex align-items-center justify-content-center position-relative"
                  style={{ backgroundImage: `url(${item.bg_img})` }}
                >
                </div>
              </div>
              
            </div>
            {item.id === 3 ? (
              <section className="buy-plan-section" style={{marginTop:"5vh"}}>
                <CustomButton/>
              </section>
            ) : ""}
          </div>
        </div>
      </div>

      {/* video modal start */}
      <VideoPopup
        isVideoOpen={isVideoOpen}
        setIsVideoOpen={setIsVideoOpen}
        videoId={item.video_id}
      />
      {/* video modal end */}

            <LoginModal/>

    </>
  );
}

const WebKodrContent = ({ programType = 'web' }: { programType?: string }) => {
  const getProjectItems = () => {
    if (programType === 'cloud') {
      return [
        {
          id: 1,
          title: '1. Learn the Basics',
          body_title: 'Cloud Fundamentals',
          body_desc: 'Master the core concepts of cloud computing, including infrastructure, services, and deployment models.',
          body_icons: [
            '/assets/img/coursesflow/sdlc.png',
            '/assets/img/coursesflow/Linux.png',
            '/assets/img/coursesflow/python.png',
            '/assets/img/coursesflow/aws-color.svg',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Learn & Build',
          body_lists: [
            "Software Development Life Cycle",
            "Operating System - Linux",
            "Python - Sufficient for DevOps",
            "Git, Network & Security",
            "Learn Cloud - AWS / Azure"
          ],
          bg_img: '/assets/img/media/fundamentalsweb.jpg',
          video_id: 'aXFSJTjVjw0',
          isShow: true,
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 2,
          title: '2. Learn the Advanced',
          body_title: 'DevOps & Security',
          body_icons: [
            '/assets/img/coursesflow/CICDBlog.webp',
            '/assets/img/coursesflow/kubernates.png',
            '/assets/img/coursesflow/CloudWatch.png',
            '/assets/img/coursesflow/terraform.png',
          ],
          body_desc: 'Master advanced cloud technologies, DevOps practices, and cybersecurity fundamentals.',
          body_subtitle: 'Master Cloud & DevOps',
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_lists: [
            'Docker for Microservices & Containerization',
            'Kubernetes for Container Orchestration',
            'GitHub Actions for CICD Pipelines',
            'Amazon CloudWatch for monitoring',
            'GitOps & Infrastructure as a code (Terraform)'
          ],
          bg_img: '/assets/img/coursesflow/devops-rightside.webp',
          video_id: 'DPjYyCcw4Po',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 3,
          title: '3. Work on Projects',
          body_title: 'Real-World Projects',
          body_desc: 'Apply your cloud and DevOps skills by working on industry-relevant projects and building your portfolio.',
          body_icons: [
            '/assets/img/icons/project.png',
            '/assets/img/icons/certified.png',
            '/assets/img/icons/internship.png',
            '/assets/img/icons/working.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Your Journey',
          body_lists: [
            'Capstone projects',
            'At least 3 Real world projects',
            'Collaborative team projects',
            'Portfolio building projects',
            'Hosted projects with links for resume'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 4,
          title: '4. Get real Internship',
          body_title: 'Industry Experience',
          body_desc: 'Gain real-world experience through internships and work on live cloud projects with industry partners.',
          body_icons: [
            '/assets/img/icons/certified.png',
            '/assets/img/icons/project.png',
            '/assets/img/icons/working.png',
            '/assets/img/icons/internship.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Industry Ready',
          body_lists: [
            'Work along with industry experts',
            'Apply your knowledge to real projects',
            'Explore the inner workings of the IT sector.',
            'Attend Interviews with guidance & Training',
            'Get experience letter with DevOps skills'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        }
      ];
    } else if (programType === 'ai') {
      return [
        {
          id: 1,
          title: '1. Machine Learning Foundation',
          body_title: 'Your Journey',
          body_desc: 'Master the fundamentals of machine learning algorithms, model evaluation, and feature engineering.',
          body_icons: [
            '/assets/img/coursesflow/aiml.png',
            '/assets/img/coursesflow/metrices.png',
            '/assets/img/coursesflow/PredictiveModel.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Industry Ready',
          body_lists: [
            'Supervised learning algorithms',
            'Unsupervised learning techniques',
            'Model evaluation metrics',
            'Practice feature engineering',
            'Build and test predictive models'
          ],
          bg_img: '/assets/img/coursesflow/ml.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 2,
          title: '2. Machine Learning Advanced',
          body_title: 'Advanced ML Techniques',
          body_desc: 'Learn advanced machine learning techniques including ensemble methods, hyperparameter tuning, and production pipelines.',
          body_icons: [
            '/assets/img/coursesflow/decision.png',
            '/assets/img/coursesflow/algorithm.png',
            '/assets/img/coursesflow/HyperTuner.png',
            '/assets/img/coursesflow/machineLearning.webp',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Expert Level',
          body_lists: [
            'Decision trees and ensemble methods',
            'Implement gradient boosting algorithms',
            'Perform hyperparameter tuning',
            'Machine learning pipelines',
            'Fraud detection & recommendation systems'
          ],
          bg_img: '/assets/img/coursesflow/mladvanced.webp',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 3,
          title: '3. AI and Deep Learning',
          body_title: 'Advanced AI Techniques',
          body_desc: 'Master deep learning frameworks, neural networks, and advanced AI techniques for building intelligent systems.',
          body_icons: [
            '/assets/img/coursesflow/DeepLearning.png',
            '/assets/img/coursesflow/Tensorflow.png',
            '/assets/img/coursesflow/pyTorch.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Master Level',
          body_lists: [
            'TensorFlow and PyTorch frameworks',
            'Deep learning architectures',
            'Natural language processing',
            'Computer Vision',
            'Image recognition model'
          ],
          bg_img: '/assets/img/coursesflow/deepLearning.webp',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 4,
          title: '4. Advanced AI and Deployment',
          body_title: 'Production AI Systems',
          body_desc: 'Learn to deploy AI models in production environments using modern frameworks and cloud platforms.',
          body_icons: [
            '/assets/img/coursesflow/generativeAi.jpg',
            '/assets/img/coursesflow/flask.png',
            '/assets/img/icons/project.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Professional Level',
          body_lists: [
            'Generative AI',
            'Reinforcement learning concepts',
            'Deploy ML models using Flask and AWS',
            'End-to-end AI/ML solution project',
            'Upto 3 Capstone Projects'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 5,
          title: '5. Get real Internship',
          body_title: 'Get real Internship',
          body_desc: 'Gain hands-on experience through real AI and Data Science internships with industry partners.',
          body_icons: [
            '/assets/img/icons/project.png',
            '/assets/img/icons/certified.png',
            '/assets/img/icons/internship.png',
            '/assets/img/icons/working.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Industry Ready',
          body_lists: [
            'Work along with industry experts',
            'Execute your knowledge on real projects',
            'Explore the inner workings of the IT sector.',
            'Attend Interviews with guidance & Training',
            'Get experience letter with AI, ML & DS skills'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        }
      ];
    } else if (programType === 'web') {
      return [
        {
          id: 1,
          title: '1. Fundamentals',
          body_title: 'Web Development Fundamentals',
          body_desc: 'Master the core concepts of web development including programming languages, databases, and development tools.',
          body_icons: [
            '/assets/img/coursesflow/sdlc.png',
            '/assets/img/coursesflow/html.png',
            '/assets/img/coursesflow/css.png',
            '/assets/img/coursesflow/github.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Learn & Build',
          body_lists: [
            "Software Development Life Cycle",
            "HTML, CSS and JavaScript",
            "MySQL & APIs using JavaScript",
            "Github & Project Management",
            "Manual Testing & Security"
          ],
          bg_img: '/assets/img/media/fundamentalsweb.png',
          video_id: 'aXFSJTjVjw0',
          isShow: true,
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 2,
          title: '2. MERN Full Stack',
          body_title: 'MERN Stack Development',
          body_icons: [
            '/assets/img/coursesflow/reactjs.svg',
            '/assets/img/coursesflow/nodejs.svg',
            '/assets/img/coursesflow/mongodb.svg',
            '/assets/img/coursesflow/expressJs.svg',
          ],
          body_desc: 'Master the complete MERN stack for building full-stack web applications with modern technologies.',
          body_subtitle: 'Master MERN Stack',
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_lists: [
            'MongoDB – NoSQL database for storing data',
            'Express.js – Backend framework for APIs',
            'React.js – Frontend UI development',
            'Node.js – Runtime for JavaScript server-side',
            'Testing & Deployment'
          ],
          bg_img: '/assets/img/media/designWebsite.png',
          video_id: 'DPjYyCcw4Po',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 3,
          title: '3. Projects',
          body_title: 'Real-World Projects',
          body_desc: 'Apply your MERN stack skills by working on industry-relevant projects and building your portfolio.',
          body_icons: [
            '/assets/img/icons/project.png',
            '/assets/img/icons/certified.png',
            '/assets/img/icons/internship.png',
            '/assets/img/icons/working.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Your Journey',
          body_lists: [
            'Capstone projects',
            'At least 3 Real world projects',
            'Collaborative team projects',
            'Portfolio building projects',
            'Hosted projects with links for resume'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 4,
          title: '4. Get Real Internship',
          body_title: 'Real-World Experience',
          body_desc: 'Work along with industry experts, execute your knowledge on real projects, and explore the inner workings of the IT sector.',
          body_icons: [
            '/assets/img/icons/project.png',
            '/assets/img/icons/certified.png',
            '/assets/img/icons/internship.png',
            '/assets/img/icons/working.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Get Real Internship',
          body_lists: [
            'Work along with industry experts',
            'Execute your knowledge on real projects',
            'Explore the inner workings of the IT sector.',
            'Attend Interviews with guidance & Training',
            'Get experience letter with Full Stack skills'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        }
      ];
    } else if (programType === 'java') {
      return [
        {
          id: 1,
          title: '1. Java Fundamentals',
          body_title: 'Java Programming Foundation',
          body_desc: 'Master the core concepts of Java programming, object-oriented programming, and essential development tools.',
          body_icons: [
            '/assets/img/coursesflow/sdlc.png',
            '/assets/img/coursesflow/java.png',
            '/assets/img/coursesflow/sql.png',
            '/assets/img/coursesflow/github.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Learn & Build',
          body_lists: [
            "Software Development Life Cycle",
            "Java Programming & OOP Concepts",
            "MySQL Database & JDBC",
            "Git & Project Management",
            "Unit Testing with JUnit"
          ],
          bg_img: '/assets/img/media/fundamentalsweb.png',
          video_id: 'aXFSJTjVjw0',
          isShow: true,
          parent: 'accordionJava',
          page: 'home'
        },
        {
          id: 2,
          title: '2. Java Full Stack',
          body_title: 'Java Full Stack with SpringBoot',
          body_icons: [
            '/assets/img/coursesflow/SpringBoot.png',
            '/assets/img/coursesflow/reactjs.svg',
            '/assets/img/coursesflow/sql.png',
            '/assets/img/coursesflow/restApi.png',
          ],
          body_desc: 'Master Spring Boot for backend development and React.js for frontend to build complete full-stack applications.',
          body_subtitle: 'Master Spring Boot Stack',
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_lists: [
            'Spring Boot – Enterprise Java framework',
            'Spring Security – Authentication & Authorization',
            'Spring Data JPA – Database operations',
            'React.js – Frontend UI development',
            'RESTful APIs & Microservices'
          ],
          bg_img: '/assets/img/coursesflow/javaright.png',
          video_id: 'DPjYyCcw4Po',
          parent: 'accordionJava',
          page: 'home'
        },
        {
          id: 3,
          title: '3. Enterprise Projects',
          body_title: 'Real-World Enterprise Projects',
          body_desc: 'Apply your Java Spring Boot skills by working on enterprise-level projects and building your professional portfolio.',
          body_icons: [
            '/assets/img/icons/project.png',
            '/assets/img/icons/certified.png',
            '/assets/img/icons/internship.png',
            '/assets/img/icons/working.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Your Journey',
          body_lists: [
            'Enterprise-level capstone projects',
            'At least 3 Real world Java projects',
            'Microservices architecture projects',
            'Portfolio building with Spring Boot',
            'Deployed projects with cloud hosting'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionJava',
          page: 'home'
        },
        {
          id: 4,
          title: '4. Get Real Internship',
          body_title: 'Real-World Experience',
          body_desc: 'Work along with industry experts, execute your knowledge on real projects, and explore the inner workings of the IT sector.',
          body_icons: [
            '/assets/img/icons/project.png',
            '/assets/img/icons/certified.png',
            '/assets/img/icons/internship.png',
            '/assets/img/icons/working.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Get Real Internship',
          body_lists: [
            'Work along with industry experts',
            'Execute your knowledge on real projects',
            'Explore the inner workings of the IT sector.',
            'Attend Interviews with guidance & Training',
            'Get experience letter with Full Stack skills'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionJava',
          page: 'home'
        }
      ];
    } else {
      return project_data.filter((p) => p.page === "home");
    }
  };

  const project_items = getProjectItems();
  
  // If it's Java program type, return just the accordion items without the wrapper
  if (programType === 'java') {
    return (
      <>
        {project_items.map((p, i) => (
          <FaqProjectItem key={i} item={p} />
        ))}
      </>
    );
  }
  
  return (
    <>
      <div className="faq-section-two position-relative mt-8  0 lg-mt-100 pb-150 lg-pb-80">
        <div className="container">
          <div className="position-relative">

            <div className="row">
              <div className="col-12">
                <div
                  className="accordion accordion-style-two mt-15"
                  id="accordionOne"
                >
                  {project_items.map((p, i) => (
                    <FaqProjectItem key={i} item={p} />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
        <img
          src="/assets/images/shape/shape_06.svg"
          alt="shape"
          className="lazy-img shapes shape_01"
        />
        <img
          src="/assets/images/shape/shape_06.svg"
          alt="shape"
          className="lazy-img shapes shape_02"
        />
      </div>
    </>
  );
};

export default WebKodrContent;
