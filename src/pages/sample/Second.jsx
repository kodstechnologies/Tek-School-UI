import SecondCards from "./SecondCards";
import ThirdCard from "./ThirdCard";
import courses from "../landingPage/LandIcons/coursesNew.png";

const Second = () => {
  const color = "rgba(0,100,250,1)";
  const fontColor = "#0064FA";

  return (
    <>
      <div>
        {/* Header */}
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "10vh" }}
        >
          <div
            style={{
              padding: "4px 20px",
              borderRadius: "50px",
              backgroundColor: color,
              color: "white",
              fontWeight: "bold",
              fontSize: "26px",
              textAlign: "center",
            }}
          >
            Why Choose Our Courses and Internships?
          </div>
        </div>

        {/* Content Section */}
        <div
          className="container text-center my-4"
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: "16px",
            color: "#000",
          }}
        >
          {/* Title */}
          <h3
            style={{
              fontWeight: "bold",
              marginBottom: "20px",
              lineHeight: "2.5rem",
              // wordSpacing: "5px",
            }}
          >
            Transform Your Career with Expert-Led Courses and Industry
            Internships
          </h3>
          {/* Description */}
          <p
            style={{
              fontWeight: "bold",
              maxWidth: "80%",
              fontSize: "1.1em",
              lineHeight: "1.6",
              margin: "0 auto",
              textAlign: "justify",
            }}
          >
            Elevate your career with our comprehensive courses and hands-on
            internships. Our programs are designed to equip you with
            industry-relevant skills and real-world experience. Whether you're
            just starting or looking to advance, our courses, combined with
            internships, offer a pathway to career success in the most in-demand
            industries.
          </p>
        </div>

        {/* Access to Internship and Course Opportunities */}
        <div className="container my-5">
          <div className="row">
            {/* Left Section (Image of Courses & Internships) */}
            <div className="col-md-6 col-12 order-md-2 mb-4">
              <img
                src={courses}
                alt="Courses and Internships"
                className="img-fluid rounded-3 zoom-image"
              />
            </div>

            {/* Right Section (List of Benefits) */}
            <div className="col-md-6 col-12 order-md-1">
              <h3
                style={{
                  fontWeight: "bold",
                  color: fontColor,
                  fontSize: "34px",
                }}
              >
                Courses & Internship Benefits
              </h3>
              <p
                style={{
                  fontSize: "1.2em",
                  lineHeight: "1.8",
                  textAlign: "justify",
                }}
              >
                Get ahead with courses that are crafted by industry experts,
                along with internships that offer practical exposure to
                real-world projects. Our programs provide a unique combination
                of learning and experience that ensures you're fully prepared to
                excel in your career.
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
                <li>✅ Learn from industry-expert instructors</li>
                <li>✅ Hands-on experience with live projects</li>
                <li>✅ Comprehensive placement assistance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <SecondCards />
      <ThirdCard />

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
    </>
  );
};

export default Second;
