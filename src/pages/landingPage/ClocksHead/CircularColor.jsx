import React, { useRef, useState, useEffect } from "react";

export default function CircularProgressClock() {
  const [timerDays, setTimerDays] = useState("00");
  const [timerHours, setTimerHours] = useState("00");
  const [timerMinutes, setTimerMinutes] = useState("00");
  const [timerSeconds, setTimerSeconds] = useState("00");

  const interval = useRef();

  const setTimer = () => {
    const countdownDate = new Date("Dec 30, 2024 00:00:00").getTime(); // Define countdownDate here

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

  const progress =
    (new Date().getTime() - new Date("Dec 30, 2024 00:00:00").getTime()) /
    (new Date("Dec 30, 2024 00:00:00").getTime() - new Date().getTime());
  const color =
    progress > 0.75 ? "#FF6347" : progress > 0.5 ? "#FFD700" : "#00FF00";

  return (
    <div
      style={{
        position: "relative",
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        background: "#333",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        style={{ transform: "rotate(-90deg)" }}
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="#ddd"
          strokeWidth="5"
          fill="none"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeDasharray="283"
          strokeDashoffset={283 - 283 * progress}
        />
      </svg>
      <div style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>
        {timerDays}:{timerHours}:{timerMinutes}:{timerSeconds}
      </div>
    </div>
  );
}
