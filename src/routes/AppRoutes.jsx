import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";

import Projects from "../pages/Projects/Projects";

import ProjectDetails from "../pages/ProjectDetails/ProjectDetails";

import About from "../pages/About/About";

import Contact from "../pages/Contact/Contact";

import NotFound from "../pages/NotFound/NotFound";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route
        path="/projects"
        element={<Projects />}
      />

      <Route
        path="/projects/:id"
        element={<ProjectDetails />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
};

export default AppRoutes;