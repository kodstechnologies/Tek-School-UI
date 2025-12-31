import React from "react";
import HeaderMain from "@/components/layout/headers/HeaderMain";
import Footer from "@/components/pages/Online/FooterOnline";


const TermsAndConditionsPage = () => {
  return (
    <>
      <HeaderMain />
      <div className="terms-page">
        <div className="terms-header">
          <h1></h1>
        </div>
        <div className="terms-content">
          <h1
            className="fw-bold"
            style={{ margin: "20px 10px 10px 0px", color: "#140342" }}
          >
            Terms & Conditions
          </h1>
          <h2>1. Introduction</h2>
          <p>
            Welcome to Tek School. By accessing and using our platform, you agree
            to comply with and be bound by the following Terms and Conditions.
            If you do not agree, please do not use our services.
          </p>

          <h2>2. Services Provided</h2>
          <p>
            Tek School offers technical educational courses, materials, and
            services designed to enhance learning for both B2B and B2C clients.
            All content is for educational purposes only.
          </p>

          <h2>3. Eligibility</h2>
          <ul>
            <li>
              You must be at least 18 years of age or have parental/guardian
              consent to use our services.
            </li>
            <li>
              You must provide accurate and complete information when creating
              an account.
            </li>
          </ul>

          <h2>4. User Accounts</h2>
          <ul>
            <li>
              You are responsible for maintaining the confidentiality of your
              account and password.
            </li>
            <li>
              Any activities conducted under your account are your
              responsibility.
            </li>
          </ul>

          <h2>5. Payment and Refunds</h2>
          <ul>
            <li>
              Payments for courses must be made in advance unless otherwise
              stated.
            </li>
            <li>
              Refunds are subject to our refund policy, which may vary for
              different courses.
            </li>
          </ul>

          <h2>6. Intellectual Property</h2>
          <ul>
            <li>
              All content, including videos, text, graphics, and other
              materials, are the intellectual property of Tek School.
            </li>
            <li>
              Unauthorized reproduction, distribution, or use of our content is
              prohibited.
            </li>
          </ul>

          <h2>7. User Conduct</h2>
          <ul>
            <li>Use the platform lawfully and respectfully.</li>
            <li>
              Not engage in any activities that harm or disrupt our services or
              other users.
            </li>
          </ul>

          <h2>8. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your account for
            violations of these Terms and Conditions.
          </p>

          <h2>9. Limitation of Liability</h2>
          <p>
            We are not liable for any damages resulting from the use or
            inability to use our services, except as required by law.
          </p>

          <h2>10. Changes to Terms</h2>
          <p>
            We may update these Terms and Conditions at any time. Continued use
            of our platform signifies your acceptance of any changes.
          </p>

          <h2>11. Contact Us</h2>
          <p>
            For questions about these Terms, contact us at support@Tek School
          </p>
        </div>

        <style>
          {`
            /* Full-page layout */
.terms-page {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f4f4f4;
  height: auto;
  color: #333;

}

/* Header styling */
.terms-header {
  background-color: #140342;
  color: white;
  text-align: center;
  padding: 20px;
}

.terms-header h1 {
  margin: 0;
  font-size: 36px;
  font-weight: bold;
}

/* Content styling */
.terms-content {
  padding: 30px;
  max-width: 800px;
  margin: 0 auto;
  background-color: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  line-height: 1.8;
}

/* Section and headings styling */
.terms-content h2 {
  font-size: 22px;
  color: #140342;
  margin-top: 20px;
  font-weight: bold;
}

/* Paragraph styling */
.terms-content p {
  font-size: 16px;
  color: #555;
  margin: 10px 0;
}

/* List styling */
.terms-content ul {
  font-size: 16px;
  color: #555;
  margin: 10px 0;
  padding-left: 20px;
}

.terms-content ul li {
  margin-bottom: 8px;
}

/* Add more customization as per your design preference */

            `}
        </style>
      </div>
      <Footer />
    </>
  );
};

export default TermsAndConditionsPage;
