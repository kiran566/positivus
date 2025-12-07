import React from "react";
import seo from "../assets/card5.png";
import ppc from "../assets/card2.png";
import social from "../assets/card3.png";
import email from "../assets/card4.png";
import content from "../assets/card5.png";
import analytics from "../assets/card6.png";
import arrow from "../assets/Arrow_Icon.png";

const services = [
  {
    title: <>Search engine <br className="sm:block hidden" /> optimization</>,
    img: seo,
    bg: "bg-[#E3DED7]",
    highlight: "text-white-600 bg-green-100",
    text: "text-black",
  },
  {
    title: <>Pay-per-click <br className="sm:block hidden" /> advertising</>,
    img: ppc,
    bg: "bg-lime-300",
    highlight: "text-black bg-white",
    text: "text-black",
  },
  {
    title: <>Social <br className="sm:block hidden" /> Media Marketing</>,
    img: social,
    bg: "bg-black",
    highlight: "text-black bg-white",
    text: "text-white",
  },
  {
    title: <>Email <br className="sm:block hidden" /> Marketing</>,
    img: email,
    bg: "bg-[#E3DED7]",
    highlight: "text-black-600 bg-green-100",
    text: "text-black",
  },
  {
    title: <>Content <br className="sm:block hidden" /> Creation</>,
    img: content,
    bg: "bg-lime-300",
    highlight: "text-black bg-white",
    text: "text-black",
  },
  {
    title: <>Analytics and <br className="sm:block hidden" /> Tracking</>,
    img: analytics,
    bg: "bg-black",
    highlight: "text-black bg-green-200",
    text: "text-white",
  },
];

const Cardsection = () => {
  return (
    <section className="p-6 md:p-12 sm:mt-5">
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className={`rounded-2xl p-6 flex flex-col justify-between ${service.bg} ${service.text} min-h-[300px] w-full sm:w-[380px] md:w-[420px] shadow-md`}
          >
            <div className="flex justify-between items-start">
              <h2 className={`text-3xl font-semibold max-w-[60%] ${service.highlight} inline-block w-fit`}>
                {service.title}
              </h2>
              <img
                src={service.img}
                alt="service"
                className="h-50 w-auto object-contain mt-4"
              />
            </div>

            <div className="flex items-center gap-2 mt-6">
              <img src={arrow} alt="arrow" className="w-6 h-auto" />
              <p className="font-medium font-poppins text-20">Learn more</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cardsection;
