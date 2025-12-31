import React from "react";
import java from "./LandIcons/java.png"
import accompany from "./LandIcons/accompany.png"
import direction from "./LandIcons/direction.png"
import hiring from "./LandIcons/hiring.png"
import internship from "./LandIcons/internship.png"
import python from "./LandIcons/python.png"
import softwaretesting from "./LandIcons/software-testing.png"
import workshop from "./LandIcons/workshop.png"


export const topCatagoriesEight = [
  {
    id: 1,
    icon: java,
    courses: 150,
    title: "Java",
    backgroundColor: "bg-blue-2",
  },
  {
    id: 2,
    icon: python,
    courses: 180,
    title: "Python",
    backgroundColor: "bg-green-2",
  },
  {
    id: 3,
    icon:softwaretesting,
    courses: 90,
    title: "Software Testing",
    backgroundColor: "bg-red-3",
  },
  {
    id: 4,
    icon: accompany,
    courses: 50,
    title: "Placement Training",
    backgroundColor: "bg-yellow-3",
  },
  {
    id: 5,
    icon: internship,
    courses: 60,
    title: "Internship Opportunities",
    backgroundColor: "bg-purple-3",
  },
  {
    id: 6,
    icon: workshop,
    courses: 40,
    title: "Project Development",
    backgroundColor: "bg-teal-2",
  },
  {
    id: 7,
    icon: direction,
    courses: 30,
    title: "Career Guidance",
    backgroundColor: "bg-orange-2",
  },
];

import { Link } from "react-router-dom";

export default function Categories() {
  return (
    <section className="layout-pt-lg layout-pb-md">
      <div className="container">
        <div className="row justify-center text-center">
          <div className="col-auto">
            <div className="sectionTitle ">
              <h2 className="sectionTitle__title ">Tools and Skills covered</h2>

              <p className="sectionTitle__text ">
                Learn & Master New Skills
              </p>
            </div>
          </div>
        </div>

        <div className="row x-gap-40 y-gap-40 justify-between lg:justify-center pt-60 lg:pt-40">
          {topCatagoriesEight.map((elm, i) => (
            <Link
              to={`/courses-list-${elm.id > 8 ? 1 : elm.id}`}
              key={i}
              className="col-lg-auto col-sm-4 col-6 linkCustomTwo"
            >
              <div className="text-center">
                <div className="d-flex justify-center items-center rounded-8 size-90 mx-auto bg-orange-2">
                  <img src={elm.icon} alt="icon" />
                </div>
                <h5 className="text-17 lh-15 fw-500 mt-20">
                  {elm.title.split(" ").slice(0, -1)}
                  <br />
                  {elm.title.split(" ").slice(-1)[0]}
                </h5>
                <p className="text-13 lh-1 mt-10">{elm.courses}+ Courses</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
