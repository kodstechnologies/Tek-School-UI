import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { useMemo } from "react";
import star from "../landingPage/LandingPage/favorite.png";
import hand from "../landingPage/LandingPage/star2.png";

const SkillsSlider = ({ content = [], title = "Items", showIcons = false }) => {
  const uniqueClass = useMemo(
    () => `skills-slider-${Math.random().toString(36).substring(2, 10)}`,
    []
  );

  if (!content || content.length === 0) return null;

  return (
    <div className={`skills-slider ${uniqueClass}`}>
      <h4>
        <img
          src={star}
          style={{ height: "5vh", padding: "0px 10px 0px 0px",display:"inline" }}
          alt="Star"
        />
        {title}
      </h4>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={10}
        slidesPerView={1}
        navigation={{
          nextEl: `.${uniqueClass}-next`,
          prevEl: `.${uniqueClass}-prev`,
        }}
        pagination={{
          clickable: true,
          el: `.${uniqueClass}-pagination`,
        }}
        loop={content.length > 1}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      >
        {content.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="skill-item" style={{ fontSize: "1.2rem" }}>
              <img
                src={hand}
                style={{ height: "3vh", padding: "0px 10px 0px 0px" }}
                alt="Hand"
              />
              {item}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div
        className={`controls ${uniqueClass}`}
        style={{
          height: "20px" /* Or whatever height is appropriate */,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          marginTop: "10px",
        }}
      >
        <button className={`skills-prev ${uniqueClass}-prev`}>◄</button>
        <div
          className={`skills-pagination ${uniqueClass}-pagination w-40`}
        ></div>
        <button className={`skills-next ${uniqueClass}-next`}>►</button>
      </div>
      <style>
        {`
    .skills-slider {
      overflow: hidden;
      width: 100%;
      display: flex;
      flex-direction: column;
    }

    .skills-slider .swiper {
      width: 100%;
      height: auto;
    }

    .skills-slider .skill-item {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px;
      background: #f8f9fa;
      border-radius: 4px;
      text-align: center;
      font-size: 16px;
      min-height: 40px;
    }

    .skills-prev,
    .skills-next {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: #999; /* Grey color for the buttons */
      transition: color 0.3s ease;
    }

    .skills-prev:hover,
    .skills-next:hover {
      color: #666; /* Darker grey on hover */
    }


    .skills-pagination {
      display: flex;
      gap: 8px;
      justify-content:center;
    }

    /* Pagination dots */
    .skills-pagination .swiper-pagination-bullet {
      width: 10px;
      height: 10px;
      background: #ccc; /* Default grey */
      border-radius: 50%;
      opacity: 1;
    }

    .skills-pagination .swiper-pagination-bullet-active {
      background: #555; /* Dark grey for active dot */
      border: 2px solid #777; /* Slightly lighter grey border */
    }

    /* Ensure Swiper styles are not overriding */
    .swiper-pagination-bullet {
      background-color: #ccc !important; /* Enforcing the grey color */
    }

    .swiper-pagination-bullet-active {
      background-color: #555 !important; /* Enforcing the active dot color */
    }
  `}
      </style>
    </div>
  );
};

export default SkillsSlider;
