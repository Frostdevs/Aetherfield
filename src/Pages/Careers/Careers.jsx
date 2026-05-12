import { div } from "motion/react-client";
import React, { useState } from "react";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const Careers = () => {
  const jobListings = [
    {
      id: 1,
      title: "UX Designer",
      location: "San Francisco, CA",
      type: "Contract",
      description:
        "Shape the tools that drive climate intelligence. We'll lead cross-functional teams to build thoughtful, scalable solutions for sustainability-forward organizations.",
    },
    {
      id: 2,
      title: "Data Scientist",
      location: "Denver, CO",
      type: "Full-time",
      description:
        "Help build the intelligence layer for climate action. You'll turn complex sustainability data into clear, actionable insights for enterprise teams.",
    },
    {
      id: 3,
      title: "Product Manager",
      location: "Seattle, WA",
      type: "Full-time",
      description:
        "Shape the tools that drive climate intelligence. We'll lead cross-functional teams to build thoughtful, scalable solutions for sustainability-forward organizations.",
    },
    {
      id: 4,
      title: "Open application",
      location: "Denver, CO",
      type: "Full-time",
      description:
        "Don't see your role available? Apply for an open application!",
      isOpen: true,
    },
  ];

  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-linear-to-b from-blue-200 via-blue-100 to-amber-50 pt-35 md:py-20">
        <div>
          <h1 className=" text-[80px] font-['Source Serif Pro'] text-center">Careers at</h1>
          <h2 className=" text-[80px] font-['Radio Canada Big', sans-serif] text-center">Aetherfield</h2>
        </div>
          
      </div>
      <Footer />
    </div>
  );
};

export default Careers;
