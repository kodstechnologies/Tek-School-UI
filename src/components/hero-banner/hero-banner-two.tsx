import Slider from "react-slick";
// internal
import { NavLink } from "react-router-dom";

// slider bg
const slider_bg = [
  '/assets/images/media/coder1.jpg',
  '/assets/images/media/coder2.jpg',
  '/assets/images/media/coder3.jpg'
];
// slider setting
const slider_setting = {
  dots: false,
  arrows: false,
  centerPadding: "0px",
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  fade: true,
  autoplaySpeed: 7000,
};

const HeroBannerTwo = ({ programType = 'cloud' }: { programType?: string }) => {
  const getHeroContent = () => {
      if (programType === 'ai') {
        return {
          title: "Master Artificial Intelligence, Machine Learning & Data Science to excel in tech!",
          subtitle: "Building intelligent solutions with cutting-edge AI technologies"
        };
    } else if (programType === 'web') {
      return {
        title: "Master MERN Stack, Python Full Stack & Java Full Stack to launch your web career!",
        subtitle: "Building full-stack applications with modern web technologies"
      };
    } else {
      return {
        title: "Master Cloud Computing, DevOps, Kubernetes & Cybersecurity to scale your tech career!",
        subtitle: "Building scalable solutions with cutting-edge cloud technologies"
      };
    }
  };

  const content = getHeroContent();

  return (
    <div className="hero-banner-one pt-225 xl-pt-200 lg-pt-150 pb-150 lg-pb-100 position-relative">
      <Slider {...slider_setting} className="hero-slider-one m0">
        {slider_bg.map((bg, i) => (
          <div className="item m0" key={i}>
            <div
              className="hero-img"
              style={{ backgroundImage: `url(${bg})`,filter:"blur(2px)" }}
            ></div>
          </div>
        ))}
      </Slider>
      <div className="container position-relative">
        <div className="row">
          <div className="col-xl-6 col-lg-7 ms-auto">
            <h2 className="hero-heading d-inline-block position-relative wow fadeInUp" style={{fontSize: '3rem'}}>
              {content.title}
            </h2>
            <p
              className="text-xl text-white pt-35 pb-25 wow fadeInUp"
              data-wow-delay="0.1s"
              style={{fontSize: '1.3rem'}}
            >
              {content.subtitle}
            </p>
          </div>
        </div>
      </div>
      <NavLink to="/contact"
        className="more-btn rounded-circle d-flex align-items-center justify-content-center tran3s wow fadeInLeft"
        target="_blank"
      >
        <i className="bi bi-arrow-up-right"></i>
      </NavLink>
    </div>
  );
};

export default HeroBannerTwo;
