// card item
function BlockCardItem({
  icon,
  title,
  subtitle,
  isActive,
}: {
  icon: string;
  title: string;
  subtitle: string;
  isActive?: boolean;
}) {
  return (
    <div
      className={`card-style-six text-center vstack tran3s w-100 mt-30 ${isActive ? "active" : ""}`}
    >
      <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto">
        <img src={icon} alt="icon" className="lazy-img" />
      </div>
      <h4 className="fw-bold mt-40 md-mt-30 mb-25">{title}</h4>
      <p className="mb-20">{subtitle}</p>
    </div>
  );
}

const BlockFeatureFour = () => {
  return (
    <div className="block-feature-four position-relative mt-150 lg-mt-80 pb-150 lg-pb-80">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-8 col-lg-9 m-auto wow fadeInUp">
            <div className="title-one text-center mb-50 lg-mb-20">
              {/* <h2>Be the next Tek School.</h2> */}
              <h2>Give Wings to Your Career</h2>

            </div>
          </div>
        </div>
        <div className="row gx-xxl-5" style={{ pointerEvents: "none" }}>
        <div className="col-lg-4 d-flex wow fadeInUp">
          <BlockCardItem
            icon="/assets/images/icon/icon_20.svg"
            title=" AI-Powered Learning Platform "
            subtitle="A seamless blend of self-paced learning and expert mentorship for a personalized, job-ready experience."
          />
        </div>

          <div className="col-lg-4 d-flex wow fadeInUp" data-wow-delay="0.1s"> 
            <BlockCardItem
              icon="/assets/images/icon/icon_21.svg"
              title="Industry-Driven Curriculum & Experts"
              subtitle="Courses designed with top tech experts, featuring live projects, hands-on learning, and real-world case studies."
              isActive={true}
            />
          </div>
          
          <div className="col-lg-4 d-flex wow fadeInUp" data-wow-delay="0.2s" >
            <BlockCardItem
              icon="/assets/images/icon/icon_22.svg"
              title="Internship & Placement Support "
              subtitle="Gain career coaching, LinkedIn recommendations, and exclusive job opportunities."
            />
          </div>
        </div>
      </div>
      <img src="/assets/images/shape/shape_05.svg" alt="shape" className="lazy-img shapes shape_01" />
      <img src="/assets/images/shape/shape_06.svg" alt="shape" className="lazy-img shapes shape_02" />
    </div>
  );
};

export default BlockFeatureFour;
