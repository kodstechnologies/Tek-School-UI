import Testimonials from "./Testimonials";
import LearningJourney from "./LearningJourney";
import SkillsOne from "./Skills";
import FeaturedCourses from "./FeaturedCourses";
import GetApp from "./GetApp";
import Top from "./Top";
import Statictis from "./Statistics";
import Categories from "./Categories";
import Top1 from "./Top1";
import HowItWorks from "./HowItWorks";
import Enquiry from "./Enquiry";
import NavHeader from "./Header";

import Achievements from "./Achievements";
import Pricing from "./ComboPage";
import CountdownRegistration from "./Registration";
import Footer from "./Footer";
export default function LandingPage(){
    return (
      <div>
        <NavHeader />
        <div className="content-wrapper  js-content-wrapper overflow-hidden">
          <div id="top">
            <Top />
          </div>
          <div id="top1">
            <Top1 />
          </div>
          <div id="learning-journey">
            <LearningJourney />
          </div>
          <div id="featured-courses">
            <FeaturedCourses />
          </div>
          <div id="categories">
            <Categories />
          </div>
          <div id="how-it-works">
            <HowItWorks />
          </div>
          <div id="combo">
            <Pricing />
          </div>
          <div id="achievements">
            <Achievements />
          </div>
          <div id="statistics">
            <Statictis />
          </div>
          {/* <div id="skills">
            <SkillsOne />
          </div> */}
          <div id="testimonials">
            <Testimonials />
          </div>
          <div id="registration">
            <CountdownRegistration />
          </div>
          <div id="enquiry">
            {/* <Enquiry /> */}
          </div>
          <div id="get-app">
            <GetApp />
          </div>
          <div id="footer">
            <Footer />
          </div>
        </div>
      </div>
    );
}