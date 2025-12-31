import React, { useRef, useState, useEffect } from "react";

export default function ClockHeader() {
  const [timerDays, setTimerDays] = useState("00");
  const [timerHours, setTimerHours] = useState("00");
  const [timerMinutes, setTimerMinutes] = useState("00");
  const [timerSeconds, setTimerSeconds] = useState("00");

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
    <div
      style={{
        display: "flex",
        flexDirection: "column", // Changed to column to stack the text and timer vertically
        gap: "12px", // Added gap between text and timer blocks
        background: "#222",
        color: "#fff",
        padding: "15px 20px",
        borderRadius: "10px",
        fontFamily: "'Roboto', sans-serif",
        boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
        textAlign: "center", // Centers the text and timer blocks
      }}
    >
      {/* Added the line at the top */}
      <div style={{ fontSize: "12px", fontWeight: "bold", color: "#fff",textAlign:'start' }}>
        New batch starts in
      </div>

      <div
        style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center", // Aligns the timer blocks in the center
        }}
      >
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
              padding: "6px 10px",
              background: "#333",
              borderRadius: "6px",
              width: "35px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: "bold" }}>
              {time.value}
            </div>
            <div style={{ fontSize: "10px", color: "#bbb" }}>{time.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
