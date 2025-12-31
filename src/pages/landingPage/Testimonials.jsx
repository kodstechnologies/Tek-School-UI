import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectCards } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";

import guy1 from "../landingPage/LandingPage/guy1.jpg";
import guy2 from "../landingPage/LandingPage/guy2.jpg";
import guy3 from "../landingPage/LandingPage/guy3.jpg";
import guy4 from "../landingPage/LandingPage/guy4.jpg";
import guy5 from "../landingPage/LandingPage/guy5.jpg";
import guy6 from "../landingPage/LandingPage/guy6.jpg";
import girl1 from "../landingPage/LandingPage/girl1.jpg";
import girl2 from "../landingPage/LandingPage/girl2.avif";
import girl3 from "../landingPage/LandingPage/girl3.jpg";
import girl4 from "../landingPage/LandingPage/girl4.webp";

export const statictis = [
  {
    id: 1,
    rating: "9/10",
    description: "9/10 users reported better learning outcomes.",
  },
  {
    id: 2,
    rating: "85%",
    description: "85% of students see their course through to completion",
  },
];

export const testimonials = [
  {
    id: 0,
    imageSrc: guy1,
    name: "Aditya ",
    position: "Java Developer",
    comment: "Transformative Experience",
    description: `The Java Full Stack Development course was a game-changer for me. 
        The hands-on projects and expert guidance helped me land a great job as a full-stack developer.`,
  },
  {
    id: 1,
    imageSrc: girl1,
    name: "Tanvi ",
    position: "Software Engineer",
    comment: "Highly Recommend",
    description: `Enrolling in the Python Full Stack Development course was the best decision I made.
        The curriculum is comprehensive, and the mentors are incredibly supportive.`,
  },
  {
    id: 2,
    imageSrc: guy2,
    name: "Nithin ",
    position: "QA Analyst",
    comment: "Exceptional Training",
    description: `The Software Testing course exceeded my expectations. 
        The focus on real-world scenarios and automation tools prepared me for industry challenges.`,
  },
  {
    id: 3,
    imageSrc: guy3,
    name: "Tejasvi ",
    position: "Job Seeker",
    comment: "Great Support",
    description: `The placement assistance was phenomenal! 
        I received personalized guidance and mock interview sessions, which boosted my confidence.`,
  },
  {
    id: 4,
    imageSrc: guy4,
    name: "Rudraansh ",
    position: "Intern",
    comment: "Valuable Experience",
    description: `The internship program offered practical exposure to real-world projects. 
        It was the perfect stepping stone to start my career in tech.`,
  },
  {
    id: 5,
    imageSrc: girl2,
    name: "Jessica",
    position: "Python Developer",
    comment: "Amazing Course",
    description: `The Python Full Stack Development course provided in-depth knowledge and
        hands-on projects that boosted my portfolio and career prospects.`,
  },
  {
    id: 6,
    imageSrc: girl3,
    name: "Madhavi ",
    position: "Automation Tester",
    comment: "Practical and Useful",
    description: `The Software Testing course covered every aspect from manual to automation testing.
        The real-world projects were the best part of the learning experience.`,
  },
  {
    id: 7,
    imageSrc: girl4,
    name: "Devika ",
    position: "HR Coordinator",
    comment: "Excellent Guidance",
    description: `The placement services were outstanding. The resume-building sessions 
        and personalized career advice were instrumental in securing my job.`,
  },
  {
    id: 8,
    imageSrc: guy5,
    name: "Irshaan ",
    position: "Junior Developer",
    comment: "Highly Engaging",
    description: `The Java Full Stack Development course was both engaging and challenging. 
        The instructors were knowledgeable and always ready to help.`,
  },
  {
    id: 9,
    imageSrc: guy6,
    name: "Shourya ",
    position: "Web Developer Intern",
    comment: "Career Booster",
    description: `The internship program gave me hands-on experience with cutting-edge technologies.
        It was an incredible opportunity to learn and grow.`,
  },
];

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [roteteSwiper, setRoteteSwiper] = useState(4);

  const handleSlideChange = (slide) => {
    setRoteteSwiper((1 - slide.activeIndex / 1) * 1);
  };

  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      className="layout-pt-lg"
      style={{
        backgroundColor: "rgb(20,3,66)",
        width: "100%",
        marginBottom: "19vh",
      }}
    >
      <div className="container">
        <div className="row y-gap-20 items-center">
          <div className="col-lg-6 col-md-10">
            <h2 className="text-30 lh-15 text-white">
              What Our Learners Say About Us
            </h2>
            <p className="text-white mt-10">
              Hear from those who have transformed their careers with our
              courses
            </p>
            <div className="row x-gap-50 y-gap-30 pt-60 lg:pt-40 pr-40 md:pr-0">
              {statictis.slice(0, 2).map((elm, i) => (
                <div key={i} className="col-sm-6 text-white">
                  <div className="text-45 lh-11 fw-700">{elm.rating}</div>
                  <div className="mt-10">{elm.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="col-lg-4 col-s-3 offset-lg-1"
            style={{
              width: width < 800 ? "70%" : "",
              // marginLeft:width <800 ? "20px":''
            }}
          >
            <div className="testimonials-slider-2 js-testimonials-slider-2">
              <Swiper
                className="overflow-visible w-[100%] custom-transition"
                // {...setting}
                effect={"cards"}
                grabCursor={true}
                modules={[Navigation, Pagination, EffectCards]}
                pagination={{
                  el: ".pagination-testimonial-6",
                  clickable: true,
                }}
                navigation={{
                  nextEl: ".icon-arrow-right-6",
                  prevEl: ".icon-arrow-left-6",
                }}
                spaceBetween={40}
                slidesPerView={1}
                onSlideChange={handleSlideChange}
                style={{
                  transform: `rotate(${roteteSwiper}deg)`,
                  transition: "1.5s",
                  transformOrigin: "center bottom",
                }}
              >
                {testimonials.map((elm, i) => (
                  <SwiperSlide
                    key={i}
                    // className="swiper-slide scaleOne"
                    style={{
                      width: "100%",
                      // transform: "rotate(90deg)",
                      transform: `scale(1)`,
                    }}
                  >
                    <div
                      className="swiper-slide shadow-2"
                      style={{ width: "100%" }}
                    >
                      <div className="testimonials -type-1">
                        <div className="testimonials__content">
                          <h4 className="testimonials__title">{elm.comment}</h4>
                          <p className="testimonials__text">
                            “{elm.description}”
                          </p>

                          <div className="testimonials-footer">
                            <div className="testimonials-footer__image">
                              <img
                                src={elm.imageSrc}
                                alt="image"
                                style={{
                                  objectFit: "cover",
                                  filter: "blur(2px)",
                                }}
                              />
                            </div>

                            <div className="testimonials-footer__content">
                              <div className="testimonials-footer__title">
                                {elm.name}
                              </div>
                              <div className="testimonials-footer__text">
                                {elm.position}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="d-flex x-gap-15 items-center justify-center pt-30">
                <div className="col-auto">
                  <button className="d-flex items-center text-24 arrow-left-hover text-white js-prev icon-arrow-left-6">
                    <i className="icon icon-arrow-left"></i>
                  </button>
                </div>
                <div className="col-auto">
                  <div className="pagination -arrows text-white js-pagination pagination-testimonial-6 pagination-white-dot"></div>
                </div>
                <div className="col-auto">
                  <button className="d-flex items-center text-24 arrow-right-hover text-white js-next icon-arrow-right-6">
                    <i className="icon icon-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
