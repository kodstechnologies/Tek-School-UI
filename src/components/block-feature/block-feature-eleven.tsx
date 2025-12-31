import Slider from "react-slick";
// import { NavLink } from "react-router-dom";
// internal

// import service_data from "../../data/service-data";

// slider setting
const slider_setting = {
  dots: false,
  arrows: false,
  centerPadding: "0px",
  slidesToShow: 3,
  slidesToScroll: 3,
  autoplay: false,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const BlockFeatureEleven = () => {
  const service_items = [  // home 5
  {
    id:15,
    icon:'/assets/img/icons/college.png',
    title:'Tek Campus at college',
    desc:'Bridges the gap between academics & industry, preparing students for real-world tech careers.',
    page:'home-5'
  },
  {
    id:16,
    icon:'/assets/img/icons/school.png',
    title:'Tek Campus at school',
    desc:'Nurtures young minds with foundational coding and tech skills for a bright future.',
    page:'home-5'
  },
    {
    id:15,
    icon:'/assets/img/icons/college.png',
    title:'Tek Campus at college',
    desc:'Bridges the gap between academics & industry, preparing students for real-world tech careers.',
    page:'home-5'
  },
  {
    id:16,
    icon:'/assets/img/icons/school.png',
    title:'Tek Campus at school',
    desc:'Nurtures young minds with foundational coding and tech skills for a bright future.',
    page:'home-5'
  },
];
  return (
    <div className="block-feature-eleven overflow-hidden position-relative mt-100 lg-mt-100 pb-200 lg-pb-100 md-pb-80">
      <div className="container">
        <div className="row gx-lg-5 align-items-center">
          <div className="col-lg-5 wow fadeInLeft">
            <div className="title-one">
              <h2 className="color-deep">Tek Campus</h2>
            </div>
            <p className="text-lg text-dark mt-30 md-mt-20 mb-45 md-mb-30">
              Helping students evolve from foundational learning to advanced innovation, bridging school and college education with real-world skills.
            </p>
          </div>
          <div className="col-lg-7">
            <div className="slider-wrapper md-mt-50">
              <Slider {...slider_setting} className="service-slider-one">
                {service_items.map((s) => (
                  <div key={s.id} className="item">
                    <div className="card-style-seventeen d-lg-flex tran3s w-100">
                      <div className="icon tran3s rounded-circle d-flex justify-content-center align-items-center">
                        <img src={s.icon} alt="icon" />
                      </div>
                      <div className="text">
                        <h4 className="fw-bold mb-25 md-mb-20">
                          {s.title}
                        </h4>
                        <p className="mb-25">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
      <img src="/assets/images/shape/shape_44.svg" alt="shape" className="lazy-img shapes shape_01"/>
    </div>
  );
};

export default BlockFeatureEleven;
