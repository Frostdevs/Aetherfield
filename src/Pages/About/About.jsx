import React from "react";
import Header from "../../components/Header/Header";
import aboutImg from "../../assets/about.png.png";

const About = () => {
  return (
    <div>
      <Header />
      <div>
        <div className="  w-full flex gap-4 items-center justify-center">
          <div className=" flex-1">
            <img src={aboutImg} alt="" />
          </div>
          <div className="flex-1">
            <p>our mission</p>
            <h1>
              Climate action starts with better information. We help
              organizations turn complex data into measurable, meaningful
              change.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
