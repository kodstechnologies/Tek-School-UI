import React, { useEffect, useState } from "react";
// import { OnlineBooking } from "@/api/demo"; // Assuming the function is imported from this file
import SuccessModal from "./SuccessModal";
import FailureModal from "./FailureModal";

const OnlineBookingModal = ({ showModal, closeModal, courseName }) => {
const steps = [
  { title: "Web Tek School - Full Stack Web Development" },
  { title: "Artificial Intelligence & Machine Learning" },
  { title: "Junior Web Development" },
];


  const [formData, setFormData] = useState({
    course: courseName || "",
    name: "",
    email: "",
    phone: "",
    currentStatus: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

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

  useEffect(() => {
    if (courseName && courseName !== formData.course) {
      setFormData((prevData) => ({
        ...prevData,
        course: courseName,
      }));
    }
  }, [courseName]);

  // Validation function
  const validate = () => {
    const errors = {};

    if (!formData.course) errors.course = true;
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
      errors.currentStatus = true;

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  const resetForm = () => {
    setFormData({
      course: courseName || "",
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
                <h2 className="title d-inline">🎓 Book Your Demo</h2>
                <button
                  style={{
                    position: "relative",
                    height: "15px",
                    width: "15px",
                    fontSize: "18px",
                    cursor: "pointer",
                    display: "inline",
                  }}
                  onClick={handleModalClose}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="styled-form">
                <div className="form-group">
                  <label htmlFor="course">Program</label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className={validationErrors.course ? "error-border" : ""}
                  >
                    <option value="">Select a Program</option>
                    {steps.map((step, index) => (
                      <option key={index} value={step.title}>
                        {step.title}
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
                  <label htmlFor="email">Email ID</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email ID"
                  />
                  {validationErrors.email && (
                    <p className="error-text">{validationErrors.email}</p>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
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
                    <option value="">Select Status</option>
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
                  {loading ? "Submitting..." : "🚀 Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <SuccessModal
          message="Online booking submitted successfully!"
          onClose={() => setShowSuccessModal(false)}
          redirectPath="/online"
        />
      )}

      {showFailureModal && (
        <FailureModal
          message="Failed to submit online booking. Please try again."
          redirectPath="/online"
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
          z-index: 3000;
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

        .logo-container {
          text-align: center;
          margin-top: 20px;
        }

        .logo {
          width: 100px;
          height: auto;
        }
        .error-text {
            color: red;
            font-size: 12px;
        }
        .error-border {
            border: 1px solid red;
        }
      `}
      </style>
    </>
  );
};

export default OnlineBookingModal;
