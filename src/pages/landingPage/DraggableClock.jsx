import React, { useState, useEffect } from "react";
import teamwork from "../../../assets/img/LandingPage/teamwork.png";
import hourglass from "../../../assets/img/LandingPage/hourglass.mp4";
import { useNavigate } from "react-router-dom";

const DraggableClock = ({
  timerDays,
  timerHours,
  timerMinutes,
  timerSeconds,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState({
    x: window.innerWidth - 120,
    y: window.innerHeight - 200,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate=useNavigate();

  // Show modal on mount
  useEffect(() => {
    setIsModalOpen(true);
  }, []);

  const handleMouseDown = (e) => {
    if (isMobile) return;
    const clientX = e.clientX || e.touches[0]?.clientX;
    const clientY = e.clientY || e.touches[0]?.clientY;
    setDragOffset({
      x: clientX - position.x,
      y: clientY - position.y,
    });
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const clientX = e.clientX || e.touches[0]?.clientX;
      const clientY = e.clientY || e.touches[0]?.clientY;
      setPosition({
        x: clientX - dragOffset.x,
        y: clientY - dragOffset.y,
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const handleNavigate = (place) => {
    const element = document.getElementById(place);
    if (element) {
      element.scrollIntoView({ behavior: "smooth",block:"end" });
    }
  };

  const handleNavigateModalClose = (place) => {
    setIsModalOpen(false)
    // const element = document.getElementById(place);
    // if (element) {
    //   element.scrollIntoView({ behavior: "smooth",block:"end" });
    // }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Close the modal by setting state to false
  };

  return (
    <>
      {/* Modal */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              maxWidth: "400px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              position: "relative", // Add relative positioning for close button
            }}
          >
            {/* Close Button */}
            <button
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                height: "15px",
                width: "15px",
                // border: "2px solid grey",
                fontSize: "18px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={() => handleCloseModal()} // Call the close function
            >
              ×
            </button>

            <h2 style={{ color: "#6c63ff" }}>🚀 Unlock Your Potential!</h2>
            <p style={{ fontSize: "16px", lineHeight: "1.5", color: "#333" }}>
              A brand-new learning journey awaits you! Our next batch starts in{" "}
              <strong style={{ color: "#ff6b6b" }}>{timerDays}</strong> days.
              <br />
              Don’t miss the chance to gain new skills, grow your expertise, and
              join a vibrant community of learners.
            </p>
            <button
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                backgroundColor: "#ff6b6b",
                color: "#fff",
                fontSize: "16px",
                fontWeight: "bold",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              }}
              onClick={() => handleCloseModal()}
            >
              Explore
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default DraggableClock;
