import { useState } from "react";
import { motion } from "framer-motion";

import Container from "../layout/Container";
import ProjectCard from "../common/ProjectCard";

const projects = [
  {
    id:1,
    title:"E-Commerce App",
    category:"React",
    image:"https://picsum.photos/600/400?1"
  },

  {
    id:2,
    title:"Portfolio Website",
    category:"Tailwind",
    image:"https://picsum.photos/600/400?2"
  },

  {
    id:3,
    title:"Dashboard UI",
    category:"UI/UX",
    image:"https://picsum.photos/600/400?3"
  },

  {
    id:4,
    title:"Food App",
    category:"React",
    image:"https://picsum.photos/600/400?4"
  }

];

const filters=[
  "All",
  "React",
  "Tailwind",
  "UI/UX"
];

const ProjectsSection = () => {

const [activeFilter,setActiveFilter]=useState("All");

const filteredProjects=
activeFilter==="All"
?projects
:projects.filter(
(project)=>project.category===activeFilter
);

return (

<section className="py-32">

<Container>

<div className="text-center mb-16">

<p className="text-cyan-400 uppercase tracking-[6px] mb-4">
Projects
</p>

<h2 className="text-4xl md:text-5xl font-bold">
My Projects
</h2>

</div>


<div className="flex justify-center flex-wrap gap-4 mb-16">

{filters.map((filter)=>(

<button
key={filter}
onClick={()=>setActiveFilter(filter)}
className={`px-6 py-3 rounded-full transition duration-300

${
activeFilter===filter
?"bg-cyan-500 text-black"
:"bg-white/5 border border-white/10"
}

`}
>

{filter}

</button>

))}

</div>


<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

{filteredProjects.map((project)=>(

<motion.div
key={project.id}
layout
initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

>

<ProjectCard project={project}/>

</motion.div>

))}

</div>

</Container>

</section>

);

};

export default ProjectsSection;