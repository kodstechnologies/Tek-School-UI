// import { NavLink } from "react-router-dom";
import LoginModal from "../common/login-modal";

const FancyBannerOne = () => {
  return (
    <div className="fancy-banner-one position-relative pt-30 md-pt-20 pb-40 md-pb-20 bg-white">
      <div className="row align-items-center gy-1">
        <div className="col-md-6 text-center">
            <button 
                className="btn-two icon-link wow fadeInUp" 
                data-wow-delay="0.2s" 
                data-bs-toggle="modal" 
                data-bs-target="#loginModal"
            >
              <span>Book a Free Webinar</span>
              <img src="/assets/images/icon/icon_02.svg" alt="icon" className="lazy-img icon ms-2" />
            </button>
        </div>
        <div className="col-md-6">
          <div className="ps-xl-5 ps-md-4 pe-xxl-5 d-flex align-items-center justify-content-between">
            <div>
              <h3 className="fw-bold pt-4">5000+</h3>
              <p className="text-md m0">students joined the Tek School community</p>
            </div>
            <img
              src="/assets/images/assets/screen_01.png"
              alt="screen"
              className="lazy-img screen me-xxl-5"
              style={{filter:"blur(5px)"}}
            />
          </div>
        </div>
      </div>
      <LoginModal/>
    </div>
  );
};

export default FancyBannerOne;
