import "../styles/education.css";
import { FaGraduationCap } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { BsCalendarEvent } from "react-icons/bs";

function Education() {
  return (
    <section className="education" id="education">

      <h2 className="edu-title">
        My <span>Education</span>
      </h2>

      <div className="edu-container">

        {/* BTECH */}
        <div className="edu-card">

          <div className="edu-top">
            <div className="edu-degree">
              <FaGraduationCap className="edu-icon" />
              <span>B.Tech in Artificial Intelligence & Machine Learning</span>
            </div>

            <div className="edu-year">
              <BsCalendarEvent /> 2023 – 2027
            </div>
          </div>

          <h3>Vignan's Foundation for Science,Technology & Research</h3>

          <div className="edu-bottom">
            <span className="location">
              <MdLocationOn /> Guntur, India
            </span>

            <span className="score">CGPA: 8.4</span>
          </div>

        </div>

        {/* INTERMEDIATE */}
        <div className="edu-card">

          <div className="edu-top">
            <div className="edu-degree">
              <FaGraduationCap className="edu-icon" />
              <span>Higher Secondary Certificate (HSC)</span>
            </div>

            <div className="edu-year">
              <BsCalendarEvent /> 2021 – 2023
            </div>
          </div>

          <h3>Narayana Junior College, Visakhapatnam</h3>

          <div className="edu-bottom">
            <span className="location">
              <MdLocationOn /> Andhra Pradesh, India
            </span>

            <span className="score">Score: 97.9%</span>
          </div>

        </div>

        {/* SCHOOL */}
        <div className="edu-card">

          <div className="edu-top">
            <div className="edu-degree">
              <FaGraduationCap className="edu-icon" />
              <span>Secondary School Certificate (SSC)</span>
            </div>

            <div className="edu-year">
              <BsCalendarEvent /> 2011 – 2021
            </div>
          </div>

          <h3>Narayana E-Techno School, Narasannapeta</h3>

          <div className="edu-bottom">
            <span className="location">
              <MdLocationOn /> Andhra Pradesh, India
            </span>

            <span className="score">Score: 100%</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;