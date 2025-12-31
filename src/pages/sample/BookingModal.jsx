import React, { useState } from "react";
// import { createBooking } from "../../../api/demo.js";
import SuccessModal from "./SuccessModal.jsx";
import FailureModal from "./FailureModal.jsx";

const ModalForm = ({ selectedcourse, showModal, closeModal }) => {
  const [formData, setFormData] = useState({
    course: selectedcourse || "",
    name: "",
    email: "",
    phone: "",
    currentStatus: "",
  });

  const [courses, setCourses] = useState([
    "Java Full Stack Development",
    "Python Full Stack Development",
    "Software Testing"
  ]);

  const [validationErrors, setValidationErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setValidationErrors({
      ...validationErrors,
      [name]: "", // Reset the error for the updated field
    });
  };

  const validate = () => {
    const errors = {};
    if (!formData.course) errors.course = "Please select a course";
    if (!formData.name) errors.name = "Name is required";
    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.phone) {
      errors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      errors.phone = "Phone number must be exactly 10 digits";
    }
    if (!formData.currentStatus)
      errors.currentStatus = "Please select your current status";

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return; // Stop if validation fails

    setLoading(true);

    try {
      // const response = await createBooking(formData);
      const response =""
      if (response.success) {
        setShowSuccessModal(true);
        setTimeout(() => {
          setShowSuccessModal(false);
          closeModal();
        }, 3000);
      } else {
        setShowFailureModal(true);
        setTimeout(() => {
          setShowFailureModal(false);
          closeModal();
        }, 3000);
      }
    } catch (error) {
      console.error("Error booking:", error);
      setShowFailureModal(true);
      setTimeout(() => {
        setShowFailureModal(false);
        closeModal();
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      course: selectedcourse || "",
      name: "",
      email: "",
      phone: "",
      currentStatus: "",
    });
    setValidationErrors({});
  };

  const handleModalClose = () => {
    resetForm();
    closeModal();
  };

  return (
    <>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="form-card">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h2 className="title d-inline">📚 Take A Free Demo</h2>
                <button
                  style={{
                    position: "relative",
                    height: "15px",
                    width: "15px",
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                  onClick={handleModalClose}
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
                    className={validationErrors.course ? "error-border" : ""}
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
                  {validationErrors.name && (
                    <p className="error-text">{validationErrors.name}</p>
                  )}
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
                  {validationErrors.email && (
                    <p className="error-text">{validationErrors.email}</p>
                  )}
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
                  {validationErrors.phone && (
                    <p className="error-text">{validationErrors.phone}</p>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="currentStatus">Current Status</label>
                  <select
                    id="currentStatus"
                    name="currentStatus"
                    value={formData.currentStatus}
                    onChange={handleChange}
                    className={
                      validationErrors.currentStatus ? "error-border" : ""
                    }
                  >
                    <option value="">Select your current status</option>
                    <option value="Student">Student</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Employed">Employed</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                  style={{ backgroundColor: "rgb(20,3,66)" }}
                >
                  {loading ? "Submitting..." : "🚀 Book Now"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <SuccessModal
          message="Successfully Registered for the Demo!"
          onClose={() => setShowSuccessModal(false)}
          redirectPath="/landing"
        />
      )}

      {showFailureModal && (
        <FailureModal
          message="Failed to Register for the Demo. Please try again."
          onClose={() => setShowFailureModal(false)}
        />
      )}
      <style>
        {`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2000;
        }

        .modal-content {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          width: 100%;
          max-width: 500px;
          position: relative;
        }

        .form-card {
          background: #ffffff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          width: 100%;
          box-sizing: border-box;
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
          width: 100%;
          box-sizing: border-box;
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
        .modal-overlay { /* styles remain unchanged */ }
        .error-text { color: red; font-size: 12px; margin-top: 5px; }
        .error-border { border: 1px solid red; }
      `}
      </style>
    </>
  );
};

export default ModalForm;
