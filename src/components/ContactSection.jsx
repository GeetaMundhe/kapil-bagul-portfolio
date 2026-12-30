import { useState } from "react";
import {
  Mail,
  Users,
  Code2,
  PlayCircle,
  Phone,
  ArrowUpRight,
  Send,
  Sparkles,
} from "lucide-react";

import "./ContactSection.css";

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const mailtoLink = `mailto:ganeshb9146@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Full Name: ${formData.name}\nEmail Address: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

 const socialLinks = [
  {
    icon: Users,
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/ganesh-bagul-b353a1208/",
    address: "linkedin.com/in/ganesh-bagul",
  },
  
  
];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* SECTION HEADING */}
        <div className="contact-heading">
          <span className="contact-eyebrow">
            <Sparkles size={14} />
            Get In Touch Here
          </span>

          <h2>
            Get In <span>Touch</span>
          </h2>

          <p>
            Open to eLearning Tech Associate roles, freelance projects
            and collaborations
          </p>
        </div>

        {/* CONTACT CONTENT */}
        <div className="contact-grid">

          {/* LEFT SIDE */}
          <div className="contact-info">
            <div className="contact-intro">
              <span className="contact-small-label">
                LET'S CONNECT
              </span>

              <h3>
                Let's Build the Future of Learning Together
              </h3>

              <p>
                Whether you're looking for a{" "}
                <strong>Tech Associate</strong>, a Storyline expert
                with deep eLearning domain knowledge — I'd love to
                hear about your project or opportunity!
              </p>
            </div>

            {/* EMAIL */}
            <a
              href="mailto:ganeshb9146@gmail.com"
              className="contact-link-card"
            >
              <div className="contact-link-icon">
                <Mail size={19} />
              </div>

              <div className="contact-link-text">
                <span>Email</span>
                <strong>ganeshb9146@gmail.com</strong>
              </div>

              <ArrowUpRight className="contact-link-arrow" size={18} />
            </a>

            {/* SOCIAL LINKS */}
            <div className="contact-social-list">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link-card"
                    key={item.title}
                  >
                    <div className="contact-link-icon">
                      <Icon size={19} />
                    </div>

                    <div className="contact-link-text">
                      <span>{item.title}</span>
                      <strong>{item.address}</strong>
                    </div>

                    <ArrowUpRight
                      className="contact-link-arrow"
                      size={18}
                    />
                  </a>
                );
              })}
            </div>

            {/* PHONE */}
            <a href="tel:+918830974301" className="contact-phone">
              <div className="contact-link-icon">
                <Phone size={19} />
              </div>

              <div className="contact-link-text">
                <span>Phone</span>
                <strong>+91 8830974301</strong>
              </div>

              <ArrowUpRight className="contact-link-arrow" size={18} />
            </a>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <div>
                <span className="contact-small-label">
                  HAVE A PROJECT IN MIND?
                </span>

                <h3>Send a Message</h3>
              </div>

              <div className="form-heading-icon">
                <Send size={21} />
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-input-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What is this regarding?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                <span>Send Message</span>
                <ArrowUpRight size={19} />
              </button>

              <p className="contact-form-note">
                Your message will open in your default email application.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ContactSection;
