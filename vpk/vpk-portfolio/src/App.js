import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import headshot from "./headshot.jpg";
import resume from "./Victoria_Puck_Karam_Resume_2026.pdf";
import { BiLogoGithub, BiLogoLinkedinSquare } from "react-icons/bi";
import { MdOutlineMailOutline } from "react-icons/md";
import projects from "./projects";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import timelineData from "./timeline";
import awards from "./awards";

function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedTimelineEvent, setSelectedTimelineEvent] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);


  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="App">
      <HeroSection />
<main className="content">
  <Section id="intro" title="">
<div className="section-intro">
  Below you'll find a showcase of projects, awards, and experiences. Click on any item to learn more.
</div>
</Section>
  <Section id="projects" title="">
    <div className="projects-wrapper">
      <div className="slider-column">
         <h2 className="section-heading">Projects</h2>
        <Slider {...settings} beforeChange={(_, next) => setActiveSlide(next)}>
          {projects.map((proj, idx) => (
            <ProjectCard
              key={proj.id}
              title={proj.title}
              description={proj.description}
              color={proj.color}
              icon1={proj.icon1}
              icon2={proj.icon2}
              icon3={proj.icon3}
              active={idx === activeSlide}
              onClick={() => setSelectedProject(proj)}
            />
          ))}
        </Slider>
<div className="awards-column">
  <h2 className="section-heading">Awards & Certifications</h2>
  <div className="awards-wrapper">
    {awards.map((award) => {
      if (award.type === "badge") {
        return (
          <a
            key={award.id}
            href={award.link}
            target="_blank"
            rel="noopener noreferrer"
            className="award-badge"
            title={award.name}
          >
            <img src={award.image} alt={award.name} />
          </a>
        );
      } else if (award.type === "icon") {
        const Icon = award.icon;
        return (
          <a
            key={award.id}
            href={award.link}
            target="_blank"
            rel="noopener noreferrer"
            className="award-icon"
            title={award.name}
          >
            <Icon size={50} />
          </a>
        );
      }
      return null;
    })}
  </div>
</div>

      </div>
      <div className="text-column">
        <h2 className="section-heading">Experience</h2>
        <div className="timeline-wrapper">
          {timelineData.map((event) => (
            <TimelineEvent
              key={event.id}
              event={event}
              onClick={() => setSelectedTimelineEvent(event)}
            />
          ))}
        </div>
      </div>
      {selectedTimelineEvent && (
        <TimelineModal
          event={selectedTimelineEvent}
          onClose={() => setSelectedTimelineEvent(null)}
        />
      )}
    </div>
  </Section>
</main>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
<footer className="site-footer">
  <span className="footer-name">&copy; {new Date().getFullYear()} Victoria Puck-Karam</span><br />
  <span className="footer-updated">Last updated: {new Date(document.lastModified).toLocaleDateString()}</span>
</footer>

    </div>
  );
}


function HeroSection() {
  return (
    <section className="hero fade-section">
      <SocialIcons />
      <div className="hero-text">
        <h1 className="hero-name">Victoria Puck-Karam</h1>
        <p className="hero-title">Software Engineer | Backend & AI Systems</p>
        <p className="hero-blurb">
          Building scalable backend systems and AI-powered platforms that drive real-world impact.
        </p>
        <a href={resume} 
        target="_blank"
        rel="noopener noreferrer"
        className="resume-button">
        See Resume
        </a>

      </div>
      <div className="hero-photo">
        <img src={headshot} alt="Victoria Puck-Karam" />
      </div>
    </section>
  );
}

// Lets a clickable card be opened with Enter or Space as well as the mouse.
function cardButtonProps(onClick, focusable = true) {
  return {
    onClick,
    role: "button",
    tabIndex: focusable ? 0 : -1,
    "aria-haspopup": "dialog",
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    },
  };
}

// Shared pop-up: closes on Escape, keeps keyboard focus inside while open,
// and returns focus to the card that opened it.
function Modal({ label, onClose, children }) {
  const contentRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = contentRef.current.querySelectorAll("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!contentRef.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-button"
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}

function TimelineEvent({ event, onClick }) {
  return (
    <div
      className="timeline-event"
      {...cardButtonProps(onClick)}
    >
      <div className="timeline-header">
        <h3 className="company-name">{event.company}</h3>
        <h4 className="role-title">{event.role}</h4>
      </div>
      <p className="timeline-description">{event.description}</p>
      <div className="timeline-skills">
        {event.skills.map((iconClass, idx) => (
          <i key={idx} className={iconClass} aria-hidden="true"></i>
        ))}
      </div>
    </div>
  );
}


function TimelineModal({ event, onClose }) {
  return (
    <Modal label={`${event.role}, ${event.company}`} onClose={onClose}>

       
        {event.company && (
          <h3 className="company-name">{event.company}</h3>
        )}
        {event.role && (
          <h4 className="role-title">{event.role}</h4>
        )}

        <ul className="modal-bullets">
          {event.details.bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        {event.details.link && (
          <a
            href={event.details.link}
            target="_blank"
            rel="noopener noreferrer"
            className="modal-link"
          >
            View More
          </a>
        )}
    </Modal>
  );
}



function Section({ title, children, id }) {
  return (
    <section id={id} className="page-section fade-section">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

function ProjectCard({ title, description, color, active, onClick, icon1, icon2, icon3 }) {
  return (
    <div
      className="card"
      style={{ backgroundColor: color }}
      {...cardButtonProps(onClick, active)}
    >
      <div className="card-text">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="card-icons">
          <i className={icon1} aria-hidden="true"></i>
          <i className={icon2} aria-hidden="true"></i>
          <i className={icon3} aria-hidden="true"></i>
        </div>
      </div>
    </div>
  );
}




function ProjectModal({ project, onClose }) {
  return (
    <Modal label={project.title} onClose={onClose}>
        <h2>{project.title}</h2>
        <p className="modal-description">{project.description}</p>

        <div className="modal-links">
          {project.links.map((link, idx) => (
            <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>

        <h3>{project.section1}</h3>
        <p>{project.researchQuestion}</p>

        <h3>Techniques Used</h3>
        <ul>
          {project.techniques.map((tech, idx) => (
            <li key={idx}>{tech}</li>
          ))}
        </ul>

        <h3>{project.lastTitle}</h3>
        <p>{project.outcomes}</p>
    </Modal>
  );
}

function SocialIcons() {
  return (
    <div className="social-icons">
      <a href="mailto:vbp5103@gmail.com" aria-label="Email">
        <MdOutlineMailOutline size={35} />
      </a>
      <a href="https://www.linkedin.com/in/victoriapuckkaram/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
        <BiLogoLinkedinSquare size={35} />
      </a>
      <a href="https://github.com/victoriapuck15" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
        <BiLogoGithub size={35} />
      </a>
    </div>
  );
}

const settings = {
  dots: true,
  arrows: true,
  infinite: false,
  speed: 500,
  slidesToShow: 1,
  centerPadding: '0px',
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};






export default App;
