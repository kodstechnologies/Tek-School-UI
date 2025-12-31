import WebKodrContent from "../Courses/WebKodrContent";

const JavaFullStackSection = () => {
  return (
    <>
      <div className="text-feature-five position-relative lg-mt-80 pb-50">
        <div className="container">
          <div className="title-one mb-20">
            <h2>Java Full Stack</h2>
            <p className="text-lg pt-5 lg-pt-10">
              All about our Java Full Stack program.
            </p>
          </div>  
          <div className="bg-wrapper">
            <div className="row">
              <div className="col-lg-6 ms-auto d-flex flex-column order-lg-last">
                <div className="text-wrapper pt-50 pb-60 lg-pb-40 ps-3 ps-xxl-5 pe-3 pe-xxl-5">
                  <div className="title-one">
                    <h2 className="text-dark" style={{fontSize:"40px"}}>
                      Master Java Full Stack
                    </h2>
                  </div>
                  <p className="text-lg text-dark mt-25 mb-35 lg-mb-30">
                    Master Java full stack development with Spring Boot, Spring Security, and modern web frameworks. Build enterprise-level applications using Java's robust ecosystem and industry-standard tools.
                  </p>
                  <ul className="style-none">
                    <li>Master Spring Boot and Spring Security frameworks</li>
                    <li>Build RESTful APIs and microservices</li>
                    <li>Work with MySQL and advanced database operations</li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 d-flex order-lg-first">
                <div className="media-wrapper w-100 d-flex align-items-center justify-content-center position-relative">
                  {/* Illustration placeholder - you can add a Java-specific illustration here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Section */}
      <div className="faq-section-two position-relative mt-80 lg-mt-100 pb-150 lg-pb-80">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-12">
                <div
                  className="accordion accordion-style-two mt-15"
                  id="accordionJava"
                >
                  <WebKodrContent programType="java"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          src="/assets/images/shape/shape_06.svg"
          alt="shape"
          className="lazy-img shapes shape_01"
        />
        <img
          src="/assets/images/shape/shape_06.svg"
          alt="shape"
          className="lazy-img shapes shape_02"
        />
      </div>
    </>
  );
};

export default JavaFullStackSection;
