import provider1 from "../../../assets/provider1.jpeg";
import provider2 from "../../../assets/provider2.jpeg";
import provider3 from "../../../assets/provider3.jpeg";
const providers = [
  {
    id: 1,
    name: "Alex Martin",
    rating: 4.8,
    skills: ["Guitar", "Music Theory"],
    image: provider1,
  },
  {
    id: 2,
    name: "Sophie Chan",
    rating: 4.9,
    skills: ["Yoga", "Meditation"],
    image: provider2,
  },
  {
    id: 3,
    name: "David Kim",
    rating: 4.7,
    skills: ["Web Development", "JavaScript"],
    image: provider3,
  },
];
const TopRatedProviders = () => {
  return (
    <section className="py-12 bg-base-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2 text-[#F59E0B]">
          Top Rated Providers
        </h2>
        <p className="text-gray-300 mb-10">
          Meet our highly rated skill providers in your area.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {providers.map((provider) => (
            <div key={provider.id} className="card bg-base-200 shadow-xl">
              <figure>
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-full h-48 object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title">{provider.name}</h3>
                <p className="text-sm text-gray-300">
                  Rating: ⭐ {provider.rating}
                </p>
                <p className="text-sm text-gray-300">
                  Skills: {provider.skills.join(", ")}
                </p>
                <div className="card-actions justify-end">
                  <button
                    className="btn text-white"
                    style={{ backgroundColor: "#F59E0B" }}
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRatedProviders;
