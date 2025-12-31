import React from "react";
import SEOCom from "../../components/seo";
import HeaderOne from "../../layout/header/header-one";
import FooterOne from "../../layout/footer/footer-one";
import Wrapper from "../../layout/wrapper";


const PrivacyPolicyPage = () => {
  return (
    <Wrapper>
      <SEOCom title="Policy" />
      <div className="main-page-wrapper">
        <HeaderOne />
        <div className="privacy-policy-page mt-4">
          <div className="privacy-policy-header">
            <h1></h1>
          </div>
          <div className="privacy-policy-content">
            <h1
              className="fw-bold"
              style={{ margin: "20px 10px 10px 0", color: "#140342" }}
            >
              Privacy Policy
            </h1>

            <h2>1. Introduction</h2>
            <p>
              Your privacy is important to us. This Privacy Policy explains how
              Tek School collects, uses, and protects your personal information.
            </p>

            <h2>2. Information We Collect</h2>
            <ul>
              <li>
                <strong>Personal Information:</strong> Name, email address,
                phone number, and payment details.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you access
                and use our platform, including device information, IP address,
                and browsing activity.
              </li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <ul>
              <li>To provide and improve our services.</li>
              <li>To process payments and enrollments.</li>
              <li>
                To communicate with you about your account and course updates.
              </li>
            </ul>

            <h2>4. Data Sharing</h2>
            <p>
              We do not sell or rent your information. However, we may share
              your data with:
            </p>
            <ul>
              <li>Service providers assisting us in operations.</li>
              <li>Legal authorities if required by law.</li>
            </ul>

            <h2>5. Data Security</h2>
            <p>
              We use industry-standard measures to protect your personal
              information. However, no online transmission is 100% secure.
            </p>

            <h2>6. Your Rights</h2>
            <ul>
              <li>
                You may access, update, or delete your personal information by
                contacting us.
              </li>
              <li>You may opt out of marketing communications at any time.</li>
            </ul>

            <h2>7. Cookies</h2>
            <p>
              We use cookies to enhance user experience and analyze website
              traffic. You may disable cookies through your browser settings.
            </p>

            <h2>8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. Changes will be
              posted on this page.
            </p>

            <h2>9. Contact Us</h2>
            <p>
              For privacy-related questions, contact us at{" "}
              <a href="mailto:privacy@kodr.tech">privacy@Tek School</a>
            </p>
          </div>
          <style>
            {`
            
            /* Full-page layout */
.privacy-policy-page {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f4f4f4;
  height: auto;
  color: #333;
}

/* Header styling */
.privacy-policy-header {
  background-color: #140342;
  color: white;
  text-align: center;
  padding: 20px;
}

.privacy-policy-header h1 {
  margin: 0;
  font-size: 36px;
  font-weight: bold;
}

/* Content styling */
.privacy-policy-content {
  padding: 30px;
  max-width: 800px;
  margin: 0 auto;
  background-color: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  line-height: 1.8;
}

/* Section and headings styling */
.privacy-policy-content h2 {
  font-size: 22px;
  color: #140342;
  margin-top: 20px;
  font-weight: bold;
}

/* Paragraph styling */
.privacy-policy-content p {
  font-size: 16px;
  color: #555;
  margin: 10px 0;
}

/* List styling */
.privacy-policy-content ul {
  font-size: 16px;
  color: #555;
  margin: 10px 0;
  padding-left: 20px;
}

.privacy-policy-content ul li {
  margin-bottom: 8px;
}

/* Add more customization as per your design preference */
`}
          </style>
        </div>
      </div>
      <FooterOne />
    </Wrapper>
  );
};

export default PrivacyPolicyPage;
