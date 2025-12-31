import { NavLink } from 'react-router-dom';
// internal
import FooterSocial from './footer-social';

const FooterOne = () => {
  return (
    <div className="footer-one">
    <div className="container">
      <div className="inner-wrapper">
        <div className="row justify-content-between">
          
          <div className="col-xl-4 col-md-3 footer-intro mb-30">
            <div className="logo">
              <NavLink to="/" className="d-none d-lg-inline-block">
              <img src="/assets/images/logo/teksLogoWhite.png" alt="logo" style={{height:"6vh"}}/>
            </NavLink>
            </div> 
            <p className="text-white lh-sm mb-35"><span className="fw-bold">Where smart learning meets real world success.</span></p>
            {/* social link */}
            <ul className="style-none d-flex align-items-center social-icon">
             <FooterSocial/>
            </ul>
            {/* social link */}
          </div>
          <div className="col-xl-2 col-md-3 col-sm-4 mb-20">

          </div>
          <div className="col-xl-2 col-md-3 col-sm-4 mb-20">
            <h5 className="footer-title">Links</h5>
            <ul className="footer-nav-link style-none">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/cloud-tek">Cloud Tek</NavLink></li>
              <li><NavLink to="/ai-tek">AI Tek</NavLink></li>
              <li><NavLink to="/web-tek">Web Tek</NavLink></li>
              <li><NavLink to="/campus">Campus</NavLink></li>
            </ul>
          </div>
          <div className="col-xl-2 col-md-3 col-sm-4 mb-20">
            <h5 className="footer-title">Company</h5>
            <ul className="footer-nav-link style-none">
              <li><NavLink to="/about-us">About us</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </div>

        </div>
      </div>
    </div>
    <div className="container">
      <div className="bottom-footer">
        <div className="row align-items-center">
          <div className="col-lg-7 order-lg-first mb-15">
            <div className="d-xl-flex align-items-center">
              <ul className="style-none bottom-nav d-flex flex-wrap justify-content-center justify-content-lg-start order-lg-last">
                <li><NavLink to="/policy">Privacy & Terms</NavLink></li>
                <li><NavLink to="#">Cookies</NavLink></li>
                <li><NavLink to="/contact">Contact Us</NavLink></li>
              </ul>
              <div className="copyright me-xl- lg-mt-10 order-lg-first me-2">
                Copyright @{new Date().getFullYear()} Tek School. <span>Powered by </span>
                <span className="fw-bold">Kods.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default FooterOne;