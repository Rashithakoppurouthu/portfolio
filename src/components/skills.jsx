import { useState, useRef } from "react";
import "../styles/skills.css";

function Skills() {

const [active, setActive] = useState("all");
const skillsRef = useRef(null);

const changeTab = (tab) => {
  setActive(tab);

  // Scroll back to skills heading
  skillsRef.current.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};

const skills = [
  { name: "C", category: "languages" },
  { name: "C++", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "TypeScript", category: "languages" },

  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },

  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "PostgreSQL", category: "backend" },

  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Kaggle", category: "tools" },
  { name: "Postman", category: "tools" }
];

const filteredSkills =
  active === "all"
    ? skills
    : skills.filter((skill) => skill.category === active);

return (

<section className="skills" id="skills" ref={skillsRef}>

<h2 className="skills-title">
  My <span>Skills</span>
</h2>

<div className="skills-tabs">

<button
className={active==="all" ? "active" : ""}
onClick={()=>changeTab("all")}
>
All Skills
</button>

<button
className={active==="languages" ? "active" : ""}
onClick={()=>changeTab("languages")}
>
Languages
</button>

<button
className={active==="frontend" ? "active" : ""}
onClick={()=>changeTab("frontend")}
>
Frontend
</button>

<button
className={active==="backend" ? "active" : ""}
onClick={()=>changeTab("backend")}
>
Backend
</button>

<button
className={active==="tools" ? "active" : ""}
onClick={()=>changeTab("tools")}
>
Tools & Platforms
</button>

</div>

<div className="skills-grid">

{filteredSkills.map((skill,index)=>(
<div className="skill-card" key={index}>
  <h3>{skill.name}</h3>
</div>
))}

</div>

</section>

);
}

export default Skills;