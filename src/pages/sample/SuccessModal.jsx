import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ConfettiExplosion from "react-confetti-explosion";
import "./SuccessModal.css"; // CSS for animation

const SuccessModal = ({ message, onClose,redirectPath }) => {
  console.log("🚀 ~ SuccessModal ~ redirectPath:", redirectPath)
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Show confetti for 2 seconds and then show the modal
  useEffect(() => {
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false); // Stop showing confetti after 2 seconds
      setShowModal(true); // Show the modal after confetti
    }, 1000); // 2-second delay for confetti

    const redirectTimer = setTimeout(() => {
      navigate(`${redirectPath}`); // Navigate to the courses page after 3 seconds
    }, 2000); // 2-second delay before redirect

    return () => {
      clearTimeout(confettiTimer); // Clean up confetti timer
      clearTimeout(redirectTimer); // Clean up redirect timer
    };
  }, [navigate]);

  return (
    <>
      {showConfetti && (
        <div className="confetti-container">
          <ConfettiExplosion
            force={0.6}
            duration={4000}
            particleCount={150}
            floorHeight={window.innerHeight}
            floorWidth={window.innerWidth}
          />
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={onClose}>
          <div className="success-modal animate-popup">
            <h2 className="text-center">{message}</h2>
            <p className="text-center">Redirecting you to courses...</p>
          </div>
        </div>
      )}
    </>
  );
};

export default SuccessModal;
