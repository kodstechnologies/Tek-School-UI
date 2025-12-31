// import { NavLink } from "react-router-dom";
// internal
// import service_data from "../../data/service-data";
import mission from "../../../public/assets/img/icons/mission.png";
import vision from "../../../public/assets/img/icons/vision.png";
import highlights from "../../../public/assets/img/icons/highlights.png";


const BlockFeatureTwelve1 = () => {
  return (
    <div className="block-feature-twelve position-relative pt-130 lg-pt-80 pb-180 lg-pb-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-11">
            <div className="title-one mb-40 lg-mb-20">
              <h2 className="color-deep">
                Tek Campus at School:
              </h2>
            </div>
          </div>
        </div>
        <div className="row gx-xl-5">
            <div key="mission" className="col-lg-4 d-flex mt-40 md-mt-20">
              <div className="card-style-two bg-white vstack tran3s w-100">
                <img src={mission} alt="icon" className="lazy-img icon2 me-auto"/>
                <h4 className="fw-bold mt-50 mb-25">Tek Campus's Mission</h4>
                <p className="mb-20">
                  Early-Stage Coding Education for young learners at your school.
                </p>
              </div>
            </div>
                      <div className="col-lg-8 d-flex mt-40 md-mt-20">
            <div className="card-style-eighteen position-relative">
              <div className="row h-100">
                <div className="col-lg-7 order-lg-last">
                  <div className="pt-45">
                    <div className="icon rounded-circle d-flex align-items-center justify-content-center">
                      <img src="/assets/images/icon/icon_97.svg" alt="icon" className="lazy-img" />
                    </div>
                    <blockquote>
                      Tek Campus at School – Empowering Young Minds with Future-Ready Skills!
                    </blockquote>
                  </div>
                </div>
                <div className="col-lg-5 d-flex align-items-end justify-content-center order-lg-first">
                  <img
                    src="/assets/img/icons/school.jpg"
                    alt="man-img"
                    className="lazy-img"
                    style={{marginBottom:"30%",borderRadius:"50px"}}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-8 d-flex mt-40 md-mt-20">
            <div className="card-style-nineteen">
              <div className="row">
                <div className="col-lg-12">
                <img src={highlights} alt="icon" className="lazy-img icon2 me-auto" style={{height:"10vh",margin:"2vh"}}/>
                <ul className="text-md mt-30 lg-mt-20 mb-35">
                  <li><strong>Coding Fundamentals:</strong> Basics of programming with an interactive curriculum.</li>
                  <li><strong>Grade-Based Learning:</strong> Age-appropriate coding modules.</li>
                  <li><strong>AI-Based Learning:</strong> Smart interactive coding lessons.</li>
                  <li><strong>Mini Project Development:</strong> Hands-on projects for better understanding.</li>
                </ul>
                </div>
              </div>
            </div>
          </div>
          <div key="vision" className="col-lg-4 d-flex mt-40 md-mt-20">
              <div className="card-style-two bg-white vstack tran3s w-100">
                <img src={vision} alt="icon" className="lazy-img icon2 me-auto"/>
                <h4 className="fw-bold mt-50 mb-25">Tek Campus's Vision</h4>
                <p className="mb-20">
                  Empowering young minds with future-ready coding and technology skills.
                </p>
              </div>
            </div>
        </div>
      </div>
      <img src="/assets/images/shape/shape_45.svg" alt="shape" className="lazy-img shapes shape_01" />
    </div>
  );
};

export default BlockFeatureTwelve1;
