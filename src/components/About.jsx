import "../styles/about.css";
import rash from "../assets/rash.jpeg";
import { FaCode, FaBrain, FaBriefcase } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <h1 className="about-title">
        About <span>Me</span>
      </h1>

      <div className="about-container">

        <div className="about-left">
          <h2>
            Passionate Full-Stack Developer & Competitive Programmer
          </h2>

          <p>
            I design elegant, well-structured solutions to real-world challenges
            and actively explore emerging technologies to refine my skills.
          </p>

          <p>
            I strive to adapt and thrive in the fast-paced tech ecosystem
            while building impactful and scalable web applications.
          </p>

          <div className="about-buttons">

            <button className="touch-btn">
              Get In Touch
            </button>

            <a href="#home">
              <button className="cv-btn">
                Download CV
              </button>
            </a>

          </div>
        </div>

        <div className="about-right">
          <img src={rash} alt="Rashitha" />
        </div>

      </div>

      {/* WHAT I DO SECTION */}

      <div className="services">

        <h2 className="services-title">
          What I <span>Do</span>
        </h2>

        <div className="services-container">

          <div className="service-card">
            <div className="icon">
              <FaCode />
            </div>

            <h3>Full-Stack Development</h3>

            <p>
              Designing and building scalable, responsive web applications using
              modern technologies like React, Node.js, and Next.js. Focused on
              clean architecture, performance optimization, reusable components,
              and seamless frontend–backend integration, with a growing interest
              in AI-powered tools and APIs.
            </p>
          </div>

          <div className="service-card">
            <div className="icon">
              <FaBrain />
            </div>

            <h3>Core CS & Problem Solving</h3>

            <p>
              Solving Data Structures and Algorithms problems to strengthen
              logical thinking and optimization skills, while applying solid
              Operating Systems knowledge—processes, threads, memory management,
              scheduling, and concurrency—to write efficient, reliable, and
              system-aware software.
            </p>
          </div>

          <div className="service-card">
            <div className="icon">
              <FaBriefcase />
            </div>

            <h3>Project Management & Execution</h3>

            <p>
              Planning and executing projects with a focus on clean implementation,
              maintainability, and user impact. Experienced in breaking down
              complex problems, following agile practices, and continuously
              exploring AI-assisted workflows to improve development efficiency.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;