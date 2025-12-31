import { useState } from "react";
import VideoPopup from "../common/video-popup";

const TextFeatureFive = ({ programType = 'ai' }: { programType?: string }) => {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  
  const getContent = () => {
    if (programType === 'web') {
      return {
        title: "Python Full Stack",
        subtitle: "All about our Python Full Stack program.",
        mainTitle: "Master Python Full Stack",
        description: "Master Python full stack development with Django, Flask, and modern web frameworks. Build scalable web applications using Python's powerful ecosystem and industry-standard tools.",
        features: [
          "Master Django and Flask web frameworks",
          "Build RESTful APIs and web services",
          "Work with PostgreSQL and advanced databases"
        ]
      };
    } else if (programType === 'cloud') {
      return {
        title: "Cyber Security",
        subtitle: "All about our Cybersecurity program.",
        mainTitle: "Master Cybersecurity & Cloud Security",
        description: "Master cybersecurity and cloud security with our comprehensive program. Learn cloud security best practices, identity and access management, network security, encryption, and compliance frameworks to protect cloud infrastructure.",
        features: [
          "Implement cloud security best practices and IAM",
          "Protect networks and systems from cyber threats",
          "Ensure compliance with security frameworks and regulations"
        ]
      };
    } else {
      return {
        title: "AI & DS Tek",
        subtitle: "All about our AI & Data Science program.",
        mainTitle: "Master AI & Data Science",
        description: "Master artificial intelligence and data science with our comprehensive program. Learn machine learning, deep learning, and advanced analytics to build intelligent solutions.",
        features: [
          "Master machine learning algorithms and deep learning",
          "Build predictive models and AI applications",
          "Analyze data and extract meaningful insights"
        ]
      };
    }
  };

  const content = getContent();

  return (
    <>
      <div className="text-feature-five position-relative lg-mt-80 pb-50">
        <div className="container">
          <div className="title-one mb-20">
            <h2>{content.title}</h2>
            <p className="text-lg pt-5 lg-pt-10">
              {content.subtitle}
            </p>
          </div>  
          <div className="bg-wrapper">
            <div className="row">
              <div className="col-lg-6 ms-auto d-flex flex-column order-lg-last">
                <div className="text-wrapper pt-50 pb-60 lg-pb-40 ps-3 ps-xxl-5 pe-3 pe-xxl-5">
                  <div className="title-one">
                    <h2 className="text-dark" style={{fontSize:"40px"}}>
                      {content.mainTitle}
                    </h2>
                  </div>
                  <p className="text-lg text-dark mt-25 mb-35 lg-mb-30">
                    {content.description}
                  </p>
                  <ul className="style-none">
                    {content.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 d-flex order-lg-first">
                <div className="media-wrapper w-100 d-flex align-items-center justify-content-center position-relative">
                  {/* Image removed as requested */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* video modal start */}
      <VideoPopup
        isVideoOpen={isVideoOpen}
        setIsVideoOpen={setIsVideoOpen}
        videoId={"lLtktmvjFuI"}
      />
      {/* video modal end */}
    </>
  );
};

export default TextFeatureFive;
