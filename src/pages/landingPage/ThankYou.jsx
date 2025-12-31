import React, { useEffect, useState } from "react";


const ThankYouModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
      const handleResize = () => setWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        width:"100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          textAlign: "center",
          maxWidth: "300px",
          width: "80%",
          right:"10%"
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>Thank You for Your Interest!</h2>
        <p style={{ marginBottom: "20px" }}>
          We have received your request, and we'll get back to you soon!
        </p>
        <button
          onClick={onClose}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ThankYouModal;
