import React, { useState, useEffect } from "react";
import { createBooking } from "../../../api/demo.js";
import SuccessModal from "../home/SuccessModal.jsx";
import FailureModal from "../home/FailureModal.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import ValidationModal from "./ValidationModal.jsx";

const BookingPage = ({ selectedcourse }) => {
  const location = useLocation();
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");

  // Hardcoded courses list or you can fetch dynamically if needed
  const [courses, setCourses] = useState([
    "Java Full Stack Development",
    "Python Full Stack Development",
    "Software Testing",
    "Internship Program - Real World Projects",
    "Placement Training - Ace Your Interviews",
  ]);

  const [formData, setFormData] = useState({
    course: selectedcourse || "", // Initialize with selectedcourse prop
    name: "",
    email: location.state?.email || "",
    phone: location.state?.phone || "",
    currentStatus: "",
  });
  console.log(location.state?.email);
  console.log(location.state?.phone);
  const navigate = useNavigate();

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState(false);

  // If you need to fetch course names from an API, you can uncomment the useEffect.
  // useEffect(() => {
  //   const fetchCourses = async () => {
  //     try {
  //       const { data } = await fetchAllcourses();
  //       setCourses(data || []);
  //     } catch (error) {
  //       console.error("Error fetching courses:", error.message);
  //     }
  //   };
  //   fetchCourses();
  // }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation (ensure fields are filled)
    if (
      !formData.course ||
      !formData.name ||
      !formData.email ||
      !formData.phone
    ) {
      setValidationMessage("Please fill in all fields.");
      setShowValidationModal(true); // Show the validation modal
      return;
    }

    try {
      const response = await createBooking(formData);
      if (response.success) {
        setShowSuccessModal(true);
        setTimeout(() => setShowSuccessModal(false), 3000);
      } else {
        setShowFailureModal(true);
        setTimeout(() => setShowFailureModal(false), 3000);
      }
    } catch (error) {
      console.error("Error booking:", error);
      setShowFailureModal(true);
    }
  };

  return (
    <div className="booking-page-wrapper">
      <div className="form-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            // alignItems: "center",
          }}
        >
          <h2 className="title d-inline">📚 Book Your Demo</h2>
          <button
            style={{
              position: "relative",
              height: "15px",
              width: "15px",
              fontSize: "18px",
              cursor: "pointer",
              display: "inline",
            }}
            onClick={() => navigate("/landing")} // Call the close function
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="styled-form">
          <div className="form-group">
            <label htmlFor="course">Select Course</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select a course</option>
              {courses.map((course, index) => (
                <option key={index} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />
          </div>
          <div className="form-group">
            <label htmlFor="currentStatus">Current Status</label>
            <select
              id="currentStatus"
              name="currentStatus"
              value={formData.currentStatus}
              onChange={handleChange}
            >
              <option value="">Select your current status</option>
              <option value="Student">Student</option>
              <option value="Graduate">Graduate</option>
              <option value="Employed">Employed</option>
            </select>
          </div>
          <button type="submit" className="submit-btn">
            🚀 Book Now
          </button>
        </form>
      </div>
      {showSuccessModal && (
        <SuccessModal
          message="Successfully Registered for the Demo!"
          onClose={() => setShowSuccessModal(false)}
        />
      )}
      {showFailureModal && (
        <FailureModal
          message="Failed to Register for the Demo. Please try again."
          onClose={() => setShowFailureModal(false)}
        />
      )}
      {showValidationModal && (
        <ValidationModal
          message={validationMessage}
          onClose={() => setShowValidationModal(false)}
        />
      )}

      <style>
        {`
    .booking-page-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 0 10px; /* Add padding for mobile screens */
      overflow-x: hidden; /* Prevent horizontal overflow */
    }

    .form-card {
      background: #ffffff;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
      width: 100%;
      max-width: 400px;
      box-sizing: border-box; /* Prevents padding from causing overflow */
    }

    .title {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 20px;
      text-align: center;
      color: #333;
    }

    .styled-form {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    label {
      font-size: 14px;
      font-weight: 500;
      color: #555;
    }

    input, select {
      padding: 10px;
      font-size: 14px;
      border: 1px solid #ddd;
      border-radius: 8px;
      outline: none;
      transition: box-shadow 0.3s ease;
      width: 100%; /* Ensures input and select elements are responsive */
      box-sizing: border-box; /* Prevents padding from causing overflow */
    }

    input:focus, select:focus {
      box-shadow: 0 0 5px rgba(81, 203, 238, 1);
      border-color: rgba(81, 203, 238, 1);
    }

    .submit-btn {
      background: #6a11cb;
      color: #fff;
      font-size: 16px;
      font-weight: bold;
      padding: 10px 15px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.3s ease;
    }

    .submit-btn:hover {
      background: #2575fc;
    }

    /* Responsive Styles */
    @media (max-width:800px) {
      .form-card {
        padding: 20px;
        max-width: 90%;
      }

      input, select {
        font-size: 12px; /* Smaller text size for mobile */
        padding: 8px;
      }

      .submit-btn {
        font-size: 14px;
        padding: 10px;
      }
    }

    /* Prevent the dropdown from overflowing */
    select {
      max-width: 100%;
      min-width: 0; /* Prevents select from being too wide */
    }
  `}
      </style>
    </div>
  );
};

export default BookingPage;
