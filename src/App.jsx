
import Atmosphere from "./components/Atmosphere";
import Header from "./components/Header";
import PortfolioSidebar from "./components/PortfolioSidebar";
import TechnicalSkills from "./components/TechnicalSkills";
import ContactSection from "./components/ContactSection";
import WorkExperience from "./components/WorkExperience";
import ProjectsGallery from "./components/ProjectsGallery";
import "./App.css";

function App() {
  return (
    <>
        <Atmosphere />
        <Header className=""/>
        <section id="hero-badge" className="hero container page-px relative flex flex-col justify-center section-pad-hero hero-fold max-md:pt-[80px]! max-md:pb-[72px]!" >
          <p className="hero-badge">
            <span aria-hidden="true" className="hero-badge-dot"></span>
            Ready for New Challenges
          </p>

          <h1>
             Ganesh Bagul
          </h1>

          <p className="hero-description">
              E-Learning Developer and Graphic Designer
          </p>
          <div className="mb-1">Seeking a challenging carrer in the field of e-learning within a progressive organization. <br />
          My aim to be a part of 
                  a dyanamic team that actively contributes to organization growth and success. 
                  <br></br>I strive to gain professional through meaningful contributions. i m also eager to continuously update knowledge and enhance my skills.</div>

          <a className="text-decoration-none d-inline-block mt-5 me-3 hero-button" href="#projects">
           View Projects ↗
          </a>
           <a className="text-decoration-none hero-button" href="#contact">
           Lets Connects ↗
          </a>
        </section>
        <PortfolioSidebar />
        <TechnicalSkills />
        <ProjectsGallery />
        <WorkExperience />
        <ContactSection />
       
        

    </>
  );
}

export default App;
