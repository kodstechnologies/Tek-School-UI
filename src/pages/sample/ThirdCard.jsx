import image from "../landingPage/LandingPage/landing4.avif";
import placements from "../landingPage/LandingPage/placements.jpg";

const ThirdCard = () => {
  const fontColor = "#0064FA";
  return (
    <div className="container">
      {/* Access to Placement Opportunities */}
      <div className="row align-items-center" style={{ marginTop: "60px" }}>
        {/* Left Section (for mobile, this will come second) */}
        <div
          className="col-md-6 order-md-1 order-2"
          style={{ paddingRight: "5%" }}
        >
          <h3
            style={{ fontWeight: "bold", color: fontColor, fontSize: "34px" }}
          >
            Placement Opportunities
          </h3>
          <p
            style={{
              fontSize: "1.2em",
              lineHeight: "1.8",
              textAlign: "justify",
            }}
          >
            Our platform not only helps you build your skills but also ensures
            you're ready for top placements in leading tech companies. Whether
            you're trained in Python, Java, or Full Stack Development, we
            connect you with organizations looking for skilled professionals. A
            dedicated e-link will be provided to students from the date of
            course completion for job opportunities and career support.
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
            <li>✅ Placement Support with Leading Tech Companies</li>
            <li>✅ Personalized Career Counseling</li>
            <li>✅ Interview Preparation & Job Readiness</li>
            <li>✅ Exclusive e-link access for job opportunities</li>
          </ul>
        </div>
        {/* Right Section (Image of Placement Opportunities) (for mobile, this will come first) */}
        <div className="col-md-6 order-md-2 order-1">
          <img
            src={placements}
            alt="Placement Opportunities"
            className="img-fluid rounded-3 zoom-image"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
      <style>
        {`
        .zoom-image {
          transition: transform 0.5s ease-in-out;
          object-fit: cover;
        }

        .zoom-image:hover {
          transform: scale(1.06); /* Zoom in the image on hover */
        }

        @media (max-width: 768px) {
          .order-md-1 {
            order: 2;
          }
          .order-md-2 {
            order: 1;
          }
        }
        `}
      </style>
    </div>
  );
};

export default ThirdCard;
