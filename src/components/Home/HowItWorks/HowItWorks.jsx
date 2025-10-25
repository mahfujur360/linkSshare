import React from "react";
import { FaConnectdevelop, FaStar } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

const steps = [
  {
    id: 1,
    title: "Browse Skills",
    description:
      "Explore various skills offered by local providers in your area.",
    icon: <IoSearch />,
  },
  {
    id: 2,
    title: "Connect & Book",
    description:
      "Contact providers directly and book a session that fits your schedule.",
    icon: <FaConnectdevelop />,
  },
  {
    id: 3,
    title: "Learn & Rate",
    description:
      "Enjoy learning, improve your skills, and leave feedback for providers.",
    icon: <FaStar />,
  },
];

const HowItWorks = () => {
  return (
    <section className="py-12 bg-base-200">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2 text-[#F59E0B]">How It Works</h2>
        <p className="text-gray-500 mb-10">
          Follow these simple steps to get started with skill sharing.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="card bg-base-100 shadow-lg p-6 flex flex-col items-center cursor-pointer hover:bg-base-200 transition"
            >
              <span className="text-8xl text-[#F59E0B]">{step.icon}</span>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-500 text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
