import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./FailureModal.css";

const FailureModal = ({
  errorMessage = "Already Applied",
  redirectPath = "/landing",
  onClose,
}) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Automatically show modal and redirect after 3 seconds
    const redirectTimer = setTimeout(() => {
      navigate(redirectPath);
      if (onClose) onClose(); // Trigger the onClose callback, if provided
    }, 3000);

    setShowModal(true);

    return () => clearTimeout(redirectTimer); // Clean up timer on unmount
  }, [navigate, redirectPath, onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      {showModal && (
        <div className="failure-modal animate-slide-down">
          <div className="icon-container">
            <div className="already-applied-icon">🚫</div>
          </div>
          <h2 className="error-message">{errorMessage}</h2>
          <p className="error-description">
            You have already applied with this email.
          </p>
          <small className="redirect-message">
            Redirecting to Home page...
          </small>
        </div>
      )}
    </div>
  );
};

export default FailureModal;
