import React from "react";
import Header from "../../components/Header/Header";
import Button from "../../components/button/Button";
import Hero from "../../assets/Heroimage.png";
import Eimage from "../../assets/Image.png";
import abstract from "../../assets/bg.png";
import icon from "../../assets/Icon.png";
import icon2 from "../../assets/Icon2.png";
import icon3 from "../../assets/Icon3.png";
import Card1 from "../../components/cards/Card1";
import invest from "../../assets/invest.png";
import Journalcard from "../../components/cards/Journalcard";
import journal1 from "../../assets/journal1.png";
import journal2 from "../../assets/journal2.png";
import journal3 from "../../assets/journal3.png";
import sticker from "../../assets/sticker.png";
import williams from "../../assets/williams.png";
import qoute from "../../assets/Quotation.png"
import Footer from "../../components/Footer/Footer";
import Sub from "../../components/Footer/Sub";

const Landingpage = () => {
  return (
    <div>
      <section className=" h-screen w-full bg-linear-to-b from-[#A8D3FF] to-[#FFF4DF] relative">
        <Header />
        <div className=" text-center w-257.5 mx-auto pt-35 justify-center align-middle flex flex-col">
          <h1 className=' text-[80px]/[100%]' style={{ fontFamily: "'Source Serif 4', serif" }}>
            {" "}
            Sustainability insights,{" "}
          </h1>
          <span className=' text-[80px]/[100%] font-semibold mt-0' style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
            built for business
          </span>
          <p className=" text-[20px]/[120%] mt-4" style={{ fontFamily: "'Source Serif 4', serif" }}>
            {" "}
            Track impact, reduce emissions, and accelerate progress—with clarity
            and confidence.
          </p>
          <div className=" flex w-98.5 mt-8 justify-between mx-auto">
            <Button text="Request a demo" />
            <Button text="Explore the Platform" />
          </div>
        </div>
      </section>
      <div className=" absolute top-116.5 left-[50%] transform-[translateX(-50%)]">
        <img src={Hero} alt="" />
      </div>
      <section className=" mt-[210.65px] py-30 w-full">
        <h2 className=" text-[40px]/[100%] font-medium w-153 text-center mx-auto" style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
          Everything you need to measure, model, and act on sustainability
        </h2>
        <div className=" flex  mt-10 mx-auto justify-between w-[79%] gap-10">
          <div className=" w-173.25">
            <img src={Eimage} alt="adpic" className=" h-full w-full" />
          </div>
          <div className=" w-[60%]">
            <div className=" py-6 border-t border-t-[#DBE0EC] border-solid w-full">
              <div className=" flex w-full justify-between">
                <p className=" font-medium text-[20px]" style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
                  Track
                </p>{" "}
                <span className=' text-[14px] text-[#6C6C6C]' style={{ fontFamily: "'Geist Mono', monospace" }}>
                  001
                </span>
              </div>
              <p className=' text-[20px]' style={{ fontFamily: "'Source Serif 4', serif" }}>
                Emissions, energy, and waste across your value chain
              </p>
            </div>
            <div className=" py-6 border-t border-t-[#DBE0EC] border-solid">
              <div className=" flex w-full justify-between">
                <p className=" font-medium text-[20px]" style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
                  Model
                </p>{" "}
                <span className=' text-[14px] text-[#6C6C6C]' style={{ fontFamily: "'Geist Mono', monospace" }}>
                  002
                </span>
              </div>
              <p className=' text-[20px]' style={{ fontFamily: "'Source Serif 4', serif" }}>
                Forecast performance and goal alignment
              </p>
            </div>
            <div className=" py-6 border-t border-t-[#DBE0EC] border-solid">
              <div className=" flex w-full justify-between">
                <p className=" font-medium text-[20px]" style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
                  Report
                </p>{" "}
                <span className=' text-[14px] text-[#6C6C6C]' style={{ fontFamily: "'Geist Mono', monospace" }}>
                  003
                </span>
              </div>
              <p className=' text-[20px]' style={{ fontFamily: "'Source Serif 4', serif" }}>
                Generate ESG disclosures, automate frameworks
              </p>
            </div>
            <div className=" py-6 border-y border-y-[#DBE0EC] border-solid">
              <div className=" flex w-full justify-between">
                <p className=" font-medium text-[20px]" style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
                  Act
                </p>{" "}
                <span className=' text-[14px] text-[#6C6C6C]' style={{ fontFamily: "'Geist Mono', monospace" }}>
                  004
                </span>
              </div>
              <p className=' text-[20px]' style={{ fontFamily: "'Source Serif 4', serif" }}>
                Surface insights and operational next steps
              </p>
            </div>
            <div className=" mt-6">
              <Button text="Explore features" />
            </div>
          </div>
        </div>
      </section>
      <section
        className=" mt-30 py-30 w-full max-w-7xl bg-cover bg-center mx-auto"
        style={{ backgroundImage: `url(${abstract})` }}
      >
        <h1 className=' text-[80px]/[100%] w-200 text-center mx-auto' style={{ fontFamily: "'Source Serif 4', serif" }}>
          Built for clarity{" "}
          <span className=' text-[80px]/[100%] font-semibold' style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
            Designed for action
          </span>
        </h1>
        <div className=" flex mt-10 px-5 gap-4">
          <Card1
            icon={icon}
            para="We believe better decisions start with better data—measured, visible, and trusted."
            heading="Clarity drives action"
            color='white'
          />
          <Card1
            icon={icon2}
            para="We build tools that help teams connect the dots between operations, impact, and accountability."
            heading="Sustainability is a systems problem"
            color='white'
          />
          <Card1
            icon={icon3}
            para="We support real-world momentum—helping organizations move from ambition to measurable change."
            heading="Progress over perfection"
            color='white'
          />
        </div>
      </section>
      <section className=" py-30 flex align-middle justify-center">
        <div className=" bg-[#F6F8FB] p-5 flex w-full max-w-245 gap-10 rounded-2xl">
          <img src={invest} alt="case study" />
          <div className=" self-center">
            <h3 className=" font-['Radio Canada Big', serif] font-medium text-[20px]">
              Why Acme Inc chose Aetherfield
            </h3>
            <p className=" text-[18px] mt-4 mb-8" style={{ fontFamily: "'Source Serif 4', serif" }}>
              With fragmented data and growing reporting pressure, Acme turned
              to Aetherfield to streamline their ESG workflows. The result?
              Faster decisions, fewer spreadsheets, and 34% more coverage.
            </p>
            <Button text="Read case study" word="none" value="12px" />
          </div>
        </div>
      </section>
      <section className=" flex align-middle justify-center relative">
        <div className=" w-155">
          <h2 className=' text-[40px]/[100%] font-medium text-center' style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
            From the journal
          </h2>
          <div className=" mt-10 mb-6">
            <Journalcard
              journalimg={journal1}
              title="How to Build a Climate-Ready Data Stack"
              Details="Insights"
              time="4 min"
            />
            <Journalcard
              journalimg={journal2}
              title="Sustainability Isn’t a Side Project: Making Impact Operational"
              Details="Insights"
              time="7 min"
            />
            <Journalcard
              journalimg={journal3}
              title="Inside the Aetherfield Model: How We Turn Data Into "
              Details="Insights"
              time="5 min"
              bottom=" 1px #DBE0EC solid"
            />
          </div>
          <div className=" place-self-center">
            <Button text="view all articles" word="none" value="12px" />
          </div>
        </div>
        <div className=" absolute -top-7.25 left-40.75">
          <img src={sticker} alt="sticker" />
        </div>
      </section>
      <section className="py-30">
        <div className=" flex place-self-center max-w-375 mx-auto justify-between w-[96.87%]">
          <div className="w-full max-w-185.5">
            <img src={williams} alt="williams" className=" w-full h-[848.69px]" />
          </div>
          <div className=" flex flex-col gap-14 self-center w-full max-w-185.5 px-26.25">
            <img src={qoute} alt="" className=" h-5 w-6 "/>
            <h4 className=' text-[40px]/[100%] font-medium w-full' style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
              We finally moved past spreadsheets and guesswork. Now we have real
              data to guide real decisions.
            </h4>
            <div>
              <h5 className=' text-[20px]/[100%] font-medium' style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>Elliot Williams</h5>
              <p className=' text-[20px] text-[#6C6C6C]' style={{ fontFamily: "'Source Serif Pro', serif" }}>Head of Sustainability, Flux Materials</p>
            </div>
          </div>
        </div>
      </section>
     <Sub btext='Request a demo' question='Ready to operationalize your sustainability goals?'/>
      <Footer/>
    </div>
  );
};

export default Landingpage;
