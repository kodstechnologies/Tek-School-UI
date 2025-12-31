const Third = () => {
  // Centralized color object
  const colors = {
    header: "rgba(0,100,250,1)", // Blue for the header section
    gradient: "white", // Background gradient color
    highlightBackground: "#FFF5D6", // Yellowish background for highlighted text
    highlightText: "rgb(133,100,4)", // Text color for the highlight box
    titleBlue: "#0064FA", // Blue for main title
    subtitleGreen: "#00B853", // Green for the subtitle
    iconYellow: "#FACC15", // Yellow color for the ℹ️ icon
    bodyText: "#000", // General body text color
    white: "white", // White text color
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "40px 20px",
        background: colors.gradient,
        fontFamily: "Arial, sans-serif",
        color: colors.bodyText,
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <p
          style={{
            backgroundColor: colors.header,
            borderRadius: "20px",
            display: "inline-block",
            padding: "8px 16px",
            color: colors.white,
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Experience Full-Stack Development & Software Testing in Demo Classes
        </p>
      </div>

      {/* Content */}
      <div
        style={{
          textAlign: "center",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* Main Title */}
        <h2
          style={{
            color: colors.titleBlue,
            fontWeight: "bold",
            fontSize: "36px", // Largest font for the main title
            marginBottom: "16px",
            transition: "all 0.3s ease-in-out",
          }}
        >
          The Best all-in-one Full-Stack Development Platform...
        </h2>

        {/* Subtitle */}
        <h3
          style={{
            color: colors.subtitleGreen,
            fontWeight: "bold",
            fontSize: "32px", // Slightly smaller than the main heading
            marginBottom: "16px",
            transition: "all 0.3s ease-in-out",
          }}
        >
          Join Our Offline Demo Classes in Full-Stack Development, Testing, and
          More.
        </h3>

        <p style={{ fontSize: "1em", lineHeight: "1.5", marginBottom: "24px" }}>
          Join our offline demo classes to experience Full-Stack Development,
          Software Testing, and more. Learn from experts and enhance your skills
          with hands-on projects.
        </p>
      </div>

      {/* Highlighted Section */}
      <div
        style={{
          backgroundColor: colors.highlightBackground,
          padding: "20px",
          margin: "0 auto",
          maxWidth: "900px",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          textAlign: "left",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            color: colors.iconYellow,
          }}
        >
          ℹ️
        </div>
        <p
          style={{
            color: colors.highlightText,
            fontSize: "1em",
            margin: 0,
            lineHeight: "1.5",
            textAlign: "left",
          }}
        >
          "Our demo classes give you a taste of the core aspects of Full-Stack
          Development in Python & Java, Software Testing, and more. Get hands-on
          experience, explore career paths, and get ready for the future with
          valuable knowledge directly from industry experts."
        </p>
      </div>

      {/* Media Queries for Responsiveness */}
      <style>
        {`
        @media (max-width: 768px) {
          h2 {
            font-size: 28px;
          }

          h3 {
            font-size: 24px;
          }

          p {
            font-size: 0.9em;
          }

          .container {
            padding: 20px;
          }

          .highlight-section {
            flex-direction: column;
            align-items: flex-start;
          }

          .highlight-section > p {
            text-align: left;
          }
        }
        `}
      </style>
    </div>
  );
};

export default Third;
