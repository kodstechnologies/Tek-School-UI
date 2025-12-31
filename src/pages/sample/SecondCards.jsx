import image from "../landingPage/LandingPage/landing4.avif";
import projects from "../landingPage/LandingPage/projectsNew.jpg";

const SecondCards = () => {
  const fontColor = "#0064FA";
  return (
    <div>
      {/* Access to Projects and Certificates */}
      <div className="container my-5">
        <div className="row align-items-center">
          {/* Left Section */}
          <div className="col-md-6 col-12 mb-4">
            <img
              src={projects} // Replace with the actual image path
              alt="Projects and Certificates"
              className="img-fluid rounded-3 zoom-image"
            />
          </div>

          {/* Right Section (Information on Projects & Certificates) */}
          <div className="col-md-6 col-12">
            <div style={{ width: "80%" }}>
              <h3
                style={{
                  fontWeight: "bold",
                  color: fontColor,
                  fontSize: "33px",
                }}
              >
                Project Portfolio & Certification
              </h3>
              <p
                style={{
                  fontSize: "1.2em",
                  lineHeight: "1.8",
                  textAlign: "justify",
                }}
              >
                Showcase your skills with 5 real-world projects and earn
                certificates that validate your expertise. Our platform provides
                hands-on experience with industry-relevant projects, while
                offering certificates that enhance your resume and demonstrate
                your competence in Python, Java, and Full Stack Development.
              </p>
              <ul
                style={{
                  paddingLeft: "20px",
                  gap: "15px",
                  display: "flex",
                  flexDirection: "column",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
              >
                <li>
                  ✅ Work on 5 Real-World Projects to Build Your Portfolio
                </li>
                <li>✅ Earn Industry-Recognized Certificates</li>
                <li>✅ Improve Your Job Prospects with Practical Experience</li>
                <li>✅ Develop a Professional Project Portfolio</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
        .zoom-image {
          transition: transform 0.5s ease-in-out;
          object-fit: cover; /* Ensure the image fits the container without stretching */
        }

        .zoom-image:hover {
          transform: scale(1.06); /* Zoom in the image on hover */
        }
      `}
      </style>
    </div>
  );
};

export default SecondCards;
