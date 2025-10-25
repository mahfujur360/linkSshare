import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetch("skills.json")
      .then((res) => res.json())
      .then((data) => setSkills(data));
  }, []);
  return (
    <section className="py-12 bg-base-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2 text-[#F59E0B]">
          Popular Skills
        </h2>
        <p className="text-gray-100 mb-10">
          Explore top-rated skills offered by local experts and passionate
          learners.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <div key={skill.skillId} className="card bg-base-200 shadow-xl">
              <figure>
                <img
                  src={skill.image}
                  alt={skill.skillName}
                  className="w-full h-48 object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title">{skill.skillName}</h3>
                <div className="flex items-center justify-around">
                  <p className="text-sm text-gray-300">
                    Rating: ⭐ {skill.rating}
                  </p>
                  <p className="font-semibold">Price: ${skill.price}</p>
                </div>
                <div className="card-actions justify-center">
                  <Link
                    to={`/skill/${skill.skillId}`}
                    className="btn text-white"
                    style={{ backgroundColor: "#F59E0B" }}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
