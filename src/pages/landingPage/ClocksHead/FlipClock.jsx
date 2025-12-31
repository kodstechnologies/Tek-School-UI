import React, { useRef, useState, useEffect } from "react";

export default function FlipClock() {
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

  // Flip clock effect using CSS transitions
  const flipStyle = {
    display: "inline-block",
    position: "relative",
    width: "40px",
    height: "60px",
    perspective: "1000px",
  };

  const flipCardStyle = {
    position: "absolute",
    width: "100%",
    height: "100%",
    backfaceVisibility: "hidden",
    transformStyle: "preserve-3d",
    transform: "rotateX(180deg)",
    transition: "transform 0.6s ease",
  };

  const flipCardFrontStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "#333",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "30px",
  };

  const flipCardBackStyle = {
    ...flipCardFrontStyle,
    transform: "rotateX(180deg)",
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
      {[
        { value: timerDays, label: "Days" },
        { value: timerHours, label: "Hours" },
        { value: timerMinutes, label: "Minutes" },
        { value: timerSeconds, label: "Seconds" },
      ].map((time, index) => (
        <div key={index} style={flipStyle}>
          <div style={flipCardStyle}>
            <div style={flipCardFrontStyle}>{time.value}</div>
            <div style={flipCardBackStyle}>{time.value}</div>
          </div>
          <div style={{ fontSize: "12px", color: "#bbb", marginTop: "5px" }}>
            {time.label}
          </div>
        </div>
      ))}
    </div>
  );
}
