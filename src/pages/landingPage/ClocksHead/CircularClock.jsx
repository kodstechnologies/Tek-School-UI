import React, { useRef, useState, useEffect } from "react";
import hourGlass from "../../../../assets/img/LandingPage/hourglass.mp4";
import { useNavigate } from "react-router-dom";
import { HandshakeOutlined } from "@mui/icons-material";

export default function CircularClock() {
  const [timerDays, setTimerDays] = useState("00");
  const [timerHours, setTimerHours] = useState("00");
  const [timerMinutes, setTimerMinutes] = useState("00");
  const [timerSeconds, setTimerSeconds] = useState("00");

  const handleNavigate = (place) => {
    const element = document.getElementById(place);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const interval = useRef();

  const setTimer = () => {
    const countdownDate = new Date("Dec 30, 2024 00:00:00").getTime();
    interval.current = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance < 0) {
        clearInterval(interval.current);
      } else {
        setTimerDays(
          String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0")
        );
        setTimerHours(
          String(
            Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          ).padStart(2, "0")
        );
        setTimerMinutes(
          String(
            Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
          ).padStart(2, "0")
        );
        setTimerSeconds(
          String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0")
        );
      }
    }, 1000);
  };

  useEffect(() => {
    setTimer();
    return () => clearInterval(interval.current);
  }, []);

  return (
    <>
      {/* Desktop View */}
      <div
        style={{
          position: "fixed",
          top: "4vh",
          right: "50px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(100deg, #fc4a1a,#f7b733)",
          color: "#fff",
          padding: "10px 15px",
          borderRadius: "12px",
          fontFamily: "'Roboto', sans-serif",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.5)",
          zIndex: 1000,
          animation: "pulse 1s infinite",
          border: "2px solid #f1d19a",
        }}
        className="desktop-view"
      >
        <div
          style={{
            marginBottom: "6px",
            fontSize: "14px",
            textAlign: "center",
            color: "black",
          }}
        >
          New batch starts in
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
          {[
            { value: timerDays, label: "Days" },
            { value: timerHours, label: "Hrs" },
            { value: timerMinutes, label: "Mins" },
            { value: timerSeconds, label: "Secs" },
          ].map((time, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "white",
                borderRadius: "50%",
                padding: "8px 12px",
                width: "50px",
                height: "50px",
                textAlign: "center",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.4)",
              }}
            >
              <div
                style={{ fontSize: "16px", fontWeight: "bold", color: "black" }}
              >
                {time.value}
              </div>
              <div style={{ fontSize: "10px", color: "black" }}>
                {time.label}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: "12px",
            fontSize: "14px",
            fontWeight: "bold",
            color: "white",
            textAlign: "center",
            padding: "6px 12px",
            background: "rgb(33,44,126)",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => handleNavigate("registration")}
        >
          Limited Seats Available! Enroll Now!
        </div>
      </div>

      <style>
        {`
          @keyframes pulse {
            0% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
            100% {
              transform: scale(1);
            }
          }
.desktop-view {
  display: block !important;
}
.mobile-view {
  display: none !important;
}
@media (max-width: 800px) {
  .desktop-view {
    display: none !important;
  }
  .mobile-view {
    display: block !important;
  }
}

        `}
      </style>
    </>
  );
}
