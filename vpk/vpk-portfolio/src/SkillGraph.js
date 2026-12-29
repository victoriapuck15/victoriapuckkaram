import React, { useEffect, useRef } from "react";

const RAD = Math.PI / 180;
const PALE = (opacity) => `rgba(250, 249, 246, ${opacity})`;
const BLUE = (opacity) => `rgba(190, 206, 236, ${opacity})`;

// Works out where everything rests, in pixels from the center of the graph.
function layout(areas, narrow, scale) {
  const inner = narrow ? 106 : 168 * scale;
  const outer = narrow ? 162 : 256 * scale;
  const far = narrow ? 230 : 352 * scale;
  const hubs = areas.map((area) => {
    const angle = area.angle * RAD;
    const middle = (area.skills.length - 1) / 2;
    const gap = area.skills.length > 4 ? 13 : 16; // degrees between neighboring skills
    return {
      angle,
      x: Math.cos(angle) * inner,
      y: Math.sin(angle) * inner,
      spread: gap * middle * RAD,
      skills: area.skills.map((name, j) => {
        const a = (area.angle + (j - middle) * gap) * RAD;
        const half = name.length * 3.9 * Math.max(0.875, Math.min(1, scale * 1.06)); // about half the label
        const side = Math.max(-1, Math.min(1, Math.cos(a) * 1.7));
        return {
          x: Math.cos(a) * outer,
          y: Math.sin(a) * outer,
          labelX: side * (half + 16),
          labelY: Math.sin(a) * 24,
        };
      }),
    };
  });
  return { inner, outer, far, hubs };
}

