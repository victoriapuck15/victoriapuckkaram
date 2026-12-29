import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import headshot from "./headshot.jpg";
import resume from "./Victoria_Puck_Karam_Resume_2026.pdf";
import {
  FaArrowUpRightFromSquare,
  FaAward,
  FaChalkboardUser,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaFileLines,
  FaFolderOpen,
  FaGithub,
  FaImage,
  FaLinkedin,
} from "react-icons/fa6";
import { areas, sections } from "./content";
import SkillGraph from "./SkillGraph";
import toolIcons from "./toolIcons";

const linkIcons = {
  github: FaGithub,
  paper: FaFileLines,
  slides: FaChalkboardUser,
  poster: FaImage,
  folder: FaFolderOpen,
  award: FaAward,
  web: FaArrowUpRightFromSquare,
};

// True on phones and small tablets, where a chosen entry replaces the list.
// Keep the width in step with the media query in App.css.
function useNarrow() {
  const query = "(max-width: 959px)";
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setNarrow(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return narrow;
}

function scrollToElement(element) {
  if (!element) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
}

function App() {
  const narrow = useNarrow();
  const workRef = useRef(null);
  // The area chosen on the graph, or null until someone picks one.
  const [area, setArea] = useState(null);
  // Which tab and entry are showing. "open" only matters on narrow screens.
  const [view, setView] = useState({ tab: "work", index: 0, open: false });

  const openArea = () => {
    const [tab, index] = areas[area].opens;
    setView({ tab, index, open: true });
    scrollToElement(workRef.current);
  };

  return (
    <div className="App">
      <header className="landing">
        <div className="landing-text">
          <h1>
            Victoria <span className="nowrap">Puck-Karam</span>
          </h1>
          <p className="landing-title">Backend and AI engineer</p>
          <div className="landing-links">
            <a className="resume-link" href={resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <span className="social-links">
              <a
                href="https://www.linkedin.com/in/victoriapuckkaram/"
                aria-label="LinkedIn"
                title="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin aria-hidden="true" />
              </a>
              <a
                href="https://github.com/victoriapuck15"
                aria-label="GitHub"
                title="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub aria-hidden="true" />
              </a>
              <a href="mailto:vbp5103@gmail.com" aria-label="Email" title="Email">
                <FaEnvelope aria-hidden="true" />
              </a>
            </span>
          </div>
        </div>

        <SkillGraph
          areas={areas}
          active={area}
          onSelect={setArea}
          narrow={narrow}
          photo={headshot}
        />

        <div className="area-note">
          <div aria-live="polite">
            {area === null ? (
              <p>Select an area to see what I do.</p>
            ) : (
              <>
                <p>
                  <strong>{areas[area].name}.</strong> {areas[area].text}
                </p>
                <p className="area-skills">{areas[area].skills.join(", ")}</p>
              </>
            )}
          </div>
          {area !== null && (
            <button type="button" className="text-button" onClick={openArea}>
              {areas[area].linkText}
            </button>
          )}
        </div>

        <a
          className="scroll-cue"
          href="#work"
          aria-label="Go to experience and projects"
          onClick={(e) => {
            e.preventDefault();
            scrollToElement(workRef.current);
          }}
        >
          <FaChevronDown aria-hidden="true" />
        </a>
      </header>

      <Work workRef={workRef} narrow={narrow} view={view} setView={setView} />

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Victoria Puck-Karam</p>
        <p className="last-updated">
          Last updated: {new Date(document.lastModified).toLocaleDateString()}
        </p>
      </footer>
    </div>
  );
}

function Work({ workRef, narrow, view, setView }) {
  const { tab, index, open } = view;
  const { items } = sections[tab];
  const listRef = useRef(null);
  const backRef = useRef(null);
  const moveFocus = useRef(null);

  // On narrow screens the list and the entry swap places, so focus follows.
  useEffect(() => {
    if (moveFocus.current === "back" && backRef.current) {
      backRef.current.focus({ preventScroll: true });
    }
    if (moveFocus.current === "list" && listRef.current) {
      listRef.current.querySelectorAll("button")[index].focus({ preventScroll: true });
    }
    moveFocus.current = null;
  }, [open, index]);

  const choose = (next) => {
    if (narrow) {
      moveFocus.current = "back";
      workRef.current.scrollIntoView({ block: "start" });
    }
    setView({ tab, index: next, open: true });
  };

  const goBack = () => {
    moveFocus.current = "list";
    workRef.current.scrollIntoView({ block: "start" });
    setView({ tab, index, open: false });
  };

  return (
    <main id="work" className="work" ref={workRef}>
      <nav className="tabs" aria-label="Sections">
        {Object.keys(sections).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === tab}
            onClick={() => setView({ tab: key, index: 0, open: false })}
          >
            {sections[key].label}
          </button>
        ))}
      </nav>

      <div className="work-columns">
        {(!narrow || !open) && (
          <ol className="entry-list" ref={listRef}>
            {items.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={!narrow && i === index}
                  onClick={() => choose(i)}
                >
                  <span className="entry-dot" aria-hidden="true" />
                  <span className="entry-label">
                    <span className="entry-name">{item.name}</span>
                    <span className="entry-sub">{item.sub}</span>
                  </span>
                  <FaChevronRight className="entry-arrow" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        )}
        {(!narrow || open) && (
          <Entry
            key={`${tab}-${index}`}
            item={items[index]}
            onBack={narrow ? goBack : null}
            backRef={backRef}
          />
        )}
      </div>
    </main>
  );
}

function Entry({ item, onBack, backRef }) {
  const [showTech, setShowTech] = useState(false);
  const points = showTech ? item.tech : item.points;

  return (
    <section className="entry" aria-live="polite">
      {onBack && (
        <button type="button" className="back-button" ref={backRef} onClick={onBack}>
          <FaChevronLeft aria-hidden="true" /> Back
        </button>
      )}
      <div>
        <h2>{item.name}</h2>
        <p className="entry-meta">{item.meta}</p>
      </div>
      {item.tech && (
        <div className={showTech ? "view-switch on-tech" : "view-switch"} role="group" aria-label="Level of detail">
          <button type="button" aria-pressed={!showTech} onClick={() => setShowTech(false)}>
            Overview
          </button>
          <button type="button" aria-pressed={showTech} onClick={() => setShowTech(true)}>
            Technical detail
          </button>
        </div>
      )}
      <div className="entry-body" key={showTech ? "tech" : "overview"}>
        {!showTech && <p className="entry-lead">{item.lead}</p>}
        {points.map(([heading, text]) => (
          <p key={heading}>
            <strong>{heading}</strong> {text}
          </p>
        ))}
        {showTech && item.tools && (
          <ul className="tool-list" aria-label="Tools">
            {item.tools.map((tool) => {
              const Logo = toolIcons[tool];
              const isImage = typeof Logo === "string";
              const stencil = isImage ? `url("${Logo}")` : undefined;
              return (
                <li key={tool}>
                  {isImage && (
                    <span
                      className="tool-image"
                      style={{ WebkitMaskImage: stencil, maskImage: stencil }}
                      aria-hidden="true"
                    />
                  )}
                  {Logo && !isImage && <Logo aria-hidden="true" />}
                  {tool}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {item.links && (
        <div className="entry-links">
          {item.links.map(([icon, label, href]) => {
            const Icon = linkIcons[icon];
            return (
              <a
                key={href}
                href={href}
                aria-label={label}
                title={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default App;
