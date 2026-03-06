import Navbar from "./components/navbar";
import Home from "./components/Home";
import About from "./components/About";

import Education from "./components/Education";
import Skills from "./components/skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Home />
        <About />
        <Education />
         <Skills/>
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;