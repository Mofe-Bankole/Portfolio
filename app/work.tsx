"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROJECTS, PROJECT_CATEGORIES, type Project, type ProjectCategory } from "./data";

gsap.registerPlugin(Flip, ScrollTrigger);

/** cards shown under "All" before "Show all" (4 featured + 7 = five full rows of three) */
const INITIAL = 11;

type Filter = "All" | ProjectCategory;

export function hashish(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return "0x" + h.toString(16).padStart(8, "0").slice(0, 8);
}

function statusClass(status: Project["status"]) {
  if (status === "LIVE") return "pill pill-live";
  if (status === "SHIPPED") return "pill pill-shipped";
  return "pill pill-building";
}

function urlLabel(p: Project) {
  const raw = p.demo || p.github;
  if (!raw) return "localhost";
  try {
    const u = new URL(raw);
    const host = u.host.replace(/^www\./, "");
    return host === "github.com" ? host + u.pathname.replace(/\/$/, "") : host;
  } catch {
    return raw;
  }
}

function Cover({ project }: { project: Project }) {
  return (
    <div className="work-cover" aria-hidden>
      <span className="work-cover-name display">{project.name}</span>
      <span className="work-cover-line">
        <span className="work-cover-caret">$</span> {project.stack.join(" · ").toLowerCase()}
      </span>
    </div>
  );
}

function WorkCard({ project, hidden }: { project: Project; hidden: boolean }) {
  const href = project.demo || project.github;
  const hash = hashish(project.name);
  const frame = (
    <div className="work-frame">
      <div className="work-chrome" aria-hidden>
        <i />
        <i />
        <i />
        <span className="work-url">{urlLabel(project)}</span>
      </div>
      <div className="work-shot">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            width={1200}
            height={750}
            sizes={project.featured ? "(max-width: 760px) 100vw, 640px" : "(max-width: 760px) 100vw, 360px"}
          />
        ) : (
          <Cover project={project} />
        )}
      </div>
    </div>
  );

  return (
    <article
      className={`work-card${project.featured ? " is-featured" : ""}${hidden ? " is-hidden" : ""}`}
      data-cat={project.category}
    >
      {href ? (
        <a className="work-media" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`} tabIndex={-1}>
          {frame}
        </a>
      ) : (
        <div className="work-media">{frame}</div>
      )}

      <div className="work-body">
        <div className="work-meta">
          <span className="work-hash" data-hash={hash}>
            {hash}
          </span>
          <span className="work-year">{project.year}</span>
          <span className={statusClass(project.status)}>
            {project.status === "LIVE" && <span className="dot" />}
            {project.status}
          </span>
        </div>

        <h3 className="work-name">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer">
              {project.name}
              <ArrowUpRight className="work-name-arrow" size={18} strokeWidth={2} />
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p className="work-tagline">{project.tagline}</p>
        {project.featured && <p className="work-detail">{project.detail}</p>}

        <div className="work-tags">
          {project.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>

        <div className="work-foot">
          <span className="work-context">{project.context}</span>
          <span className="work-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="work-link" aria-label={`${project.name} source code`}>
                <FaGithub size={13} /> Code
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="work-link" aria-label={`${project.name} live`}>
                <ArrowUpRight size={13} strokeWidth={2} /> Live
              </a>
            )}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const changed = useRef(false);

  const live = PROJECTS.filter((p) => p.status === "LIVE").length;
  const hackathons = PROJECTS.filter((p) => p.hackathon).length;
  const counts = Object.fromEntries(
    PROJECT_CATEGORIES.map((c) => [c, PROJECTS.filter((p) => p.category === c).length]),
  ) as Record<ProjectCategory, number>;

  const isVisible = (p: Project, i: number) =>
    filter === "All" ? expanded || i < INITIAL : p.category === filter;
  const shown = PROJECTS.filter(isVisible).length;

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const update = (fn: () => void) => {
    if (gridRef.current && !reduced()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll(".work-card"));
    }
    changed.current = true;
    fn();
  };

  // animate the grid from its previous layout to the new one
  useLayoutEffect(() => {
    if (!changed.current) return;
    changed.current = false;
    const state = flipState.current;
    flipState.current = null;
    if (!state) {
      ScrollTrigger.refresh();
      return;
    }
    Flip.from(state, {
      duration: 0.75,
      ease: "expo.inOut",
      absolute: true,
      stagger: 0.015,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { autoAlpha: 0, y: 40, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, delay: 0.2, stagger: 0.04, ease: "expo.out" },
        ),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.94, duration: 0.3, ease: "power2.in" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter, expanded]);

  // slide the active-filter indicator under the selected button
  useLayoutEffect(() => {
    const bar = barRef.current;
    const ind = indRef.current;
    if (!bar || !ind) return;
    const place = (animate: boolean) => {
      const btn = bar.querySelector<HTMLElement>("button[aria-pressed='true']");
      if (!btn) return;
      const vars = { x: btn.offsetLeft, width: btn.offsetWidth, height: btn.offsetHeight, y: btn.offsetTop };
      if (animate && !reduced()) gsap.to(ind, { ...vars, duration: 0.5, ease: "expo.out" });
      else gsap.set(ind, vars);
    };
    place(true);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => place(false));
    return () => window.removeEventListener("resize", onResize);
  }, [filter]);

  const filters: Filter[] = ["All", ...PROJECT_CATEGORIES];

  return (
    <div className="work">
      <div className="work-toolbar">
        <dl className="work-stats">
          <div>
            <dt>Builds</dt>
            <dd>{String(PROJECTS.length).padStart(2, "0")}</dd>
          </div>
          <div>
            <dt>Live now</dt>
            <dd>{String(live).padStart(2, "0")}</dd>
          </div>
          <div>
            <dt>Hackathon entries</dt>
            <dd>{String(hackathons).padStart(2, "0")}</dd>
          </div>
        </dl>

        <div className="work-filters" ref={barRef} role="group" aria-label="Filter projects">
          <span className="work-filter-ind" ref={indRef} aria-hidden />
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => f !== filter && update(() => setFilter(f))}
            >
              {f}
              <sup>{f === "All" ? PROJECTS.length : counts[f]}</sup>
            </button>
          ))}
        </div>
      </div>

      <div className="work-grid" ref={gridRef}>
        {PROJECTS.map((p, i) => (
          <WorkCard project={p} hidden={!isVisible(p, i)} key={p.name} />
        ))}
      </div>

      {filter === "All" && !expanded && PROJECTS.length > INITIAL && (
        <div className="work-more">
          <button type="button" className="btn btn-ghost" onClick={() => update(() => setExpanded(true))}>
            Show all {PROJECTS.length} builds <ArrowDown size={14} />
          </button>
          <span className="work-more-note">
            Showing {shown} of {PROJECTS.length}
          </span>
        </div>
      )}
    </div>
  );
}
