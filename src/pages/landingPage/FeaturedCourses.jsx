import React from "react";
import FeaturedCourseCard from "./FeaturedCoursesCard";
import { Link } from "react-router-dom";
import java from "./LandIcons/javastack.webp"
import python from "./LandIcons/python1.jpg";
import softwaretesting from "./LandIcons/softwaretesting.jpg";

export const coursesData = [
  {
    id: 1,
    imageSrc: java || "/src/assets/img/LandingPage/javastack.webp",
    authorImageSrc: "/assets/img/general/avatar-1.png",
    title: "Java Full Stack Development",
    rating: 4.5,
    ratingCount: 2300,
    lessonCount: 30,
    duration: 6, // 6 months in seconds
    level: "Intermediate",
    originalPrice: "35,000",
    discountedPrice: "35,000",
    paid: true,
    category: "Programming",
    state: "Popular",
    language: "English",
    authorName: "John Doe",
    viewStatus: "Excellent",
    difficulty: "Challenging",
    desc: "Comprehensive Java course covering core concepts, OOP principles, backend development with Spring Boot, and advanced topics like multithreading and collections.",
    skills: [
      "Object-Oriented Programming",
      "Database Integration (JDBC, JPA)",
      "Web Development",
      "RESTful API Development",
      "Java Virtual Machine Internals",
    ],
  },
  {
    id: 2,
    imageSrc: python || "/src/assets/img/LandingPage/python1.jpg",
    authorImageSrc: "/assets/img/general/avatar-1.png",
    title: "Python Full Stack Development",
    rating: 4.6,
    ratingCount: 3200,
    lessonCount: 36,
    duration: 6, // 6 months in seconds
    level: "Intermediate",
    originalPrice: "35,000",
    discountedPrice: "35,000",
    paid: true,
    category: "Programming",
    state: "Best Seller",
    language: "English",
    authorName: "Jane Smith",
    viewStatus: "Excellent",
    difficulty: "Moderate",
    desc: "Learn Python programming from fundamentals to advanced concepts, including OOP, web development, data handling, and automation techniques.",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Web Development Frameworks",
      "Data Analysis and Visualization",
      "File Handling",
      "Database Interaction",
    ],
  },
  {
    id: 3,
    imageSrc:
      softwaretesting || "/src/assets/img/LandingPage/softwaretesting.jpg",
    authorImageSrc: "/assets/img/general/avatar-1.png",
    title: "Software Testing",
    rating: 4.4,
    ratingCount: 1900,
    lessonCount: 25,
    duration: 6, // 6 months in seconds
    level: "Intermediate",
    originalPrice: "30,000",
    discountedPrice: "30,000",
    paid: true,
    category: "Testing",
    state: "Trending",
    language: "English",
    authorName: "Michael Brown",
    viewStatus: "Good",
    difficulty: "Moderate",
    desc: "Master software testing techniques, including manual and automation testing with Selenium, JIRA, and performance testing with JMeter. Perfect for QA professionals.",
    skills: [
      "API Testing (e.g., Postman, SoapUI)",
      "Behavior-Driven Development",
      "Version Control Systems",
      "Test Management Tools",
      "Security Testing",
    ],
  },
  // {
  //   id: 4,
  //   imageSrc: intern || "/src/assets/img/LandingPage/internship.jpg",
  //   authorImageSrc: "/assets/img/general/avatar-1.png",
  //   title: "Internship Program - Real World Projects",
  //   rating: 4.7,
  //   ratingCount: 1500,
  //   lessonCount: 20,
  //   duration: 4, // 4 months in seconds
  //   level: "Beginner",
  //   originalPrice: 20000,
  //   discountedPrice: 25000,
  //   paid: true,
  //   category: "Career Development",
  //   state: "Popular",
  //   language: "English",
  //   authorName: "Sophia Green",
  //   viewStatus: "Excellent",
  //   difficulty: "Easy",
  //   desc: "Hands-on internship program with real-world projects in programming, testing, and web development. Ideal for career starters and freshers.",
  //   skills: [
  //     "Workplace Etiquette",
  //     "Team Collaboration Tools",
  //     "Networking & Relationship Building",
  //     "Industry-Specific Tools/Software",
  //     "Report Writing and Documentation",
  //   ],
  // },
  // {
  //   id: 5,
  //   imageSrc: placement || "/src/assets/img/LandingPage/placement1.jpg",
  //   authorImageSrc: "/assets/img/general/avatar-1.png",
  //   title: "Placement Training - Ace Your Interviews",
  //   rating: 4.8,
  //   ratingCount: 1800,
  //   lessonCount: 15,
  //   duration: 2, // 2 months in seconds
  //   level: "Beginner",
  //   originalPrice: 10000,
  //   discountedPrice: 15000,
  //   paid: true,
  //   category: "Career Development",
  //   state: "Best Seller",
  //   language: "English",
  //   authorName: "David Lee",
  //   viewStatus: "Excellent",
  //   difficulty: "Easy",
  //   desc: "Comprehensive placement training program focused on mock interviews, soft skills, aptitude tests, and domain-specific questions to ensure job readiness.",
  //   skills: [
  //     "Mock Interviews",
  //     "Communication Skills",
  //     "Domain-specific knowledge",
  //     "Aptitude & Logical Reasoning",
  //     "Resume Building",
  //   ],
  // },
];


export default function FeaturedCourses() {
  return (
    <section className="layout bg-dark-5 mt-4 pb-5">
      <div className="container">
        <div
          className="row items-center justify-content-center"
          data-aos="fade-right"
          data-aos-offset="40"
          data-aos-duration={900}
        >
          <h3 style={{marginTop:"20px"}}>
            Courses :
          </h3>
          {coursesData.slice(0, 5).map((elm, i) => (
            <FeaturedCourseCard key={i} data={elm} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
