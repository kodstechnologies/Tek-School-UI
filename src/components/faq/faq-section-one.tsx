import { NavLink } from "react-router-dom";
// internal
import faq_data from "../../data/faq-data";
import FaqItem from "./faq-item";

interface FaqSectionOneProps {
  cls?: string;
  pageType?: 'ai' | 'web' | 'cloud';
}

const FaqSectionOne = ({cls, pageType}: FaqSectionOneProps) => {
  // Filter FAQ data based on pageType if provided
  const filteredFaqData = pageType 
    ? faq_data.filter((faq) => faq.pageType === pageType)
    : faq_data;

  return (
    <>
      <div className={`faq-section-one ${cls?cls:'mt-150 lg-mt-120 md-mt-80'}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-5 wow fadeInLeft">
              <div className="title-one mb-40 lg-mb-20">
                <h2>Got Questions?</h2>
              </div>
              <p className="text-lg mb-40 lg-mb-20">
                We've Got Answers!
              </p>
              <NavLink to="/contact" className="btn-four">
                Contact us
              </NavLink>
            </div>

            <div className="col-lg-7">
              <div
                className="accordion accordion-style-one mt-15 md-mt-50"
                id="accordionOne"
              >
                {filteredFaqData.map((faq, i) => (
                  <FaqItem key={i} {...faq} parent="accordionOne" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FaqSectionOne;
