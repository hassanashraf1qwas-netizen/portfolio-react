import Navbar from "../../components/layout/Navbar";

import HeroSection from "../../components/sections/HeroSection";
import AboutSection from "../../components/sections/AboutSection";
import SkillsSection from "../../components/sections/SkillsSection";
import ProjectsSection from "../../components/sections/ProjectsSection";
import ScrollProgress from "../../components/ui/ScrollProgress";
import ServicesSection from "../../components/sections/ServicesSection";
import ExperienceSection from "../../components/sections/ExperienceSection";
import TestimonialsSection from "../../components/sections/TestimonialsSection";
import ContactSection from "../../components/sections/ContactSection";

import Footer from "../../components/layout/Footer";

import CustomCursor from "../../components/ui/CustomCursor";
import LoaderScreen from "../../components/ui/LoaderScreen";
import PageTransition from "../../components/animations/PageTransition";
import ScrollTopButton from "../../components/ui/ScrollTopButton";


const Home = () => {
  return (
    <>

      <ScrollProgress />

      <PageTransition>

      <LoaderScreen />

      <CustomCursor />

      <Navbar />

      <HeroSection />

      <ServicesSection />

      <TestimonialsSection />

      <ExperienceSection />

      <AboutSection />

      <SkillsSection />

      <ProjectsSection />

      <ContactSection />

      <Footer />

      </PageTransition>

      <ScrollTopButton />
    </>
  );
};

export default Home;