import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./FeaturedCoursesCard.css";
import duration from "./LandIcons/duration.jpg";
import lessons from "./LandIcons/lessons.jpg";
import starrating from "./LandIcons/rating.jpg";
import SkillsSlider from "./SkillsSlider";


export default function FeaturedCourseCard({ data }) {
  console.log("🚀 ~ FeaturedCourseCard ~ data:", data)
  const [rating, setRating] = useState([]);

  useEffect(() => {
    const stars = [];
    for (let i = Math.round(data.rating); i >= 1; i--) {
      stars.push("star");
    }
    setRating(stars);
  }, [data.rating]);

  return (
    <div className="col-lg-4 col-md-6 mt-3">
      <div className="course-card" style={{ backgroundColor: "white" }}>
        <div className="pricing">
          <p>₹ {data.paid ? data.discountedPrice : "Free"}</p>
        </div>
        <img className="course-image" src={data.imageSrc} alt="Course" />

        {data.new && (
          <div className="new-badge-container">
            <div className="new-badge">
              <span className="new-text">New</span>
            </div>
          </div>
        )}
        <div className="course-title">
          <Link
            className="course-link"
            // to={`/courses/${data.id}`}
            style={{ textDecoration: "none" }}
          >
            {/* <div
              style={{
                height: "15px",
                width: "2px",
                backgroundColor: "purple",
                display: "inline-block",
                marginRight: "10px",
              }}
            ></div> */}
            <h5 style={{ display: "inline" }}>{data.title}</h5>
          </Link>
        </div>
        {/* <p className="course-description">{data.description}</p> */}
        <ul className="course-features m-2">
          <li className="d-flex align-items-center mb-3">
            {/* <span className="icon me-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
              >
                <path d="M3 4v16c0 .553.447 1 1 1h16c.553 0 1-.447 1-1V4c0-.553-.447-1-1-1H4c-.553 0-1 .447-1 1zm2 0h14v14H5V4zm7 1h2v10h-2V5z" />
              </svg>
            </span> */}
            <img src={lessons} style={{ height: "5%", width: "20%" }} />
            <span>
              <strong>{data.lessonCount}</strong> {data.id <=3 ? "lessons":"sessions" }
            </span>
          </li>
          <li className="d-flex align-items-center mb-3">
            {/* <span className="icon me-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </span> */}
            <img src={duration} style={{ height: "5%", width: "20%" }} />
            <span>{Math.floor(data.duration % 60)} months</span>
          </li>
          <li className="d-flex align-items-center mb-3">
            {/* <span className="icon me-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
              >
                <path d="M12 17.27l4.15 2.18-1.1-4.91L20 9.24l-5.05-.41L12 2 9.05 8.83 4 9.24l3.95 5.3-1.1 4.91L12 17.27z" />
              </svg>
            </span> */}
            <img src={starrating} style={{ height: "8%", width: "25%" }} />
            <span>{data.rating}</span>
          </li>
        </ul>

        <ul className="course-features m-2">
          {/* Other list items */}
          <SkillsSlider content={data.skills} title="Skills Covered" showIcons={true} />
        </ul>

        {/* <div className="course-footer">
          <div className="course-author">
            <img
              className="author-image"
              src={data.authorImageSrc}
              alt="author"
            />
            <div>{data.authorName}</div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
