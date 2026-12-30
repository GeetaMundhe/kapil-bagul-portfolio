
import "./PortfolioSidebar.css";
import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  BookOpenCheck,
  Bug,
  Mail,
} from "lucide-react";

function PortfolioSidebar() {
  const expertise = [
    {
      title: "Articulate Storyline 360 Specialist",
      description:
        "Custom interactions, branching & advanced JS",
    },
    {
      title: "Multimedia Developer",
      description:
        "Creates interactive digital content",
    },
    {
      title: "AI Film Maker",
      description:
        "Short videos, Animate stories and Advertisement",
    },
    {
      title: "Graphics Designer",
      description:
        "Logo design, Image editing, UI Graphics",
    },
  ];

  return (
    <section className="portfolio-layout-border">
        <div className="portfolio-layout">
      {/* LEFT SIDEBAR */}
        <aside className="portfolio-sidebar">
            <div className="sidebar-profile">
            <div className="sidebar-avatar">KB</div>

            
            <p>E-LEARNING Developer & Graphics Designer </p>
            </div>

            <div className="sidebar-details">
                <div className="sidebar-detail">
                    <BriefcaseBusiness />
                    <span>5+ Years in eLearning Industry</span>
                </div>

                <div className="sidebar-detail">
                    <GraduationCap />
                    <span>Graduation -  B.Com From YCM University</span>
                </div>

                <div className="sidebar-detail">
                    <Code2 />
                    <span>Articulate Storyline 360 Specialist</span>
                </div>

                <div className="sidebar-detail">
                    <BookOpenCheck />
                    <span>C-1008, Saiganga Society, Katraj, Undri - 411 060 </span>
                </div>

              
                <div className="sidebar-detail">
                    <Mail />
                    <span>ganeshb9146@email.com</span>
                </div>

                <div className="sidebar-detail">
                     <BookOpenCheck />
                    <span>https://www.linkedin.com/in/ganesh-bagul-b353a1208/</span>
                </div>
                
            </div>

      
      </aside>

      {/* RIGHT MAIN CONTENT */}
      <main className="portfolio-main">

        <section className="portfolio-content-section"  id="about-me">
          <div className="portfolio-eyebrow">About Me</div>

          <p className="portfolio-tagline">
            Passionate about creating impactful, data-driven
            digital learning experiences
          </p>

          <h1 className="portfolio-main-heading">
            Bridging Instructional Design with Engineering
            Excellence
          </h1>

          <div className="portfolio-description">
            <p>
              I'm <strong>Ganesh Bagul</strong>, an eLearning Tech
              Associate with deep expertise in building engaging,
              standards-compliant digital learning experiences.
              My unique blend of instructional design knowledge
              and frontend development skills allows me to create
              courses that are both pedagogically sound and
              technically superior.
            </p>

            <p>
              I specialize in <strong>Articulate Storyline 360</strong>
              {" "}— building custom interactions, branching
              scenarios, complex variable-driven logic, and
              JavaScript integrations. On the engineering side,
              I leverage <strong>HTML, CSS, xAPI, and SCORM</strong>
              {" "}to build custom LMS-integrated solutions.
            </p>

            
          </div>
       
        </section>

        <section
          className="portfolio-content-section"
          id="expertise"
        >
          <div className="portfolio-expertise-grid">
            {expertise.map((item, index) => (
              <article
                className="portfolio-expertise-card"
                key={index}
              >
               

                <h3 className="round-card">
                      <span className="expertise-number">
                  0{index + 1}
                </span>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

      </main>
         </div>
    </section>
  );
}

export default PortfolioSidebar;
