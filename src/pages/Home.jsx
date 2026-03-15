import Metadata from "../components/Metadata";
import Hero from "../components/sections/Hero";
import AboutSection from "../components/sections/About";
import WorkedWith from "../components/sections/WorkedWith";
import Tools from "../components/sections/Tools";
import LatestProjects from "../components/sections/LatestProjects";
import ContactForm from "../components/sections/ContactForm";

const Introduction = () => {
  return (
    <>
      <div className="page-body">
        <Hero />
        <WorkedWith />
        <Tools />
        <LatestProjects />
        <AboutSection />
        <ContactForm />
      </div>
      <Metadata />
    </>
  );
};

export default Introduction;