// The photo, with areas of work on one ring and their skills on the next.
// The rings and lines are drawn on a canvas. The buttons and labels are HTML.
function SkillGraph({ areas, active, onSelect, narrow, photo }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const photoRef = useRef(null);
  const hubRefs = useRef([]);
  const labelRefs = useRef([]);
  const activeRef = useRef(active);
  const redrawRef = useRef(null);

  // Lets the running animation see the current choice without restarting.
  useEffect(() => {
    activeRef.current = active;
    if (redrawRef.current) redrawRef.current();
  }, [active]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let frame = 0;
    let began = 0;
    let visible = true;

    const place = (element, x, y) => {
      if (element) {
        element.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) translate(-50%, -50%)`;
      }
    };

    // time: seconds since the start. grow: 0 to 1 while the graph opens.
    const draw = (time, grow, moving) => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;

      const scale = narrow ? 1 : Math.max(0.68, Math.min(1.1, width / 1280));
      stage.style.setProperty("--graph-scale", scale);
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      const c = canvas.getContext("2d");
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      c.clearRect(0, 0, width, height);

      // On wide screens the text takes the left, so the graph sits to the right.
      const cx = width * (narrow ? 0.5 : 0.685) + lean.x * 14;
      const cy = height / 2 + lean.y * 14;
      const { inner, outer, far, hubs } = layout(areas, narrow, scale);

      const arc = (radius, from, to, color, lineWidth) => {
        c.strokeStyle = color;
        c.lineWidth = lineWidth;
        c.beginPath();
        c.arc(cx, cy, radius, from, to);
        c.stroke();
      };
      const line = (x1, y1, x2, y2, color, lineWidth) => {
        c.strokeStyle = color;
        c.lineWidth = lineWidth;
        c.beginPath();
        c.moveTo(x1, y1);
        c.lineTo(x2, y2);
        c.stroke();
      };
      const dot = (x, y, radius, color) => {
        c.fillStyle = color;
        c.beginPath();
        c.arc(x, y, radius, 0, Math.PI * 2);
        c.fill();
      };

      const top = -Math.PI / 2;
      const turn = Math.PI * 2 * grow;
      arc(far, top, top + turn, PALE(0.12), 1);
      arc(outer, top, top + turn, PALE(0.32), 1);
      arc(inner, top, top + turn, PALE(0.32), 1);

      place(photoRef.current, cx, cy);
      let label = 0;
      hubs.forEach((hub, i) => {
        const on = i === activeRef.current;
        const hx = cx + hub.x * grow;
        const hy = cy + hub.y * grow;
        line(cx, cy, hx, hy, on ? BLUE(1) : PALE(0.45), on ? 2 : 1);
        place(hubRefs.current[i], hx, hy);
        // Until an area is chosen, light runs out to all of them as an invitation.
        if (activeRef.current === null && moving && grow === 1) {
          const run = (time * 0.4 + i / hubs.length) % 1;
          dot(cx + hub.x * run, cy + hub.y * run, 3.5, PALE(Math.sin(run * Math.PI)));
        }
        if (on) {
          arc(outer, hub.angle - hub.spread * grow, hub.angle + hub.spread * grow, BLUE(1), 2);
        }
        hub.skills.forEach((skill, j) => {
          const dx = skill.x - hub.x;
          const dy = skill.y - hub.y;
          if (on) {
            line(hx, hy, hx + dx * grow, hy + dy * grow, BLUE(1), 1.25);
            // A point of light runs out along each line.
            const run = (time * 0.45 + j * 0.25) % 1;
            if (moving && grow === 1) {
              dot(hx + dx * run, hy + dy * run, 3, PALE(Math.sin(run * Math.PI)));
            }
          }
          dot(cx + skill.x, cy + skill.y, on ? 6 : 3.5, on ? BLUE(grow) : PALE(0.6 * grow));
          place(labelRefs.current[label], cx + skill.x + skill.labelX, cy + skill.y + skill.labelY);
          label += 1;
        });
      });
    };

    const tick = (now) => {
      const time = Math.max(0, now - began) / 1000;
      const opening = Math.min(1, time / 1.3);
      lean.x += (mouse.x - lean.x) * 0.05;
      lean.y += (mouse.y - lean.y) * 0.05;
      draw(time, 1 - Math.pow(1 - opening, 3), true);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (media.matches) {
        lean.x = 0;
        lean.y = 0;
        draw(0, 1, false);
      } else if (visible) {
        frame = requestAnimationFrame(tick);
      }
    };

    const followMouse = (e) => {
      const box = stage.getBoundingClientRect();
      mouse.x = (e.clientX - box.left) / box.width - 0.5;
      mouse.y = (e.clientY - box.top) / box.height - 0.5;
    };

    // Pauses while the landing is scrolled out of view.
    const watchView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const redraw = () => {
      if (media.matches) draw(0, 1, false);
    };
    const watchSize = new ResizeObserver(redraw);

    began = performance.now();
    redrawRef.current = redraw;
    draw(0, media.matches ? 1 : 0, false);
    start();
    watchView.observe(stage);
    watchSize.observe(stage);
    stage.addEventListener("mousemove", followMouse);
    media.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      redrawRef.current = null;
      watchView.disconnect();
      watchSize.disconnect();
      stage.removeEventListener("mousemove", followMouse);
      media.removeEventListener("change", start);
    };
  }, [areas, narrow]);

  const labels = areas.flatMap((area, i) => area.skills.map((name) => ({ name, i })));

  return (
    <div className="graph" ref={stageRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <img ref={photoRef} src={photo} alt="Victoria Puck-Karam" />
      {areas.map((area, i) => (
        <button
          key={area.name}
          type="button"
          ref={(element) => {
            hubRefs.current[i] = element;
          }}
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
          onMouseEnter={() => onSelect(i)}
          onFocus={() => onSelect(i)}
        >
          {area.name}
        </button>
      ))}
      {labels.map(({ name, i }, n) => (
        <span
          key={`${i}-${name}`}
          className={i === active ? "skill-label on" : "skill-label"}
          aria-hidden="true"
          ref={(element) => {
            labelRefs.current[n] = element;
          }}
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export default SkillGraph;
