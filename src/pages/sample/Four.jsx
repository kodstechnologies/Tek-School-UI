import React from "react";

const Four = () => {
  // Define color constants
  const COLORS = {
    background: "#000",
    text: "#fff",
    stepTitle: "white",
    supportText: "white",
    tick: "#00b050",
    statCardBackground: "#121212",
    statCardBorder: "#333",
    buttonBackground: "#00b050",
    buttonHoverBackground: "#008c40",
  };

  return (
    <div
      style={{
        padding: "3rem",
        backgroundColor: COLORS.background,
        color: COLORS.text,
        display: "flex",
        flexDirection: "column", // Ensure the layout stays flexible
      }}
      className="col-xl-12"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: "0.5rem",
        }}
      >
        <h2
          style={{
            color: COLORS.stepTitle,
            marginBottom: "0.5rem",
            backgroundColor: "red",
            width: "fit-content",
            padding: "2px 10px",
            borderRadius: "20px",
          }}
        >
          Career Services
        </h2>
        <p
          style={{
            color: COLORS.supportText,
            fontSize: "1.2rem",
            backgroundColor: "green",
            padding: "5px 10px",
            borderRadius: "20px",
            fontWeight: "bold",
          }}
        >
          Get complete career guidance from our dedicated placement team
        </p>
        <h2
          style={{
            fontSize: "2.2rem",
          }}
        >
          Achieve Your Dream Role in Full Stack Development
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexWrap: "wrap",
          flex: 1, // Allow this section to take up available space
          minHeight: "0", // Prevent this section from overflowing
        }}
      >
        {/* Features List */}
        <div
          style={{
            margin: "60px 80px 0px 0px",
            flex: "1 1 45%", // Makes it responsive
            maxWidth: "550px",
          }}
          className="col-xl-6 col-md-6 col-s-12"
        >
          <ul
            style={{
              listStyleType: "none",
              padding: 0,
            }}
          >
            {[
              "Hands-on training in Java & Python projects",
              "Master problem-solving and data structures",
              "Build an optimized and professional portfolio",
              "Gain expertise in industry-standard languages and technologies",
              "Ace coding interviews with in-depth mock sessions",
              "Work with real-world team collaboration tools",
              "Understand deployment and cloud services",
            ].map((item, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "1rem",
                  fontSize: "1.2rem",
                  display: "flex",
                  alignItems: "center",
                  fontWeight: "bold",
                }}
              >
                <span
                  style={{
                    color: COLORS.tick,
                    marginRight: "0.5rem",
                  }}
                >
                  ✔
                </span>
                {item}
              </li>
            ))}
          </ul>
          {/* Button
          <button
            style={{
              backgroundColor: COLORS.buttonBackground,
              color: COLORS.text,
              padding: "0.8rem 1.5rem",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "1rem",
              marginTop: "2rem",
              textAlign: "center",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = COLORS.buttonHoverBackground)
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = COLORS.buttonBackground)
            }
          >
            View Placement Report
          </button> */}
        </div>

        {/* Stats Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1rem",
            width: "100%",
            maxWidth: "600px",
            flex: "1 1 45%", // Makes it responsive
          }}
          className="col-xl-6 col-md-6 col-s-12"
        >
          <div style={{ gap: "10px" }}>
            {[
              { title: "Job Assistance Guarantee", value: "100%" },
              { title: "Highest Salary", value: "₹40 LPA+" },
              { title: "Average Salary", value: "₹8-10 LPA+" },
            ].map((stat, index) => (
              <div
                key={index}
                style={{
                  height: "30%",
                  width: "80%",
                  backgroundColor: COLORS.statCardBackground,
                  padding: "1rem",
                  borderRadius: "8px",
                  textAlign: "center",
                  border: `1px solid ${COLORS.statCardBorder}`,
                  margin: "20px 0px 0px 0px",
                }}
              >
                <h3
                  style={{
                    fontSize: "1rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.title}
                </h3>
                <p
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: COLORS.supportText,
                  }}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
          <div style={{ margin: "80px 0px 0px 0px" }}>
            {[
              { title: "Students Placed", value: "1,20,000+" },
              { title: "Hiring Partners", value: "300+" },
            ].map((stat, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: COLORS.statCardBackground,
                  padding: "1rem",
                  borderRadius: "8px",
                  textAlign: "center",
                  border: `1px solid ${COLORS.statCardBorder}`,
                  margin: "40px 0px 0px 0px",
                  height: "30%",
                  width: "90%",
                }}
              >
                <h3
                  style={{
                    fontSize: "1rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.title}
                </h3>
                <p
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: COLORS.supportText,
                  }}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Four;
