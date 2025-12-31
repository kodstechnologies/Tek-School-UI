import { NavLink } from "react-router-dom";
import { IFaq } from "../../data/faq-data";
import FaqItem from "../faq/faq-item";

// faq data
const faq_data: IFaq[] = [
  {
    id: "one",
    title: "Register & Create Account",
    desc: "It only takes 5 minutes. Set-up is smooth and simple, with fully customizable page design to reflect your brand.",
    isShow: true,
  },
  {
    id: "two",
    title: "Manage Your Card",
    desc: "It only takes 5 minutes. Set-up is smooth and simple, with fully customizable page design to reflect your brand.",
  },
  {
    id: "three",
    title: "Atm withdraw & Online Banking",
    desc: "It only takes 5 minutes. Set-up is smooth and simple, with fully customizable page design to reflect your brand.",
  },
];
// faq data 2
const faq_data_2: IFaq[] = [
  {
    id: "one",
    title: "Expert Trainers & Curriculum",
    desc: "Learn from industry-leading professionals with a well-structured and up-to-date curriculum designed for real-world applications.",
    isShow: true,
  },
  {
    id: "two",
    title: "Fair Pricing & Budgets",
    desc: "We offer flexible pricing plans and scholarships to make quality education accessible to everyone, regardless of budget.",
  },
  {
    id: "three",
    title: "Dedicated Help & Support",
    desc: "Our support team is available 24/7 to assist you with course queries, technical issues, and career guidance.",
  },
];



const TextFeatureEight = ({ style_2 = false }: { style_2?: boolean }) => {
  return (
    <>
      {!style_2 && (
        <div className="text-feature-eight mt-130 lg-mt-80">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 wow fadeInLeft">
                <div className="pe-xl-5 me-xxl-4 mt-50 lg-mt-10">
                  <div className="title-three mb-50 lg-mb-30">
                    <div className="upper-title">Card</div>
                    <h2>Take control your Money.</h2>
                  </div>
                  <div
                    className="accordion accordion-style-three mb-70 lg-mb-40"
                    id="accordionOne"
                  >
                    {faq_data.map((faq, i) => (
                      <FaqItem key={i} {...faq} parent="accordionOne" />
                    ))}
                  </div>
                  <NavLink to="/about-us"
                    className="btn-thirteen tran3 flex-fill"
                  >
                    Learn More
                  </NavLink>
                </div>
              </div>
              <div className="col-lg-6 col-md-8 m-auto wow fadeInRight">
                <div className="media-wrapper md-mt-40">
                  <img
                    src="/assets/images/assets/screen_16.png"
                    alt="screen"
                    className="lazy-img ms-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {style_2 && (
        <div className="text-feature-eight mt-160 lg-mt-80">
          <div className="container">
            <div className="row">
              <div className="col-xl-5 col-lg-6 wow fadeInLeft">
                <div className="title-one mt-20">
                  <div className="upper-title">Stand-out with Tek Campus</div>
                  <h2 className="color-deep">
                    Helping students achieve their goals.
                  </h2>
                </div>
              </div>
              <div className="col-lg-6 ms-auto wow fadeInRight">
                <div
                  className="accordion accordion-style-three md-mt-40"
                  id="accordionOne"
                >
                  {faq_data_2.map((faq, i) => (
                    <FaqItem key={i} {...faq} parent="accordionOne" cls="fw-bold" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TextFeatureEight;
