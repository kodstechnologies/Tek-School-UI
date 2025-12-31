import React, { useState, useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Modaleform.css";

interface ModalFormProps {
  showModal: boolean;
  closeModal: () => void;
}

export interface BookingData {
  name: string;
  email: string;
  phone?: string;
  course: "Java Full Stack" | "Python Full Stack" | "Software Testing" | "";
  currentStatus: "Student" | "Graduate" | "Employed" | "";
}

const ModalForm: React.FC<ModalFormProps> = ({ showModal, closeModal }) => {
  const [state, handleSubmit] = useForm("xwpogdqo"); // Replace with your actual Formspree form ID
  const [formData, setFormData] = useState<BookingData>({
    name: "",
    email: "",
    phone: "",
    course: "",
    currentStatus: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.course) {
      toast.error(
        "❌ Please fill in all required fields (Name, Email, Course)."
      );
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("❌ Please enter a valid email address.");
      return false;
    }
    return true;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    await handleSubmit(e);
  };

  useEffect(() => {
    if (state.succeeded) {
      toast.success(
        "🎉 Your Booking is Successful ! Our Team will contact you."
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        currentStatus: "",
      });
      closeModal();
    }

    // Check if errors is an array
    if (
      state.errors &&
      Array.isArray(state.errors) &&
      state.errors.length > 0
    ) {
      toast.error(
        `❌ Submission failed: ${
          state.errors.map((err) => err.message).join(", ") ||
          "Please try again."
        }`
      );
    } else if (state.errors) {
      // If errors exist but is not an array, show generic error or stringify it
      toast.error(
        `❌ Submission failed: ${
          typeof state.errors === "object"
            ? JSON.stringify(state.errors)
            : "Please try again."
        }`
      );
    }
  }, [state, closeModal]);

  if (!showModal) return null;

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="form-card">
            <div className="modal-header">
              <h2 className="title">📚 Take A Free Demo</h2>
              <button
                className="close-button"
                onClick={closeModal}
                aria-label="Close modal"
                disabled={state.submitting}
              >
                ×
              </button>
            </div>

            <form onSubmit={onSubmit} className="styled-form">
              <div className="form-group">
                <label htmlFor="course">Select Course *</label>
                <select
                  id="course"
                  name="course"
                  onChange={handleChange}
                  value={formData.course}
                  required
                >
                  <option value="">Select a course</option>
                  <option value="Java Full Stack">
                    Java Full Stack Development
                  </option>
                  <option value="Python Full Stack">
                    Python Full Stack Development
                  </option>
                  <option value="Software Testing">Software Testing</option>
                </select>
                <ValidationError
                  prefix="Course"
                  field="course"
                  errors={state.errors}
                />
              </div>

              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  onChange={handleChange}
                  value={formData.name}
                  required
                />
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  value={formData.email}
                  required
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  onChange={handleChange}
                  value={formData.phone}
                />
              </div>

              <div className="form-group">
                <label htmlFor="currentStatus">Current Status</label>
                <select
                  id="currentStatus"
                  name="currentStatus"
                  onChange={handleChange}
                  value={formData.currentStatus}
                >
                  <option value="">Select your status</option>
                  <option value="Student">Student</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Employed">Employed</option>
                </select>
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={state.submitting}
              >
                {state.submitting ? (
                  <>
                    <div className="loader"></div>🚀 Book Now
                  </>
                ) : (
                  "🚀 Book Now"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalForm;
