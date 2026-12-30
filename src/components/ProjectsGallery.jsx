
import { useState } from "react";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import "./ProjectsGallery.css";

const projects = [
  {
    title: "Threat Detection Challenge",
    description:
      "The Dial Interaction in Articulate Storyline 360 is often seen as a simple rotation-based feature, b...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Threat.png",
    view : "Projects/Threat%20Detection%20Challenge/story.html"
  },
  {
    title: "Phishing Detection Challenge (Storyline Dial Interaction)",
    description:
      "Created a gamified cybersecurity activity using Articulate Storyline's Dial feature, where learners...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Phishing Detection Challenge (Storyline Dial Interaction).png",
    view: "Projects/bowarrow_base_Knowlaadge_check/story.html"
  },
  {
    title: "CoinMaze Quest",
    description:
      "Introducing CoinMaze Quest – our latest interactive game built in Articulate Storyline 360!...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/CoinMaze Quest.png",
    view: "Projects/CoinMaze_Game/story.html"
  },
  {
    title: "Risk & Reward Casino: Cyber Security Challenge",
    description:
      "Developed an interactive, game-based learning experience in Articulate Storyline where learners...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Risk & Reward Casino.png",
    view: "/public/Projects/Cosino%20Game/story.html"

  },
  {
    title: "Fossil Quest: Dig Site Adventure",
    description:
      "Developed a gamified learning experience in Articulate Storyline where learners explore...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Fossil Quest Dig Site Adventure.png",
    view: "Projects/Fossil%20Find%20Interactive%20_ELearning/story.html"
  },
  {
    title: "LineCrafter – a logic puzzle game",
    description:
      "Your Mission? Craft a perfect line that flows through each level's grid — no overlaps, no...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/LineCrafter – a logic puzzle game.png",
    view: "Projects/Line_master/story.html"
  },
  {
    title: "Snake and ladders game",
    description:
      "Developed a fully interactive Snake & Ladders game in Articulate Storyline featuring dice rolls,...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Snake and ladders game.png",
    view :"Projects/Snake_Leadars/story.html" 
  },
  {
    title: "Sky Dive Challenge – 1 Minute Adventure",
    description:
      "Mission: Perfect Landing is a gamified quiz where learners answer True/False skydiving questions...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Skydive.png",
    view: "Projects/The%2060-Second%20Sky%20Dive%20Challenge/story.html"
  },
  {
    title: "Gamified Assessment Experience",
    description:
      "A scenario-based learning experience featuring a three-level progression system (Player, Achiever...",
    tags: ["Game", "Storyline 360"],
    category: ["Storyline", "Gamified"],
    image: "/images/Avatar_assesment.png",
    view: "Projects/Gamefied_Assesment/story.html"
  },
  {
    title: "Advanced UI Design and Interactivity",
    description: "Advanced UI design and interactivity showcase.",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline"],
    image: "/images/Constellar.png",
    view: "Projects/Advanced UI Design and Interactivity/story.html"
  },
  {
    title: "Comprehensive onboarding program for the Trial Delivery",
    description:
      "Comprehensive onboarding program for the Trial Delivery Operating Model featuring a custom...",
    tags: ["Storyline 360", "Onboarding"],
    category: ["Storyline"],
    image: "/images/Carousel.png",
    view: "Projects/Carousel%20Activity%20Using%20Storyline%20Line%20Path%20Motion/story.html"
  },
  {
    title: "Timeline Slider Interaction",
    description:
      "This slider-based learning activity enables learners to explore information in a structured...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline"],
    image: "/images/Timeline Learning Slider.png",
    view: "Projects/Timeline%20Slider%20Interaction/story.html"
  },
  {
    title: "Looping Animation Demo",
    description:
      "Developed an interactive Articulate Storyline demonstration featuring a variety of built-in...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline"],
    image: "/images/Looping Animation Demo.png",
    view : "Projects/SL_Animations_in_loop/story.html" 
  },
  {
    title: "Custom Closed Caption Language Switcher",
    description:
      "Developed a custom closed-caption language selector in Articulate Storyline using JavaScript...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline", "JavaScript"],
    image: "/images/Custom Closed Caption Language Switcher.png",
    view : "Projects/Cyber%20security%20Training/story.html"
  },
  {
    title: "Drag-and-Drop interactions with Text-Entry responses",
    description:
      "Developed an interactive scenario-based activity in Articulate Storyline that combines drag-and-...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline", "JavaScript"],
    image: "/images/Drag-and-Drop interactions with Text-Entry responses.png",
    view: "Projects/Drag_and_Drop_and_text_entry/story.html"
  },
  {
    title: "Customer Decision Matrix",
    description:
      "Analyze customer interaction scenarios by watching short videos and placing each case int...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline"],
    image: "/images/Drag_and_Drop_Videos_Activity.png",
    view: "/Projects/Drag%20and%20Drop%20Videos%20Activity/story.html"
  },
  {
    title: "Smart Zoom Explorer",
    description:
      "Developed a custom JavaScript-powered image zoom interaction in Articulate Storyline that allow...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline", "JavaScript"],
    image: "/images/Smart Zoom Explorer.png",
    view: "Projects/Magnifying_glass/story.html"
  },
  {
    title: "Clock Simulation Using JavaScript & Storyline Dial",
    description:
      "Developed a real-time analog clock in Articulate Storyline using JavaScript to display the current...",
    tags: ["Storyline 360", "Activity"],
    category: ["Storyline", "JavaScript"],
    image: "/images/Clock Simulation Using JavaScript & Storyline Dial.png",
    view: "Projects/Custom%20Clock/story.html"
  },
  {
    title: "The Power of Wind – Interactive Lesson",
    description:
      "An interactive eLearning module about wind power featuring engaging animations, interactiv...",
    tags: ["JavaScript", "HTML"],
    category: ["JavaScript"],
    image: "/images/Wind.png",
    view: "Projects/Power%20wind/The%20Power%20of%20Wind%20Project.html"
  },
  {
    title: "Adapt Authoring Tool Course – Learning Module",
    description:
      "A comprehensive adaptive learning module built with Adapt authoring, featuring interactive...",
    tags: ["Adapt Authoring Tool", "Adaptive Learning"],
    category: ["JavaScript"],
    image: "/images/Adapt.png",
    view: ""
  },
];

