import React, { useRef, useEffect, useState } from "react";
import ThankYouModal from "./ThankYou";
// import DraggableClock from "./DraggableClock";
import { useNavigate } from "react-router-dom";
import EnquiryAnimation from "./RegisterEnquiry";
import { Button } from "react-bootstrap";
import { JoinButton } from "./JoinButton";
import ModalForm from "../sample/BookingModal";

export default function CountdownRegistration() {
  const [timerDays, setTimerDays] = useState("00");
  const [timerHours, setTimerHours] = useState("00");
  const [timerMinutes, setTimerMinutes] = useState("00");
  const [timerSeconds, setTimerSeconds] = useState("00");
  const [isModalOpen, setModalOpen] = useState(false);
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);


  let interval = useRef();
  const setTimer = () => {
    const countdownDate = new Date("Feb 1, 2025 00:00:00").getTime();
    interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (distance < 0) {
        // stop our timer
        clearInterval(interval.current);
      } else {
        // update timer
        setTimerDays(days);
        setTimerHours(hours);
        setTimerMinutes(minutes);
        setTimerSeconds(seconds);
      }
    }, 1000);
  };

  useEffect(() => {
    setTimer();
    return () => {
      clearInterval(interval.current);
    };
  });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleFormSubmit = () => {
    // Show the modal on form submission
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    // Close the modal when the close button is clicked
    setModalOpen(false);
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);
  return (
    <>
      <section
        className="layout-pt-lg"
        style={{ backgroundColor: "rgb(20,3,66)" }}
      >
        <div className="container">
          <div className="row y-gap-10 items-center">
            <div className="col-lg-5 d-flex justify-center flex-column align-items-center">
              {/* <JoinButton/> */}
              <Button
                style={{
                  width: "50%",
                  height: "10vh",
                  borderRadius: "30px",
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  animation: "heartbeat 1.5s ease-in-out infinite",
                }}
                onClick={openModal}
              >
                JOIN US
              </Button>
            </div>

            <div className="col-xl-4 offset-lg-1 col-lg-5 col-md-9">
              <h2 className="text-30 lh-13 text-white">
                Unlock Your Future in Tech! Join Our Upcoming Coding Batch.
              </h2>
              <p className="text-lg text-white mt-10">
                Don't Miss Out! The Next Batch Starts Soon — Secure Your Spot
                Now
              </p>

              <div className="js-countdown">
                <div className="row x-gap-50 y-gap-20 pt-10 lg:pt-10">
                  <div className="col-md-auto col-6">
                    <div className="text-center text-white">
                      <div className="text-45 lh-12 fw-700 js-countdown-days">
                        {timerDays}
                      </div>
                      <div className="mt-5">Days</div>
                    </div>
                  </div>

                  <div className="col-md-auto col-6">
                    <div className="text-center text-white">
                      <div className="text-45 lh-12 fw-700 js-countdown-hours">
                        {timerHours}
                      </div>
                      <div className="mt-5">Hours</div>
                    </div>
                  </div>

                  <div className="col-md-auto col-6">
                    <div className="text-center text-white">
                      <div className="text-45 lh-12 fw-700 js-countdown-minutes">
                        {timerMinutes}
                      </div>
                      <div className="mt-5">Minutes</div>
                    </div>
                  </div>

                  <div className="col-md-auto col-6">
                    <div className="text-center text-white">
                      <div className="text-45 lh-12 fw-700 js-countdown-seconds">
                        {timerSeconds}
                      </div>
                      <div className="mt-5">Seconds</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <DraggableClock
              timerDays={timerDays}
              timerHours={timerHours}
              timerMinutes={timerMinutes}
              timerSeconds={timerSeconds}
            /> */}
          </div>
        </div>
        <ModalForm showModal={showModal} closeModal={closeModal} />
      </section>
      <div className="svg-shape">
        <svg
          width="1925"
          height="261"
          viewBox="0 0 1925 261"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule={"evenodd"}
            d="M1924.67 0L1922.7 7.03707C1911.58 46.7293 1877.25 75.5353 1836.23 79.5878L0 261V0H1924.67Z"
            fill="rgb(20,3,66)"
          />
        </svg>
        <ThankYouModal isOpen={isModalOpen} onClose={handleCloseModal} />
        {/* <style>
          {`
@keyframes gradientFill {
  0% {
    background-image: radial-gradient(
      circle farthest-corner,
      rgba(218, 61, 61, 1) 0%,
      rgba(170, 13, 71, 0.81) 0%
    );
  }
  50% {
    background-image: radial-gradient(
      circle farthest-corner,
      rgba(218, 61, 61, 1) 0%,
      rgba(170, 13, 71, 0.81) 100%
    );
  }
  100% {
    background-image: radial-gradient(
      circle farthest-corner,
      rgba(218, 61, 61, 1) 0%,
      rgba(170, 13, 71, 0.81) 0%
    );
  }
}
            `}
        </style> */}
      </div>
    </>
  );
}
