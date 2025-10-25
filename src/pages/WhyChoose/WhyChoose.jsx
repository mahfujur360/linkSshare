import React from "react";

const featuresData = [
  {
    icon: "🎓",
    title: "Expert Instructors",
    description:
      "Learn from industry professionals who have real-world experience.",
  },
  {
    icon: "💻",
    title: "Flexible Learning",
    description: "Access courses anytime, anywhere — learn at your own pace.",
  },
  {
    icon: "🏆",
    title: "Certifications",
    description:
      "Earn certificates to showcase your skills and boost your career.",
  },
  {
    icon: "🤝",
    title: "Community Support",
    description: "Join our active community and get help whenever you need it.",
  },
  {
    icon: "📈",
    title: "Track Progress",
    description:
      "Monitor your growth and improve consistently with progress tracking.",
  },
  {
    icon: "🌐",
    title: "Global Courses",
    description:
      "Access a wide variety of courses from experts around the world.",
  },
];

const ExtraSection = () => {
  return (
    <section className="bg-gray-900 py-16 px-4 md:px-12 text-white">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F59E0B]">
          Why Choose SkillLink?
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Learn from the best instructors, improve your skills, and achieve your
          goals.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuresData.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-yellow-500/50 transition duration-300"
          >
            <div className="text-yellow-500 mb-4 text-4xl">{feature.icon}</div>
            <h3 className="text-[#F59E0B] font-semibold text-xl mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExtraSection;
