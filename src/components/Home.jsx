import "../styles/home.css";
import { FaReact, FaNodeJs, FaHtml5 } from "react-icons/fa";
import { SiNextdotjs, SiJavascript } from "react-icons/si";

function Home() {
  return (
    <section className="home" id="home">
      <div className="left">
        <h1>
          Hello, I'm <br />
          <span>Rashitha</span>
        </h1>

        <p>
          A passionate <b>Web Developer</b> specializing in building responsive,
          scalable and high-performance applications with a strong foundation
          in <b> Data Structures and Algorithms</b>.
        </p>

        <p>
          Actively engaged in competitive programming and interested in
          integrating <b>AI-powered tools</b> into web products to create
          smarter and more efficient user experiences.
        </p>

        <button className="contact-btn" type="button" aria-label="Contact me for more information">
          Contact Me
        </button>

      </div>
      <div className="right">
        <div className="image-circle">
          <img
            src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
            alt="Rashitha's avatar"
          />
          <div className="icon react"><FaReact /></div>
          <div className="icon js"><SiJavascript /></div>
          <div className="icon next"><SiNextdotjs /></div>
          <div className="icon node"><FaNodeJs /></div>
          <div className="icon html"><FaHtml5 /></div>
        </div>
      </div>
    </section>
  );
}

export default Home;