import React from "react";

export const schoolAchievement = [
  {
    id: 1,
    imageSrc: "/assets/img/home-3/achieve/1.svg",
    title: "350,000+",
    text: "Students worldwide",
  },
  {
    id: 2,
    imageSrc: "/assets/img/home-3/achieve/2.svg",
    title: "496,000+",
    text: "Total course views",
  },
  {
    id: 3,
    imageSrc: "/assets/img/home-3/achieve/3.svg",
    title: "19,000+",
    text: "Five-star course reviews",
  },
  {
    id: 4,
    imageSrc: "/assets/img/home-3/achieve/4.svg",
    title: "987,000+",
    text: "Students community",
  },
];

export default function Achievements() {
  return (
    <section className="layout-pt-lg layout-pb-lg section-bg">
      <div className="section-bg__item bg-light-6"></div>

      <div className="container">
        <div className="row y-gap-20 justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle ">
              <h2 className="sectionTitle__title ">School Achievements</h2>

              <p className="sectionTitle__text ">
                10,000+ unique online course list designs
              </p>
            </div>
          </div>
        </div>

        <div className="row pt-60">
          {schoolAchievement.map((elm, i) => (
            <div key={i} className="col-lg-3 col-md-6">
              <div className="infoCard -type-2 text-center py-40 -infoCard-hover">
                <div className="infoCard__image">
                  <img src={elm.imageSrc} alt="image" />
                </div>
                <h5 className="infoCard__title text-24 lh-1 mt-25">
                  {elm.title}
                </h5>
                <p className="infoCard__text mt-5">{elm.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
