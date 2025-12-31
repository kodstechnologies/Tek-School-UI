import First from "./First.jsx";
import Second from "./Second.jsx";
import Third from "./Third.jsx";
import Four from "./Four.jsx";
import FeaturedCourses from "../landingPage/FeaturedCourses.jsx";
import  Categories  from "../landingPage/Categories.jsx";
import HowItWorks from "../landingPage/HowItWorks.jsx";
import Pricing from "../landingPage/ComboPage.jsx";
// import NavHeader from "../landingPage/Header.jsx";
import Testimonials from "../landingPage/Testimonials.jsx";
import CountdownRegistration from "../landingPage/Registration.jsx";
import HeaderOne from "../../layout/header/header-one";
import FooterOne from "../../layout/footer/footer-one";


export default function MainSample(){
    return (
      <>
          <HeaderOne />
        <div>

          <div id="first-section">
            <First />
          </div>

          <div id="featured-courses">
            <FeaturedCourses />
          </div>

          {/* Uncomment and wrap Categories and HowItWorks if needed */}
          {/* <div id="categories">
        <Categories />
      </div> */}

          {/* <div id="how-it-works">
        <HowItWorks />
      </div> */}

          <div id="pricing">
            <Pricing />
          </div>

          <div id="second-section">
            <Second />
          </div>

          <div id="third-section">
            <Third />
          </div>

          <div id="four-section">
            <Four />
          </div>

          <div id="testimonials">
            <Testimonials />
          </div>

          <div id="registration">{/* <CountdownRegistration /> */}</div>

          <div id="footer">
            <FooterOne />
          </div>
        </div>
      </>
    );
}