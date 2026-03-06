import { useState } from "react";
import "../styles/projects.css";
import rashitha from "../assets/rashitha.png";
import sat from "../assets/sat.png";

function Projects() {

const [selectedProject, setSelectedProject] = useState(null);

const projects = [

{
title: "SecondBrain",
image: rashitha,
github:"https://github.com/Rashithakoppurouthu/SecondBrain-Project/tree/main",

tech: ["TypeScript","React","Node.js","+4 more"],
description:
"SecondBrain is a modern web application to save, organize, and share your favorite content.",

details:{
techStack:[
"TypeScript",
"React",
"Node.js",
"Express.js",
"MongoDB",
"TailwindCSS",
"JWT Authentication"
],

about:
"SecondBrain is a vibrant and modern web application to save, organize, and share your favorite content.",

features:[
"Save and organize content links from YouTube, Twitter, etc.",
"Share curated collections with others",
"Modern and vibrant user interface",
"Secure user authentication with JWT"
]
}
},

{
title: "BizNova",
image: sat,
github:"https://github.com/Rashithakoppurouthu/BIZNOVA",

tech: ["React","TailwindCSS","Node.js","+3 more"],
description:
"BizNova is a full-stack business management and growth platform designed to help startups and enterprises manage operations and track progress.",

details:{
techStack:[
"React",
"TailwindCSS",
"TypeScript",
"Node.js",
"Express.js",
"MongoDB"
],

about:
"BizNova is a modern business management platform that helps companies manage workflows and scale efficiently.",

features:[
"Secure authentication and role-based access",
"Dynamic dashboards with real-time data",
"RESTful APIs for scalable backend operations",
"CRUD operations with MongoDB integration",
"Modern responsive UI"
]
}
}

];

return (

<section className="projects" id="projects">

<h2 className="projects-title">
Featured <span>Projects</span>
</h2>

<p className="projects-sub">
These are some of my recent projects. Each one has helped me learn and grow as a developer.
</p>

<div className="projects-grid">

{projects.map((project,index)=>(
<div
className="project-card"
key={index}
onClick={()=>setSelectedProject(project)}
>

<div className="project-image">
<img src={project.image} alt={project.title}/>
</div>

<div className="project-info">

<h3>{project.title}</h3>

<div className="project-tech">
{project.tech.map((t,i)=>(
<span key={i}>{t}</span>
))}
</div>

<p>{project.description}</p>

<button
className="view-btn"
onClick={(e)=>{
e.stopPropagation();
setSelectedProject(project);
}}
>
View Details →
</button>

</div>

</div>
))}

</div>

{/* MODAL */}

{selectedProject && (

<div className="modal-overlay">

<div className="modal">

<button
className="close-btn"
onClick={()=>setSelectedProject(null)}
>
✕
</button>

<div className="modal-left">
<img src={selectedProject.image} alt={selectedProject.title}/>
</div>

<div className="modal-right">

<h2>{selectedProject.title}</h2>

<div className="modal-tech">
{selectedProject.details.techStack.map((t,i)=>(
<span key={i}>{t}</span>
))}
</div>

<p>{selectedProject.details.about}</p>

<h4>Key Features</h4>

<ul>
{selectedProject.details.features.map((f,i)=>(
<li key={i}>{f}</li>
))}
</ul>

<div className="modal-buttons">

<a
className="source-btn"
href={selectedProject.github}
target="_blank"
rel="noopener noreferrer"
>
Source Code
</a>

<button
className="demo-btn"
onClick={() => setSelectedProject(null)}
>
Live Demo
</button>

</div>

</div>

</div>

</div>

)}

</section>

);
}

export default Projects;