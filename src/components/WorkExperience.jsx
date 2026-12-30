

import "./WorkExperience.css";

function WorkExperience() {
  const experiences = [
    {
      role: "THE ALCHEMISTS ARK",
      company: "Senior E-Learning Developer | Graphic Designer | Multimedia Developer",
      duration: "9 DEC 2024 – Present",
      responsibilities: [
        "Develop advanced and interactive e-learning courses using Articulate Storyline 360 and Articulate Rise 360",
        "Design engaging learning experiences with custom interactions, animations, assessments, simulations, and scenario-based learning.",
        "Create advanced Storyline functionalities using JavaScript, HTML, CSS, triggers, and variables.",
        "Design professional graphics, illustrations, course layouts, and user interfaces for e-learning projects.",
        "Develop multimedia content, including instructional videos, motion graphics, animations, and audio-visual learning materials.",
        "Create and edit videos, animations, and visual assets for corporate training and digital learning solutions.",
        "Develop interactive learning activities using H5P.",
        "Integrate audio, video, animations, and other multimedia elements into e-learning courses.",
        "Publish SCORM-compliant courses and perform LMS compatibility and functionality testing.",
        "Collaborate with instructional designers, Subject Matter Experts (SMEs), and project teams to transform learning content into engaging digital experiences.",
       
      ],
      skills: [
        "Articulate Storyline 360",
        " Articulate Rise 360",
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Adobe After Effects",
        "Adobe Premiere Pro",
        "Audacity",
        "H5P",
        "HTML",
        "CSS",
        "JavaScript",
        "Microsoft Office 365",
        "SCORM",
      ],
    },
    {
      role: "APTLOGICA TECHNOLOGY",
      company: "E-Learning Developer | Graphic Designer",
      duration: "26 Sept 2023 – 30 Nov 2024",
      responsibilities: [
        "Developed interactive e-learning courses and training modules using Articulate Storyline 360",
        "Designed visually appealing course layouts, graphics, illustrations, and learning interfaces.",
        "Created interactive slides, animations, quizzes, assessments, and knowledge-check activities.",
        "Customized course functionalities using Storyline triggers, variables, HTML, CSS, and JavaScript.",
        "Designed and edited graphical assets for e-learning projects using Adobe Photoshop and Illustrator.",
        "Created and edited multimedia elements, including images, audio, and videos, to enhance learning experiences.",
        "Integrated multimedia assets and interactive elements into e-learning modules.",
        "Published SCORM packages and performed course functionality and LMS compatibility testing.",
        "Collaborated with instructional designers and team members to deliver quality e-learning solutions within project timelines.",
        

      ],
      skills: [
        "Articulate Storyline 360",
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Adobe After Effects ",
        "Audacity",
        "HTML",
        "CSS",
        "JavaScript",
        "Microsoft Office 365",
        "SCORM",
        
      ],
    },
    {
      role: "Enthral.ai Pune",
      company: "E-Learning Developer",
      duration: "23 Aug 2021 – 22 Sept 2023 ",
      responsibilities: [
       "Developed interactive and engaging e-learning courses using Articulate Storyline 360.",
        "Converted instructional content and storyboards into interactive digital learning modules.",
        "Created animations, slide interactions, quizzes, assessments, and knowledge-check activities.",
        "Implemented Storyline triggers, variables, navigation controls, and interactive functionalities.",
        "Designed and customized slide layouts and visual elements to enhance the learner experience.",
        "Integrated graphics, audio, video, and animations into e-learning courses.",
        "Worked on multimedia editing and graphical asset preparation for training modules.",
        "Published SCORM-compliant courses and performed functional testing before final delivery.",
        "Collaborated with instructional designers and project teams to ensure quality and timely completion of e-learning projects."
   
      ],
      skills: [
        "Articulate Storyline 360",
        "Adobe Photoshop",
        "Audacity, Microsoft Office 365",
        " SCORM ",
      ],
    },
  ];

  return (
    <section className="work-experience-section" id="work-experience">
      <div className="work-experience-container">

        {/* Heading */}
        <div className="work-experience-heading">
          <span className="work-eyebrow">Career Journey</span>

          <h2>
            Work <span>Experience</span>
          </h2>

          <p>
            Professional journey across elearning development, tech leadership and delivery
          </p>

          <div className="work-heading-line"></div>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={experience.role}>
              <div className="experience-marker">
                <span></span>
              </div>

              <div className="experience-card">
                <div className="experience-card-header">
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="experience-company">
                      {experience.company}
                    </p>
                  </div>

                  <span className="experience-duration">
                    {experience.duration}
                  </span>
                </div>

                <ul className="experience-responsibilities">
                  {experience.responsibilities.map((item, itemIndex) => (
                    <li key={`${index}-${itemIndex}`}>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="experience-skills">
                  {experience.skills.map((skill, skillIndex) => (
                    <span
                      className="experience-skill-tag"
                      key={`${index}-${skillIndex}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WorkExperience;
