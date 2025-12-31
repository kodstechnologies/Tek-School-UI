import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import logo from "../../../../assets/img/logo/kodr1.png";
// Import Material UI Icons
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import ReviewIcon from "@mui/icons-material/RateReview"; // Example icon for Reviews
import ContactMailIcon from "@mui/icons-material/ContactMail"; // Example icon for Contact Us
import MenuIcon from "@mui/icons-material/Menu";
import CircularProgressClock from "./CircularColor";

export default function NavHeader5() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [width, setWidth] = useState(window.innerWidth);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    console.log("🚀 ~ useEffect ~ window.innerWidth:", window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  function handleMouseEnter(e) {
    e.target.style.borderBottom = "2px solid rgb(20,3,66)";
    e.target.style.transform = "scale(1.1)";
  }

  function handleMouseLeave(e) {
    e.target.style.borderBottom = "2px solid transparent";
    e.target.style.transform = "scale(1)";
  }

  const handleNavigate = (place) => {
    const element = document.getElementById(place);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Inline styles
  const navLinkStyle = {
    textDecoration: "none",
    padding: "10px 15px",
    transition: "transform 0.3s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
  };

  const dropdownLinkStyle = {
    textDecoration: "none",
    padding: "10px",
    transition: "transform 0.3s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: "14px",
    color: "rgb(20,3,66)",
  };

  return (
    <>
      <header
        style={{
          position: "relative",
          // transform: "translateX(-50%)",
          top: "10vh",
          width: width <= 800 ? "100%" : "",
          left: width <= 800 ? "0" : "0",
          display: "flex",
          maxHeight: "10%",
          // justifyContent: width <= 800 ? "space-between" : "center",
          background: "white",
          color: "rgb(20,3,66)",
          boxShadow:
            scrollPosition > 40 ? "0 8px 15px rgba(0, 0, 0, 0.2)" : "none",
          transition: "all 0.3s ease",
          borderRadius: scrollPosition > 40 ? "15px" : "0",
          padding: "10px 0",
          margin: "0px 0px 0px 0px",
          zIndex: "100",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            maxWidth: "1200px", // Center the content within a max width
            padding: "0 0px", // Balanced padding for better structure
          }}
        >
          {/* Logo Section */}
          <div
            style={{
              flex: "0 0 auto",
              padding: "0px 40px 0px 0px",
            }}
          >
            <Link to="/sample">
              <img
                src={logo}
                alt="logo"
                style={{
                  height: "50px",
                  borderRadius: "10px",
                  padding: "5px",
                }}
              />
            </Link>
          </div>

          {/* Navigation Section with Icons */}
          <nav
            style={{
              flex: "1 1 auto", // Navigation takes up remaining space
              display: "flex",
              justifyContent: width <= 900 ? "end" : "center",
              padding: "15px",
              gap: "40px",
              alignItems: "center",
              fontSize: "16px",
              fontWeight: "500",
              width: "100%",
            }}
          >
            {width > 1200 ? (
              <>
                <Link
                  style={navLinkStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => {
                    handleNavigate("first-section");
                  }}
                >
                  <HomeIcon style={{ fontSize: "24px" }} />
                  <span style={{ fontSize: "12px" }}>Home</span>
                </Link>

                <Link
                  onClick={() => {
                    handleNavigate("second-section");
                  }}
                  style={navLinkStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <InfoIcon style={{ fontSize: "24px" }} />
                  <span style={{ fontSize: "12px" }}>About Us</span>
                </Link>

                <Link
                  onClick={() => {
                    handleNavigate("featured-courses");
                  }}
                  style={navLinkStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <LibraryBooksIcon style={{ fontSize: "24px" }} />
                  <span style={{ fontSize: "12px" }}>Courses</span>
                </Link>

                <Link
                  onClick={() => {
                    handleNavigate("testimonials");
                  }}
                  style={navLinkStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <ReviewIcon style={{ fontSize: "24px" }} />
                  <span style={{ fontSize: "12px" }}>Reviews</span>
                </Link>

                <Link
                  onClick={() => {
                    handleNavigate("registration");
                  }}
                  style={navLinkStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <ContactMailIcon style={{ fontSize: "24px" }} />
                  <span style={{ fontSize: "12px" }}>Contact Us</span>
                </Link>
                <CircularProgressClock />
              </>
            ) : (
              // For smaller screens, show the Menu icon to toggle dropdown
              <div>
                <MenuIcon
                  onClick={toggleDropdown}
                  style={{ fontSize: "30px", cursor: "pointer" }}
                />
                {isDropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50px",
                      right: "10px",
                      background: "white",
                      boxShadow: "0 8px 15px rgba(0, 0, 0, 0.2)",
                      borderRadius: "8px",
                      width: "200px",
                      display: "flex",
                      flexDirection: "column",
                      padding: "10px",
                    }}
                  >
                    <Link
                      onClick={() => {
                        handleNavigate("first-section");
                      }}
                      style={dropdownLinkStyle}
                    >
                      Home
                    </Link>
                    <Link
                      onClick={() => {
                        handleNavigate("second-section");
                      }}
                      style={dropdownLinkStyle}
                    >
                      About Us
                    </Link>
                    <Link
                      onClick={() => {
                        handleNavigate("featured-courses");
                      }}
                      style={dropdownLinkStyle}
                    >
                      Courses
                    </Link>
                    <Link
                      onClick={() => {
                        handleNavigate("testimonials");
                      }}
                      style={dropdownLinkStyle}
                    >
                      Reviews
                    </Link>
                    <Link
                      onClick={() => {
                        handleNavigate("registration");
                      }}
                      style={dropdownLinkStyle}
                    >
                      Contact Us
                    </Link>
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Additional Section */}
          <div
            style={{
              flex: "0 0 auto",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          ></div>
        </div>
      </header>
      <style>
        {`
          /* For smaller screens (below 800px) */
@media (max-width: 800px) {
  .nav-items {
    display: none; /* Hide regular navigation items */
  }
  .menu-icon {
    display: block; /* Show menu icon */
  }
  .dropdown-menu {
    display: none; /* Hide dropdown menu by default */
  }
  .dropdown-menu.open {
    display: block; /* Show dropdown menu when open */
  }
}

          `}
      </style>
    </>
  );
}
