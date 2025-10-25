import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const SkillDetails = () => {
  const [skill, setSkill] = useState({});
  const [formData, setFormData] = useState({ name: "", email: "" });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Submitted Successfully!", {
      position: "top-center",
      duration: 3000,
    });
    setFormData({ name: "", email: "" });
  };

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        const skillId = window.location.pathname.split("/").pop();
        const foundSkill = data.find(
          (skill) => skill.skillId.toString() === skillId
        );
        setSkill(foundSkill || {});
      });
  }, []);
  return (
    <div className="bg-base-100 py-12 px-10">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="relative rounded-2xl overflow-hidden shadow-xl">
          <img
            src={skill.image}
            alt={skill.skillName}
            className="w-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <span className="absolute top-4 left-4 bg-[#F59E0B] text-white px-4 py-1 rounded-full text-sm font-semibold">
            {skill.category}
          </span>
        </div>
        <div className="space-y-5">
          <h1 className="text-4xl font-bold text-[#F59E0B]">
            {skill.skillName}
          </h1>

          <div className="flex flex-wrap gap-4 text-gray-600 text-white">
            <p>
              <strong>Provider:</strong> {skill.providerName}
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href={`mailto:${skill.providerEmail}`}
                className="text-[#F59E0B] underline"
              >
                {skill.providerEmail}
              </a>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-lg font-semibold">
              💰 Price: <span className="text-[#F59E0B]">${skill.price}</span>
            </p>
            <p className="text-lg font-semibold">
              ⭐ Rating: <span className="text-[#F59E0B]">{skill.rating}</span>
            </p>
            <p className="text-lg font-semibold">
              🎟 Slots:{" "}
              <span className="text-[#F59E0B]">{skill.slotsAvailable}</span>
            </p>
          </div>

          <p className="text-gray-100 leading-relaxed ">{skill.description}</p>
          <div className="bg-base-200 p-6 rounded-xl shadow-lg mt-6">
            <h2 className="text-2xl font-bold mb-4 text-[#F59E0B]">
              Book a Session
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input input-bordered w-full"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input input-bordered w-full"
              />
              <button
                type="submit"
                className="btn text-white mt-2"
                style={{ backgroundColor: "#F59E0B" }}
              >
                Submit
              </button>
            </form>
            <Toaster />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
