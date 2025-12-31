import CounterUp from "../common/counter-up";

// card style
function CardStyle({
  icon,
  num,
  text,
  desc,
  decimal=false
}: {
  icon: string;
  num: number;
  text: string;
  desc: string;
  decimal?: boolean;
}) {
  return (
    <div className="card-style-five text-center mt-60">
      <div className="icon d-flex align-content-center justify-content-center">
        <img src={icon} alt="icon" className="lazy-img" style={{height:"8vh"}}/>
      </div>
      <div className="main-count fw-500">
        <CounterUp number={num} text={text} add_style={true} decimal={decimal} />
      </div>
      <p className="ps-xxl-5 ps-xl-3 pe-xxl-5 pe-xl-3">{desc}</p>
    </div>
  );
}

const TextFeatureTwo = () => {
  return (
    <div className="text-feature-two position-relative pt-110 lg-pt-80 pb-110 lg-pb-80">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-6 col-lg-7">
            <div className="title-one">
              <h2 className="text-white">
                The Numbers Reflect Our Impact.
              </h2>
            </div>
          </div>
          <div className="col-lg-5 ms-auto">
            <p className="m0 text-md text-white md-pt-10">
              <strong>
              Tek School equips students with cutting-edge {' '}
              </strong>
              technical skills through innovative learning, expert mentorship, and industry partnerships, preparing them to lead the tech world and drive real-world impact.
            </p>
          </div>
        </div>

        <div className="row gx-0 mt-50 lg-mt-20 md-mt-10">
          <div className="col-lg-4">
           <CardStyle
              icon="/assets/images/icon/expert.png"
              num={100}
              text="%"
              desc="Industry Tech Experts – Learn from AI, ML & Web Development professionals with real-world experience."
            />
          </div>
          <div className="col-lg-4">
            <CardStyle
              icon="/assets/images/icon/customer.png"
              num={98}
              text="%"
              desc="Student Satisfaction Rate – Proven career transformation through hands-on training & live projects."
              decimal={false}
            />
          </div>
          <div className="col-lg-4">
            <CardStyle
              icon="/assets/images/icon/placement.png"
              num={92}
              text="%"
              desc="Placement & Internship Success – Helping students land high-paying tech jobs & internships at top firms."
            />
          </div>
        </div>
      </div>
      <img src="/assets/images/shape/shape_07.svg" alt="shape" className="lazy-img shapes shape_01" />
      <img src="/assets/images/shape/shape_08.svg" alt="shape" className="lazy-img shapes shape_02" />
    </div>
  );
};

export default TextFeatureTwo;
