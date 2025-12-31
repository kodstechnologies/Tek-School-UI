import React, { useState, useEffect } from "react";
import img2 from "../../../public/assets/images/cource/student1.jpg";
import "./scroller.css";
import img1 from "../../../public/assets/images/cource/student2.jpg";
import img3 from "../../../public/assets/images/cource/img3.avif";

// Define the structure of a testimonial
interface Testimonial {
  quote: string;
  name: string;
  image: string;
  role?: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Tek School is a great institute with clear guidance and practical projects. It helped me build real skills and gain confidence in development.",
    name: "Sangita Rathi",
    image: img2,
  },
  {
    quote:
      "Thanks to Tek School, I not only gained real, practical skills but also the confidence to kickstart my career in tech. The trainers are supportive, and the hands-on projects made all the difference.",
    name: "Rahul Mehta",
    image: img1,
  },
  {
    quote:
      "Tek School helped me bridge the gap between theory and real-world application. The project-based learning and constant mentor support truly accelerated my growth as a developer.",
    name: "Bhanu Prakash",
    image: img3,
  },
];

const TestimonialCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const length = testimonials.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [length]);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">What Our Students Say</h2>

      <div className="testimonial-slider">
        <div
          className="testimonial-wrapper"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="testimonial-image"
              />
              <div className="testimonial-text">
                <p className="quote">“{testimonial.quote}”</p>
                <p className="name">{testimonial.name}</p>
                {testimonial.role && <p className="role">{testimonial.role}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="testimonial-controls">
        <button onClick={prevSlide} className="nav-button">
          ⬅️
        </button>
        <button onClick={nextSlide} className="nav-button">
          ➡️
        </button>
      </div>

      <div className="testimonial-dots">
        {testimonials.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`dot ${currentIndex === index ? "active" : ""}`}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialCarousel;
