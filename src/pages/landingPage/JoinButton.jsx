export const JoinButton = () => {
  return (
    /* From Uiverse.io by Spacious74 */
    <div className="outer">
      <div className="dot"></div>
      <div className="card1">
        <div className="ray"></div>
        <div className="text">Join Us</div>
        <div>
          📅 Classes start on
          <br />
          <strong>December 30, 2024</strong>
        </div>
        <div className="line topl"></div>
        <div className="line leftl"></div>
        <div className="line bottoml"></div>
        <div className="line rightl"></div>
      </div>

      <style>
        {`
            :root {
              --primary-bg: #0c0d0d;
              --secondary-bg: #444444;
              --dot-color: #fff;
              --dot-shadow: #ffffff;
              --text-gradient: linear-gradient(45deg, #000000 4%, #fff, #000);
              --line-color: #2c2c2c;
              --line-gradient-top: linear-gradient(90deg, #888888 30%, #1d1f1f 70%);
              --line-gradient-left-right: linear-gradient(180deg, #747474 30%, #222424 70%);
            }

            /* Outer container */
.outer {
  width: 300px;
  height: 250px;
  border-radius: 10px;
  padding: 1px;
  background: var(--primary-bg);
  position: relative;
}

.dot {
  width: 5px;
  aspect-ratio: 1;
  position: absolute;
  background-color: var(--dot-color);
  box-shadow: 0 0 10px var(--dot-shadow);
  border-radius: 100px;
  z-index: 2;
  right: 10%;
  top: 10%;
  animation: moveDot 6s linear infinite;
}

@keyframes moveDot {
  0%,
  100% {
    top: 10%;
    right: 10%;
  }
  25% {
    top: 10%;
    right: calc(100% - 35px);
  }
  50% {
    top: calc(100% - 30px);
    right: calc(100% - 35px);
  }
  75% {
    top: calc(100% - 30px);
    right: 10%;
  }
}

.card1 {
  z-index: 1;
  width: 100%;
  height: 100%;
  border-radius: 9px;
  border: solid 1px #202222;
  background: var(--secondary-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-direction: column;
  color: var(--dot-color);
}

.ray {
  width: 220px;
  height: 45px;
  border-radius: 100px;
  position: absolute;
  background-color: #c7c7c7;
  opacity: 0.4;
  box-shadow: 0 0 50px var(--dot-color);
  filter: blur(20px);
  transform-origin: 10%;
  top: 0%;
  left: 0;
  transform: rotate(40deg);
}

.card1 .text {
  font-weight: bolder;
  font-size: 4rem;
  background: var(--text-gradient);
  background-clip: text;
  color: transparent;
}

.line {
  width: 100%;
  height: 1px;
  position: absolute;
  background-color: var(--line-color);
}

.topl {
  top: 10%;
  background: var(--line-gradient-top);
}

.bottoml {
  bottom: 10%;
}

.leftl {
  left: 10%;
  width: 1px;
  height: 100%;
  background: var(--line-gradient-left-right);
}

.rightl {
  right: 10%;
  width: 1px;
  height: 100%;
}
        `}
      </style>
    </div>
  );
};
