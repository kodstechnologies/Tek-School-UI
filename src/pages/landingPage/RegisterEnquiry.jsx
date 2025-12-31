import React, { useState, useEffect } from "react";
import Lottie from "react-lottie";
import enquiryAnimationData from "../landingPage/LandingPage/RegisterAnimation.json"; // Path to your Lottie JSON
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const EnquiryAnimation = ({
  loop = true,
  autoplay = true,
  width = 400, // Default width
  height = 400, // Default height
}) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth); // Track window width
  const navigate=useNavigate()

  // Adjust animation size based on window size
  const calculateDynamicSize = () => {
    if (windowWidth < 600) {
      return { width: "80%", height: 300 }; // Small screens, smaller animation size
    } else if (windowWidth < 1200) {
      return { width: "80%", height: 300 }; // Medium screens, default size
    } else {
      return { width: 350, height: 350 }; // Large screens, larger animation size
    }
  };

  // Set the size dynamically based on the window width
  const { width: dynamicWidth, height: dynamicHeight } = calculateDynamicSize();

  // Update window width on resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lottie animation options
  const options = {
    animationData: enquiryAnimationData,
    loop: loop,
    autoplay: autoplay,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice", // Ensures it fits in the container
    },
  };

  return (
    <div style={{ width: dynamicWidth, height: dynamicHeight ,scale:"1",display:"flex",
    flexDirection:"column",
    alignItems:"center"}}>
      <Lottie options={options} />
      <Button className="mt-2"
      onClick={()=>{navigate('/book-demo')}}
      style={{backgroundImage:" radial-gradient( circle 835px at 12.1% 24%,  rgba(93,133,178,1) 25.7%, rgba(50,73,101,1) 100.2% )",width:"40%",border:"none"}}>
        Join Now !
      </Button>
    </div>
  );
};

export default EnquiryAnimation;
