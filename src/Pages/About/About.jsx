import React from "react";
import Header from "../../components/Header/Header";
import aboutImg from "../../assets/about.png.png";
import Button from "../../components/button/Button";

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
            <div className=" w-115.75 ml-16 align-middle">
              <p className=" text-[#6C6C6C] text-[20px] font-normal font-['Source Serif Pro'] ">
                our mission
              </p>
              <h1
                className=" text-[40px] font-medium font-['Radio Canada Big', sans-serif] mt-4"
                style={{ letterSpacing: "-0.02em", lineHeight: "1" }}
              >
                Climate action starts with better information. We help
                organizations turn complex data into measurable, meaningful
                change.
              </h1>
              <div className="mt-14">
                <Button text={"Meet the team"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
