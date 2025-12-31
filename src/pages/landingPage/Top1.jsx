import React from "react";
import land from "../../../assets/img/LandingPage/landboy1.jpg"

export const featureSix = [
  {
    id: 1,
    imageSrc: "/assets/img/home-6/hero/icons/1.svg",
    text: "Over 12 million students",
  },
  {
    id: 2,
    imageSrc: "/assets/img/home-6/hero/icons/2.svg",
    text: "More than 60,000 courses",
  },
  {
    id: 3,
    imageSrc: "/assets/img/home-6/hero/icons/3.svg",
    text: "Learn anything online",
  },
];

import { Link } from "react-router-dom";
export default function Top1() {
  return (
    <section className="masthead -type-5">
      <div className="masthead__bg" style={{ pointerEvents: "none" }}></div>

      <div className="masthead__container">
        <div className="row y-gap-50 items-center">
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="500">
            <div className="masthead__content">
              <div className="text-17 lh-15 text-orange-1 fw-500 mb-10">
                Start learning for free
              </div>
              <h1 className="masthead__title">
                Studies can now be done online much easily
              </h1>
              <p className="mt-5">
                You can access 7900+ different courses from 600
                <br className="lg:d-none" />
                professional trainers for free
              </p>
              <div className="row items-center x-gap-20 y-gap-20 pt-20">
                <div className="col-auto">
                  <Link
                    to="/signup"
                    className="button -md -orange-1 text-white"
                  >
                    Join For Free
                  </Link>
                </div>
                <div className="col-auto">
                  <Link
                    to="/courses-list-6"
                    className="button -md -outline-light-5 text-dark-1"
                  >
                    Find Courses
                  </Link>
                </div>
              </div>

              <div className="row x-gap-20 y-gap-20 items-center pt-60 lg:pt-30">
                {featureSix.map((elm, i) => (
                  <div key={i} className="col-xl-4 col-auto">
                    <div className="text-dark-1">
                      <div className="mr-10">
                        <img src={elm.imageSrc} alt="icon" />
                      </div>
                      <div className="fw-500 lh-11 mt-10">
                        {elm.text.split(" ").slice(0, -1).join()}
                        <br /> {elm.text.split(" ").slice(-1)[0]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-6 " data-aos="fade-up" data-aos-delay="750">
            <div className="masthead__image">
              <img
                src={land}
                // style={{height:"600px"}}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
