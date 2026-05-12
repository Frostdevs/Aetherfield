import React from "react";
import Header from "../../components/Header/Header";
import journalimg from "../../assets/journal.png";
import one from "../../assets/one.png";
import two from "../../assets/two.png";
import three from "../../assets/three.png";
import four from "../../assets/four.png";
import five from "../../assets/five.png";
import six from "../../assets/six.png";
import JournalP from "../../components/cards/JournalP";
import Footer from "../../components/Footer/Footer";
import Sub from "../../components/Footer/Sub";
import { motion } from "motion/react";
import { div } from "motion/react-client";

const Journal = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, 
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const journalData = [
    {
      journalimg: one,
      role: "How to Build a Climate-Ready Data Stack",
      detail: "Insights",
      time: "4 min",
      description:
        "A practical guide for sustainability teams on integrating emissions, waste, and energy data into modern workflows.",
      Id: 1,
    },
    {
      journalimg: two,
      role: "Sustainability Isn’t a Side Project: Making Impact Operational",
      detail: "Strategy",
      time: "7 min",
      description:
        "Why climate goals belong in your core roadmap—not just in the annual ESG report.",
      Id: 2,
    },
    {
      journalimg: three,
      role: "Inside the Aetherfield Model: How We Turn Data Into Action",
      detail: "Insights",
      time: "5 min",
      description:
        "A behind-the-scenes look at our platform logic, system architecture, and sustainability reasoning.",
      Id: 3,
    },
    {
      journalimg: four,
      role: "From Spreadsheets to Systems: The Evolution of Climate Reporting",
      detail: "Tooling",
      time: "6 min",
      description:
        "Why legacy tools aren’t enough—and what the next generation of reporting looks like.",
      Id: 4,
    },
    {
      journalimg: five,
      role: "Carbon Accounting: Myths, Models, and Must-Haves",
      detail: "Tooling",
      time: "6 min",
      description:
        "Debunking common assumptions and offering a framework for getting it right.",
      Id: 5,
    },
    {
      journalimg: six,
      role: "Seeing Clearly: Designing Feedback Loops for Sustainable Growth",
      detail: "Strategy",
      time: "4 min",
      description:
        "Building responsive systems that keep sustainability strategy adaptive and actionable.",
      Id: 6,
    },
  ];

  return (
    <div>
      <Header />
      <motion.div
        className=" mx-auto place-self-center max-w-375 w-[96.875%] mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.img
          src={journalimg}
          alt="journal hero image"
          className="w-[95%] place-self-center max-w-375 mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 3 }}
        />
      </motion.div>
      <div className=" pt-20  max-w-385 w-[96.875%] mx-auto">
        <h2 className=' text-center text-[40px]/[100%] font-medium' style={{ fontFamily: "'Radio Canada Big', sans-serif" }}>
          Latest articles
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }} // trigger when 10% visible
          className=" grid grid-cols-2 place-self-center gap-x-4 gap-y-20 mt-10 pb-30"
        >
          {journalData.map((Data, Id) => (
            <motion.div>
              <JournalP key={Id} {...Data} variants={cardVariants} />
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div>
        <Sub
          btext="Sign up to newsletter"
          question="Subscribe to Aetherfield Journal"
        />
      </div>
      <Footer />
    </div>
  );
};

export default Journal;
