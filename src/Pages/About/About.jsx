import React from "react";
import Header from "../../components/Header/Header";
import aboutImg from "../../assets/about.png.png";
import Button from "../../components/button/Button";
import Card1 from "../../components/cards/Card1";
import icon from "../../assets/Icon.png";
import icon2 from "../../assets/Icon2.png";
import icon3 from "../../assets/Icon3.png";

const About = () => {
  return (
    <div>
      <Header />
      <section>
        <div className="  w-full flex gap-4 items-center justify-center">
          <div className=" flex-1">
            <img src={aboutImg} alt="" />
          </div>
          <div className="flex-1">
            <div className=" w-118.75 ml-16 align-middle">
              <p className=" text-[#6C6C6C] text-[20px] font-normal font-['Source Serif Pro'] ">
                our mission
              </p>
              <h1
                className=" text-[40px] font-medium font-['Radio Canada Big', sans-serif] mt-4 w-full"
                style={{ letterSpacing: "-0.03em", lineHeight: "1" }}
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
      </section>
      <section>
       <h1 className=" mt-30 text-center font-medium text-[40px] font-['Radio Canada Big', serif]">Our Values</h1>
       <div className=" grid grid-cols-3 gap-4 mt-10 w-[96.87%] max-w-375 mx-auto">
         <Card1
            icon={icon}
            para="We believe better decisions start with better data—measured, visible, and trusted."
            heading="Clarity drives action"
            color="#F6F8FB"
          />
          <Card1
            icon={icon2}
            para="We build tools that help teams connect the dots between operations, impact, and accountability."
            heading="Sustainability is a systems problem"
            color="#F6F8FB"

          />
          <Card1
            icon={icon3}
            para="We support real-world momentum—helping organizations move from ambition to measurable change."
            heading="Progress over perfection"
            color="#F6F8FB"

          />
       </div>
      </section>
    </div>
  );
};

export default About;
