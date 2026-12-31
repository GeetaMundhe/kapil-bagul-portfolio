

import {
  Handshake,
  ArrowUpRight,
  PenTool,
  Code2,
  Radio,
  Monitor,
  Bug,
  Accessibility,
} from "lucide-react";

import "./TechnicalSkills.css";

function TechnicalSkills() {
  const skills = [
     {
      icon: PenTool,
      title: "Articulate Storyline 360",
      description:
        "Advanced authoring with custom JS, variables, triggers, branching, and Rise 360.",
      tags: ["Storyline 360", "Rise 360", "Review 360", "Studio"],
    },
    {
      icon: Radio,
      title: "Video Editing & Animation",
      description:
        "Editing and enhancing videos with professional transitions, motion graphics, animations, audio synchronization, and visual effects.",
      tags: ["Adobe Premiere Pro", "After Effects", " Clipchamp", "Audacity", "Motion Graphics"],
    },
    {
      icon: Code2,
      title: "Graphic & Visual Design",
      description:
        "Designing professional graphics, infographics, visual assets, and creative layouts for engaging digital learning experiences.",
      tags: ["Adobe Photoshop", "Adobe Illustrator", "Infographics", "UI Design", "Visual Design"],
    },
    {
      icon: PenTool,
      title: "AI Video Creation",
      description:
        "Creating AI-powered videos using advanced prompting, cinematic scenes, character consistency, and AI video generation tools.",
      tags: ["Google Flow", "AI Video", "Prompt Engineering", "Scene Generation", "Character Consistency"],
    },
    {
      icon: Accessibility,
      title: "Accessibility & UX",
      description:
        "WCAG 2.1 compliant, mobile-first, inclusive learning across all devices.",
      tags: ["WCAG 2.1", "Section 508", "Responsive", "A11y"],
    },
    {
      icon: Monitor,
      title: "LMS Administration",
      description:
        "Configuring, deploying and managing content on enterprise LMS platforms globally.",
      tags: ["Moodle", "Cornerstone", "Docebo", "TalentLMS"],
    },
    {
      icon: PenTool,
      title: "xAPI & SCORM",
      description:
        "Implementing learning data standards for tracking, reporting and LRS integration.",
      tags: ["xAPI", "SCORM 1.2", "SCORM 2004", "LRS"],
    },
  
    
    {
      icon: Bug,
      title: "Debugging",
      description:
        "Troubleshooting and resolving technical issues in eLearning applications.",
      tags: ["JavaScript", "CSS", "HTML", "LMS"],
    },
    
  ];

  return (
    <section className="technical-skills-section" id="technical-skills">
      <div className="technical-skills-header">
        <span className="technical-eyebrow">Technical Skills</span>

        <h2>Technical Skills</h2>

        <p>
          Full-stack expertise across eLearning authoring, frontend dev,
          and learning standards
        </p>
      </div>

      <div className="technical-skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <article className="technical-skill-card" key={index}>
              <div className="skill-card-top">
                <div className="skill-icon">
                  <Icon size={21} strokeWidth={1.6} />
                </div>

                <div className="skill-arrow">
                  <ArrowUpRight size={20} strokeWidth={1.7} />
                </div>
              </div>

              <div className="skill-card-content">
                <h3>{skill.title}</h3>

                <p>{skill.description}</p>

                <div className="skill-tags">
                  {skill.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default TechnicalSkills;
