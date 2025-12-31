import { NavLink } from "react-router-dom";

// card item
function CardItem({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="card-style-twelve w-100 text-center mt-30">
      <div className="icon m-auto tran3s d-flex align-items-center justify-content-center rounded-circle">
        <img src={icon} alt="icon" className="lazy-img" />
      </div>
      <h4 className="fw-bold mt-20 mb-15">{title}</h4>
      <p className="ps-xl-4 pe-xl-4">{subtitle}</p>
    </div>
  );
}

const TextFeatureSeven = () => {
  return (
    <div className="text-feature-seven mt-170 lg-mt-80">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 order-lg-last wow fadeInRight">
            <div className="ps-xl-5 ms-xxl-4">
              <div className="title-three mb-35 md-mb-20">
                <div className="upper-title">Who We Are</div>
                <h2>Learn from our industry experts</h2>
              </div>
              <p className="text-lg mb-40 lg-mb-30" style={{ textAlign: "justify" }}>
                Tek School, a leading EdTech platform, offers cutting-edge programs in AI, ML, Data Science, App Development, and Full-Stack Development. We bridge education and industry, equipping students with job-ready skills through hands-on training, expert mentorship, and globally recognized certifications. Our immersive curriculum is designed to meet the latest industry demands, ensuring students gain practical experience through real-world projects.
              </p>
              <div className="d-flex justify-content-between align-items-center mt-65 lg-mt-50">
                <NavLink to="/about-us" className="btn-thirteen tran3 flex-fill">
                  More About us
                </NavLink>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-8 m-auto wow fadeInLeft">
            <div className="media-wrapper md-mt-60">
              <img
                src="/assets/images/media/learnindustry.jpg"
                alt="screen"
                className="lazy-img"
              />
            </div>
          </div>
        </div>

        <div className="border-bottom mt-40 pb-50 sm-pb-30">
          <div className="row">
            <div className="col-lg-6 d-flex wow fadeInUp">
              <CardItem
                icon="/assets/images/icon/icon_43.svg"
                title="100+ Dedicated developers as trainers"
                subtitle="Experienced developers providing hands-on training to students."
              />
            </div>
            <div className="col-lg-6 d-flex wow fadeInUp" data-wow-delay="0.1s">
              <CardItem
                icon="/assets/images/icon/icon_44.svg"
                title="200+ Industry experts as mentors"
                subtitle="Guidance from seasoned industry professionals for career growth."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextFeatureSeven;
