import Navbar from "../../components/layout/Navbar";

import Footer from "../../components/layout/Footer";

import ProjectsSection from "../../components/sections/ProjectsSection";

import PageTransition from "../../components/animations/PageTransition";

const Projects = () => {
  return (
  <PageTransition>

    <Navbar />

    <div className="pt-32">

      <ProjectsSection />

    </div>

    <Footer />

  </PageTransition>
);
};

export default Projects;