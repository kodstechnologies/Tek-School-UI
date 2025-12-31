import { useState } from "react";
// internal
import { IProject } from "../../types/project-d-t";
import VideoPopup from "../common/video-popup";
import {project_data1} from "../../data/project-data";

import hourglass from "../../../public/assets/img/coursesflow/hourglass.png";
import schedule from "../../../public/assets/img/coursesflow/schedule.png";
import lesson from "../../../public/assets/img/coursesflow/lesson.png";
import LoginModal from "../common/login-modal";
import CustomButton from "../fancy-banner/custom-button";

function FaqProjectItem({ item }: { item: IProject }) {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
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
                      <img src={icon} alt={`icon-${i}`} />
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
    <VideoPopup isVideoOpen={isVideoOpen} setIsVideoOpen={setIsVideoOpen} videoId={item.video_id} />
    {/* video modal end */}
    </>
  );
}

const FaqSectionTwo = ({ programType = 'ai' }: { programType?: string }) => {
  const getProjectItems = () => {
    if (programType === 'web') {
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
          title: '2. Python Full Stack',
          body_title: 'Python Full Stack Development',
          body_icons: [
            '/assets/img/coursesflow/python.png',
            '/assets/img/coursesflow/django.png',
            '/assets/img/coursesflow/flask.png',
            '/assets/img/coursesflow/sql.png',
          ],
          body_desc: 'Master Python full stack development with Django, Flask, and modern web frameworks for building scalable applications.',
          body_subtitle: 'Master Python Stack',
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_lists: [
            'Python – Backend programming language',
            'Flask – Framework for APIs & backend logic',
            'MySQL – Relational database',
            'Django ORM – To work with databases',
            'Testing & Deployment'
          ],
          bg_img: '/assets/img/media/aiapplication.png',
          video_id: 'DPjYyCcw4Po',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 3,
          title: '3. Work on Projects',
          body_title: 'Real-World Projects',
          body_desc: 'Apply your Python full stack skills by working on industry-relevant projects and building your portfolio.',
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
    } else if (programType === 'cloud') {
      return [
        {
          id: 1,
          title: '1. Learn the Basics',
          body_title: 'Cybersecurity Fundamentals',
          body_desc: 'Master the core concepts of cybersecurity including networking, operating systems, cloud fundamentals, and Python for security scripting.',
          body_icons: [
            '/assets/img/coursesflow/sdlc.png',
            '/assets/img/coursesflow/Linux.png',
            '/assets/img/coursesflow/python.png',
            '/assets/img/coursesflow/github.png',
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Learn & Build',
          body_lists: [
            "Software Development Life Cycle",
            "Networking Basics",
            "Python - Sufficient for Cyber Security",
            "Operating System - Linux",
            "Cloud & Server Fundamentals"
          ],
          bg_img: '/assets/img/coursesflow/Cyber-Security.jpg',
          video_id: 'aXFSJTjVjw0',
          isShow: true,
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 2,
          title: '2. Learn the App Security',
          body_title: 'Application Security',
          body_desc: 'Master application security including web security, mobile security, API security, cryptography, and DevSecOps practices.',
          body_icons: [
            '/assets/img/coursesflow/apiSecurity.png',
            '/assets/img/coursesflow/webSecurity.png',
            '/assets/img/coursesflow/cryptography.png',
          ],
          body_subtitle: 'Master App Security',
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_lists: [
            'Web Security',
            'Mobile Security',
            'API Security',
            'Cryptography',
            'DevSecOps Basics'
          ],
          bg_img: '/assets/img/coursesflow/devops-rightside.webp',
          video_id: 'DPjYyCcw4Po',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 3,
          title: '3. Advanced Defence',
          body_title: 'Advanced Security Defense',
          body_desc: 'Master advanced defense strategies including secure deployment, cloud security, container security, security architecture, and incident response.',
          body_icons: [
            '/assets/img/coursesflow/cloudSecurity.png',
            '/assets/img/coursesflow/securityArchitecture.png',
            '/assets/img/coursesflow/kubernates.png',
           
          ],
          body_duration: "6 Months",
          body_timing: "5 days a week",
          body_subtitle: 'Advanced Defense',
          body_lists: [
            'Secure Server & Deployment',
            'Cloud App Security',
            'Container Security',
            'Security Architecture for Apps',
            'Incident Response for Applications'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        },
        {
          id: 4,
          title: '4. Get real Internship',
          body_title: 'Real-World Experience',
          body_desc: 'Gain real-world experience through cybersecurity internships and work on live security projects with industry partners.',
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
            'Apply your knowledge to real projects',
            'Explore the inner workings of the IT sector.',
            'Attend Interviews with guidance & Training',
            'Get experience letter with Cyber Security skills'
          ],
          bg_img: '/assets/img/media/getajob.jpg',
          video_id: 'aXFSJTjVjw0',
          parent: 'accordionOne',
          page: 'home'
        }
      ];
    } else {
      return project_data1.filter((p) => p.page === "home");
    }
  };

  const project_items = getProjectItems();
  return (
    <>
    <div className="faq-section-two position-relative mt-80 lg-mt-100 pb-150 lg-pb-80">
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
      <img src="/assets/images/shape/shape_06.svg" alt="shape" className="lazy-img shapes shape_01" />
      <img src="/assets/images/shape/shape_06.svg" alt="shape" className="lazy-img shapes shape_02" />
    </div>
    <LoginModal/>
    </>
  );
};

export default FaqSectionTwo;
