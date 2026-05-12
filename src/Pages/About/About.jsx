import React from "react";
import Header from "../../components/Header/Header";
import aboutImg from "../../assets/about.png.png";
import Button from "../../components/button/Button";
import Card1 from "../../components/cards/Card1";
import icon from "../../assets/Icon.png";
import icon2 from "../../assets/Icon2.png";
import icon3 from "../../assets/Icon3.png";
import founder from "../../assets/founder.png";
import Teamtable from "../../components/Teamtable/Teamtable";
import Footer from "../../components/Footer/Footer";

const About = () => {
  return (
    <div>
      <Header />
      <section>
        <div className="  w-full flex gap-4 items-center justify-center">
          <div className=" flex-1">
            <img src={aboutImg} alt="" />
          </div>
          <div className="flex-1 flex justify-center items-center">
            <div className=" w-118.75 ml-16 align-middle">
              <p className=" text-[#6C6C6C] text-[20px] font-normal" style={{ fontFamily: "'Source Serif Pro', serif" }}>
                our mission
              </p>
              <h1
                className=" text-[40px] font-medium mt-4 w-full"
                style={{ letterSpacing: "-0.03em", lineHeight: "1", fontFamily: "'Radio Canada Big', sans-serif" }}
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
        <h1 className=" mt-30 text-center font-medium text-[40px]" style={{ fontFamily: "'Radio Canada Big', serif" }}>
          Our Values
        </h1>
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

      <section className=" mt-40  w-[96.87%] max-w-375 mx-auto">
        <div className=" flex gap-4 items-center justify-center w-full">
          <div className=" flex-1">
            <img src={founder} alt="Founder" />
          </div>
          <div className=" flex-1 flex justify-center items-center">
            <div className=" w-133 mx-auto">
              <h4
                className=" text-[20px] font-normal text-[#6C6C6C]"
                style={{ lineHeight: "120%", fontFamily: "'Source Serif Pro', serif" }}
              >
                Founder’s story
              </h4>
              <h1
                className=" text-[56px] font-medium mt-2"
                style={{ letterSpacing: "-0.03em", lineHeight: "1", fontFamily: "'Radio Canada Big', serif" }}
              >
                Eunji Park
              </h1>
              <p className=" text-[20px] font-normal mt-14" style={{ fontFamily: "'Source Serif Pro', serif" }}>
                Eunji founded Aetherfield with one goal: to help companies take
                climate action without waiting for a perfect plan. With a
                background in environmental systems and software design, she’s
                spent the past decade building tools that turn impact goals into
                real-world outcomes. She still insists on biking to every
                investor meeting.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className=" py-30 px-25 bg-[#F6F8FB] w-full">
        <div>
          <h1 className=" text-[40px] font-medium font-['Radio Canada Big', serif]">
            Meet the Team
          </h1>
          <div className=" w-full">
            <Teamtable />
          </div>
        </div>
      </section>
      <section className=" py-30">
        <h1 className=" text-center text-[40px] font-medium font-['Radio Canada Big', serif]">
          We’re hiring! Want to join the team?
        </h1>
        <div className=" flex justify-center mt-8">
          <Button text={"View open roles"} />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;
