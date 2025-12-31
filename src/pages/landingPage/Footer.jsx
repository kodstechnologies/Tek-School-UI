import React from "react";
import Links from "../../layout/component/Links";
import FooterLinks from "../../layout/component/FooterLinks";

import { useEffect } from "react";
// import logo from "../../../assets/img/logo/kodr2.png";
// import Socials from "@/components/common/Socials";
// import Socials from "../../../components/common/Socials";

import logo from "../../../assets/img/OnlineCourse/teksLogo.png";

export default function Footer() {
  useEffect(() => {
    const footerElement = document.getElementById("footer");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add the animation class only when footer is in view
          document
            .querySelectorAll(".animated-text .line")
            .forEach((line, index) => {
              line.style.animation = `fadeInLeftBig 3s forwards ${
                index * 0.1
              }s`;
            });
        }
      },
      { threshold: 0.1 }
    );

    // Observe the footer element
    observer.observe(footerElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <footer id="footer" className="footer -type-5 pt-30">
      <div className="container">
        <div className="row pb-20">
          {/* Section 1: Logo and Contact Info */}
          <div className="col-xl-4 col-lg-5 col-md-6">
            <div className="footer-header__logo">
              <img src={logo} alt="logo" style={{ height: "40px" }} />
            </div>

            <div className="mt-30">
              <div className="text-17 text-dark-1">Call Us</div>
              <div className="text-17 lh-1 fw-500 text-purple-1 mt-1 mb-4">
                80 80 187 187
              </div>
            </div>

            <div className="pr-20">
              <div className="lh-17">
                46, 3rd Floor, BEML Layout, Rajarajeshwari Nagar, Bengaluru,
                Karnataka 560098
              </div>
            </div>
          </div>

          <div className="col-xl-1 col-lg-1 col-md-1" style={{ width: "5px" }}>
            {/* Separator Line */}
            <div
              style={{
                width: "2px",
                backgroundColor: "#ddd",
                height: "100%",
              }}
            ></div>
          </div>

          {/* Section 2: Footer Links */}
          <div
            className="col-xl-3 col-lg-4 col-md-5"
            style={{
              margin: "10px 10px 10px 0px",
            }}
          >
            <h5 className="fw-bold mt-2">ABOUT US</h5>
            <div className="fw-bold fs-5 animated-text">
              <span className="line">At </span>
              <span className="line">Tek School, </span>
            </div>
            <p>
              We empower the next generation of tech professionals with hands-on
              education in full-stack development, software testing, and more.
              Our mission is to bridge the gap between education and industry,
              offering internships and placement support to ensure student
              success.
            </p>
          </div>

          <div className="col-xl-1 col-lg-1 col-md-1 ml-40">
            {/* Separator Line */}
            <div
              style={{
                borderLeft: "2px solid #ddd",
                height: "100%",
                width: "10%",
                // margin: "0 0px",
              }}
            ></div>
          </div>

          {/* Section 3: Additional Section (if needed, for example, social media or another piece of info) */}
          <div className="col-xl-3 col-lg-4 col-md-6 align-content-center">
            {/* <Socials/> */}
            <FooterLinks
              allClasses={"text-17 fw-500 text-dark-1 uppercase mb-25"}
            />
          </div>
        </div>

        <div className="py-30 border-top-light">
          <div className="row justify-between items-center y-gap-20">
            <div className="col-auto">
              <div className="footer-footer__copyright d-flex items-center h-100">
                © {new Date().getFullYear()} Tek School. All Right Reserved.
              </div>
            </div>

            <div className="col-auto">
              <div className="d-flex x-gap-20 y-gap-20 items-center flex-wrap">
                <div>
                  <div className="d-flex x-gap-15">
                    <Links />
                  </div>
                </div>

                <div>
                  <a
                    href="#"
                    className="button -md -light-4 px-20 -purple-3 text-purple-1"
                  >
                    <i className="icon-worldwide mr-5"></i>English
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
  @keyframes fadeInLeftBig {
    0% {
      opacity: 0;
      transform: translateX(-100vw); /* Offscreen to the left */
    }
    50% {
      opacity: 0.5; /* Midway, still partially visible */
      transform: translateX(25vw); /* Moving towards original position */
    }
    100% {
      opacity: 1;
      transform: translateX(0); /* End at the original position */
    }
  }

  .animated-text .line {
    display: inline; /* Each line on a separate row */
    opacity: 0;
    transform: translateX(-100vw); /* Start offscreen to the left */
  }

  .animated-text .line:nth-child(1) {
    animation: fadeInLeftBig 3s forwards;
    animation-delay: 0.1s;
  }

  .animated-text .line:nth-child(2) {
    animation: fadeInLeftBig 3s forwards;
    animation-delay: 0.2s;
  }

  `}
      </style>
    </footer>
  );
}
