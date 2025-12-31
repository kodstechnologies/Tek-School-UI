import React from "react";

export default function Enquiry() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <section className="layout-pt-lg layout-pb-lg section-bg mt-4">
      <div className="section-bg__item">
        <img
          style={{ width: "100%" }}
          className="img-full rounded-16"
          src="/assets/img/home-9/cta/bg.png"
          alt="image"
        />
      </div>

      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-xl-5 col-lg-6 col-md-11">
            <div className="sectionTitle -light">
              <h2 className="sectionTitle__title ">
                Have Questions? Let’s Talk
              </h2>

              <p className="sectionTitle__text ">
                Reach out to learn how we can help you achieve your goals.
              </p>
            </div>
          </div>
        </div>

        <div className="row mt-30 justify-center">
          <div className="col-lg-6">
            <form className="form-single-field -help" onSubmit={handleSubmit}>
              <input required type="text" placeholder="Your Email..." />
              <button className="button -purple-1 text-white" type="submit">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <DraggableClock />
    </section>
  );
}
