import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import hero1 from "../../../assets/hero3.jpg";
import hero2 from "../../../assets/hero2.jpg";
import hero3 from "../../../assets/hero1.jpg";

const slides = [
  {
    id: 1,
    image: hero1,
    title: "Unlock New Skills. Grow Locally.",
    subtitle:
      "Discover talented people near you — from guitar to coding, learn directly from local experts.",
    button: "Start Learning Now",
  },
  {
    id: 2,
    image: hero2,
    title: "Turn Your Talent Into Opportunity.",
    subtitle:
      "Teach what you love, earn money, and inspire others in your local community.",
    button: "Meet Your Instructors",
  },
  {
    id: 3,
    image: hero3,
    title: "Connect. Learn. Grow Together.",
    subtitle:
      "Join a vibrant community of learners and mentors — where knowledge flows both ways.",
    button: "Join a Class",
  },
];
const Hero = () => {
  return (
    <div>
      <Swiper
        pagination={{
          type: "progressbar",
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={true}
        modules={[Pagination, Navigation, Autoplay]}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[80vh] overflow-hidden rounded-2xl shadow-lg">
              <div
                key={slide.id}
                className="relative w-full h-full flex items-center justify-center"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative text-center text-white px-12 md:px-6 max-w-2xl">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl mb-6 opacity-90">
                    {slide.subtitle}
                  </p>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium transition">
                    {slide.button}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;
