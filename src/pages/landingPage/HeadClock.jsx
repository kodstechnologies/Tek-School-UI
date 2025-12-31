import React, { useRef, useState, useEffect } from "react";

export default function HeadClock() {
    
  const [timerDays, setTimerDays] = useState("00");
  const [timerHours, setTimerHours] = useState("00");
  const [timerMinutes, setTimerMinutes] = useState("00");
  const [timerSeconds, setTimerSeconds] = useState("00");

  const interval = useRef();

  const setTimer = () => {
    const countdownDate = new Date("Dec 30, 2024 00:00:00").getTime();
    console.log("🚀 ~ setTimer ~ countdownDate:", countdownDate)
    interval.current = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance < 0) {
        clearInterval(interval.current);
        setTimerDays("00");
        setTimerHours("00");
        setTimerMinutes("00");
        setTimerSeconds("00");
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
    return () => {
      clearInterval(interval.current);
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "5px",
        background: "#f8f9fa",
        padding: "10px 20px",
        borderRadius: "8px",
        boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "rgb(20,3,66)",
          }}
        >
          {timerDays}
        </div>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "500",
            color: "#6c757d",
          }}
        >
          Days
        </div>
      </div>

      <span style={{ fontSize: "14px", color: "#6c757d" }}>:</span>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "rgb(20,3,66)",
          }}
        >
          {timerHours}
        </div>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "500",
            color: "#6c757d",
          }}
        >
          H
        </div>
      </div>

      <span style={{ fontSize: "14px", color: "#6c757d" }}>:</span>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "rgb(20,3,66)",
          }}
        >
          {timerMinutes}
        </div>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "500",
            color: "#6c757d",
          }}
        >
          M
        </div>
      </div>

      <span style={{ fontSize: "14px", color: "#6c757d" }}>:</span>

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "rgb(20,3,66)",
          }}
        >
          {timerSeconds}
        </div>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "500",
            color: "#6c757d",
          }}
        >
          S
        </div>
      </div>
    </div>
  );
}
