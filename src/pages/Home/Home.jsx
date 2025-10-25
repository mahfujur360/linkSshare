import Hero from "../../components/Home/Hero/Hero";
import HowItWorks from "../../components/Home/HowItWorks/HowItWorks";
import Skills from "../../components/Home/Skills/Skills";
import TopRatedProviders from "../../components/Home/TopRatedProviers/TopRatedProviders";
import WhyChoose from "../WhyChoose/WhyChoose";
const Home = () => {
  return (
    <div>
      <Hero />
      <Skills />
      <TopRatedProviders />
      <HowItWorks />
      <WhyChoose />
    </div>
  );
};

export default Home;