const filters = [
  { label: "All", value: "All" },
  { label: "Storyline", value: "Storyline" },
  { label: "Gamified", value: "Gamified" },
  { label: "JavaScript", value: "JavaScript" },
  { label: "AI Videos", value: "AI Videos" },
];

function ProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.category.includes(activeFilter)
        );

  return (
    <section className="projects-gallery-section" id="projects">
      <div className="projects-gallery-container">

        <header className="projects-gallery-heading">
          <span className="projects-eyebrow">Selected Work</span>
          <h2>
            My <span>Projects</span>
          </h2>
          <p>
            eLearning courses, Ai tools, xAPI integrations — built to impress and perform
          </p>
          <span className="projects-heading-line" />
        </header>

        <div className="projects-toolbar">
          <div className="projects-filters" aria-label="Filter projects">
            {filters.map((filter) => {
              const count =
                filter.value === "All"
                  ? projects.length
                  : projects.filter((project) =>
                      project.category.includes(filter.value)
                    ).length;

              return (
                <button
                  type="button"
                  key={filter.value}
                  className={`project-filter ${
                    activeFilter === filter.value ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                >
                  {filter.label} ({String(count).padStart(2, "0")})
                </button>
              );
            })}
          </div>

          <span className="projects-result-count">
            {filteredProjects.length} projects
          </span>
        </div>

        <div className="projects-gallery-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="project-gallery-item"
              key={`${project.title}-${index}`}
              style={{ "--project-index": index }}
            >
              <div className="project-image-wrap">
                <div className="project-image-placeholder">
                  <ImageIcon size={30} strokeWidth={1.2} />
                  <span>Project Preview</span>
                </div>

                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <a
                  className="project-image-view"
                  href={project.view}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View image for ${project.title}`}
                >
                  View<ArrowUpRight size={16} />
                </a>
              </div>

              <div className="project-gallery-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-gallery-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={`${tag}-${tagIndex}`}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="projects-empty">
            No projects available in this category.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProjectsGallery;
