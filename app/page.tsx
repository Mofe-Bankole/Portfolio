"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  ABOUT_FACTS,
  CONTACTS,
  INTERESTS,
  PRINCIPLES,
  PROJECTS,
  STACK_GROUPS,
  TRACK_RECORD,
  type Project,
} from "./data";
import ThemeToggle from "./theme-toggle";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin);

const MARQUEE_WORDS = ["Solana", "Sui", "Ethereum", "Avalanche", "Monad", "Starknet"];
const HEX = "0123456789abcdef";

function hashish(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return "0x" + h.toString(16).padStart(8, "0").slice(0, 8);
}

function statusClass(status: Project["status"]) {
  if (status === "LIVE") return "pill pill-live";
  if (status === "SHIPPED") return "pill pill-shipped";
  if (status === "BUILDING") return "pill pill-building";
  return "pill pill-progress";
}

function LedgerRow({ project, index }: { project: Project; index: number }) {
  const hash = hashish(project.name);
  return (
    <div className="ledger-row">
      <div className="ledger-num">{String(index + 1).padStart(2, "0")}</div>
      <div className="ledger-hash" data-hash={hash}>
        {hash}
      </div>
      <div className="ledger-main">
        <div className="ledger-top">
          <h3 className="ledger-name">{project.name}</h3>
          <span className={statusClass(project.status)}>
            {project.status === "LIVE" && <span className="dot" />}
            {project.status}
          </span>
        </div>
        <p className="ledger-detail">{project.detail}</p>
        <div className="ledger-tags">
          {project.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
          <span className="ledger-meta">{project.meta}</span>
        </div>
        {(project.github || project.demo) && (
          <div className="ledger-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="ledger-link-btn">
                <FaGithub size={13} /> Code
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="ledger-link-btn">
                <ArrowUpRight size={13} strokeWidth={2} /> Demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHead({ index, eyebrow, title, count }: { index: string; eyebrow: string; title: string; count?: number }) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="section-title display">
          {title}
          {count !== undefined && <sup className="section-count">({String(count).padStart(2, "0")})</sup>}
        </h2>
      </div>
      <span className="section-index">/{index}</span>
    </div>
  );
}

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useGSAP(
    (_ctx, contextSafe) => {
      let cancelled = false;
      const ctx = gsap.context(() => {}, root);

      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);

      document.fonts.ready.then(() => {
        if (cancelled) return;
        ctx.add(() => build());
        ScrollTrigger.refresh();
      });

      function build() {
        const q = gsap.utils.selector(root);
        const mm = gsap.matchMedia();

        mm.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            desktop: "(min-width: 761px)",
            fine: "(pointer: fine)",
          },
          (mctx) => {
            const { motion, desktop, fine } = mctx.conditions as Record<string, boolean>;
            if (!motion) return;

            /* ---------- preloader → hero intro ---------- */
            const html = document.documentElement;
            html.style.overflow = "hidden";

            const heroSplit = SplitText.create(".hero-name .line", { type: "chars", charsClass: "char" });
            const headSplit = SplitText.create(".hero-headline", { type: "lines", mask: "lines" });

            const counter = { v: 0 };
            const countEl = q(".preloader-count")[0];
            const intro = gsap.timeline({ defaults: { ease: "expo.out" } });

            intro
              .fromTo(".preloader-word span", { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, 0)
              .to(counter, {
                v: 100,
                duration: 1.6,
                ease: "power2.inOut",
                onUpdate: () => {
                  if (countEl) countEl.textContent = String(Math.round(counter.v)).padStart(3, "0");
                },
              }, 0)
              .to(".preloader-bar", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
              .to(".preloader-word span", { yPercent: -110, duration: 0.6, stagger: 0.04, ease: "expo.in" }, 1.55)
              .to(".preloader", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 1.95)
              .set(".preloader", { display: "none" })
              .add(() => {
                html.style.overflow = "";
              }, 2.4)
              .from(heroSplit.chars, { yPercent: 115, rotate: 8, duration: 1.2, stagger: 0.045 }, 2.3)
              .to(".hero .eyebrow-text", {
                duration: 1.4,
                scrambleText: { text: "{original}", chars: "01", revealDelay: 0.3, speed: 0.6 },
              }, 2.4)
              .from(headSplit.lines, { yPercent: 105, duration: 1, stagger: 0.1 }, 2.6)
              .from([".hero-sub", ".hero-actions", ".live-strip", ".scroll-cue"], { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 2.8)
              .from("nav.topbar", { yPercent: -100, duration: 1 }, 2.6);

            /* hero parallax on scroll */
            gsap.to(".hero-name .line:first-child", {
              xPercent: -8,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
            });
            gsap.to(".hero-name .line:last-child", {
              xPercent: 10,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
            });
            gsap.to(".hero-row", {
              yPercent: -30,
              autoAlpha: 0.2,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true },
            });

            /* ---------- scroll progress + nav hide/show ---------- */
            gsap.to(".progress", {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
            });
            const navTween = gsap.to("nav.topbar", { yPercent: -100, paused: true, duration: 0.4, ease: "power3.out" });
            ScrollTrigger.create({
              start: 200,
              end: "max",
              onUpdate: (self) => (self.direction === 1 ? navTween.play() : navTween.reverse()),
              onLeaveBack: () => navTween.reverse(),
            });

            /* ---------- marquee driven by scroll velocity ---------- */
            const loop = gsap.to(".marquee-track", { xPercent: -50, ease: "none", duration: 26, repeat: -1 });
            loop.totalTime(loop.duration() * 50); // headroom so it can run backwards
            let speedTl: gsap.core.Timeline | undefined;
            ScrollTrigger.create({
              start: 0,
              end: "max",
              onUpdate: (self) => {
                const dir = self.direction;
                const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 8);
                speedTl?.kill();
                speedTl = gsap
                  .timeline()
                  .to(loop, { timeScale: dir * boost, duration: 0.2 })
                  .to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" });
              },
            });

            /* ---------- section titles ---------- */
            q(".section-title").forEach((el) => {
              const split = SplitText.create(el, {
                type: "lines,chars",
                mask: "lines",
                charsClass: "char",
              });
              gsap.from(split.chars, {
                yPercent: 110,
                rotate: 6,
                duration: 1,
                ease: "expo.out",
                stagger: 0.035,
                scrollTrigger: { trigger: el, start: "top 85%" },
              });
            });
            q(".section-head").forEach((head) => {
              gsap.from(head.querySelectorAll(".section-index, .eyebrow"), {
                autoAlpha: 0,
                x: -16,
                duration: 0.8,
                stagger: 0.05,
                scrollTrigger: { trigger: head, start: "top 90%" },
              });
            });

            /* ---------- about: words light up as you read ---------- */
            const aboutSplit = SplitText.create(".about-text p", { type: "words" });
            gsap.fromTo(
              aboutSplit.words,
              { opacity: 0.12 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: ".about-text", start: "top 78%", end: "bottom 60%", scrub: 0.6 },
              },
            );
            gsap.from(".about-fact", {
              x: 40,
              autoAlpha: 0,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.1,
              scrollTrigger: { trigger: ".about-facts", start: "top 80%" },
            });

            /* ---------- ledger rows: reveal + hash decode ---------- */
            q(".ledger-row").forEach((row) => {
              const hashEl = row.querySelector<HTMLElement>(".ledger-hash");
              const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%" } });
              tl.from(row, { y: 50, autoAlpha: 0, duration: 1, ease: "expo.out" })
                .from(row.querySelectorAll(".tag"), { y: 10, autoAlpha: 0, stagger: 0.04, duration: 0.5 }, 0.25);
              if (hashEl) {
                tl.to(hashEl, {
                  duration: 1.1,
                  scrambleText: { text: hashEl.dataset.hash ?? "", chars: HEX, revealDelay: 0.2, speed: 0.5 },
                }, 0.1);
              }
            });

            /* ---------- watchlist: rows tick in, tickers decode ---------- */
            q(".watch-row").forEach((row, i) => {
              const tick = row.querySelector<HTMLElement>(".watch-ticker");
              const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 90%" } });
              tl.from(row, { y: 30, autoAlpha: 0, duration: 0.8, ease: "expo.out", delay: (i % 3) * 0.04 });
              if (tick) {
                tl.to(tick, {
                  duration: 0.9,
                  scrambleText: { text: tick.dataset.ticker ?? "", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", revealDelay: 0.15, speed: 0.5 },
                }, 0.1);
              }
            });
            gsap.from(".watch-note", {
              y: 20,
              autoAlpha: 0,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: { trigger: ".watch-note", start: "top 92%" },
            });

            /* ---------- approach: horizontal pin on desktop ---------- */
            if (desktop) {
              const track = q(".principles-track")[0];
              const dist = () => track.scrollWidth - window.innerWidth;
              const horiz = gsap.to(track, {
                x: () => -dist(),
                ease: "none",
                scrollTrigger: {
                  trigger: ".approach",
                  start: "top top",
                  end: () => "+=" + dist(),
                  pin: true,
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
              });
              q(".principle-card").forEach((card) => {
                gsap.from(card.querySelector(".principle-num"), {
                  rotate: -25,
                  yPercent: 40,
                  ease: "none",
                  scrollTrigger: { trigger: card, containerAnimation: horiz, start: "left right", end: "center center", scrub: true },
                });
                gsap.from(card.querySelectorAll("h3, p"), {
                  y: 40,
                  autoAlpha: 0,
                  stagger: 0.1,
                  duration: 0.8,
                  ease: "expo.out",
                  scrollTrigger: { trigger: card, containerAnimation: horiz, start: "left 75%" },
                });
              });
            } else {
              q(".principle-card").forEach((card) => {
                gsap.from(card, { y: 60, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 85%" } });
              });
            }

            /* ---------- stack ---------- */
            q(".stack-row").forEach((row) => {
              const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%" } });
              tl.from(row.querySelector(".stack-label"), { x: -40, autoAlpha: 0, duration: 0.8, ease: "expo.out" }).from(
                row.querySelectorAll(".tag"),
                { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.04 },
                0.1,
              );
            });

            /* ---------- track record timeline ---------- */
            gsap.to(".track-line-fill", {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: ".track-list", start: "top 70%", end: "bottom 60%", scrub: true },
            });
            q(".track-row").forEach((row) => {
              gsap.from(row, { x: 40, autoAlpha: 0, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 85%" } });
            });

            /* ---------- contact ---------- */
            gsap.fromTo(
              ".contact-big",
              { xPercent: 12 },
              { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom top", scrub: true } },
            );
            gsap.from(".contact-card", {
              y: 40,
              autoAlpha: 0,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.07,
              scrollTrigger: { trigger: ".contact-grid", start: "top 85%" },
            });

            /* ---------- footer name ---------- */
            const footSplit = SplitText.create(".footer-name", { type: "chars", charsClass: "char" });
            gsap.from(footSplit.chars, {
              yPercent: 100,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.06,
              scrollTrigger: { trigger: ".footer-name", start: "top 98%" },
            });

            /* ---------- pointer-only niceties ---------- */
            if (fine && contextSafe) {
              const ringX = gsap.quickTo(".cursor-ring", "x", { duration: 0.45, ease: "power3" });
              const ringY = gsap.quickTo(".cursor-ring", "y", { duration: 0.45, ease: "power3" });
              const dotX = gsap.quickTo(".cursor-dot", "x", { duration: 0.08 });
              const dotY = gsap.quickTo(".cursor-dot", "y", { duration: 0.08 });
              const blobX = gsap.quickTo(".hero-blob", "x", { duration: 1.6, ease: "power3" });
              const blobY = gsap.quickTo(".hero-blob", "y", { duration: 1.6, ease: "power3" });
              gsap.set(".hero-blob", { x: window.innerWidth * 0.7, y: window.innerHeight * 0.35 });

              const onMove = contextSafe((e: MouseEvent) => {
                ringX(e.clientX);
                ringY(e.clientY);
                dotX(e.clientX);
                dotY(e.clientY);
                blobX(e.clientX);
                blobY(e.clientY + window.scrollY);
              });
              const onOver = contextSafe((e: MouseEvent) => {
                const hit = (e.target as HTMLElement).closest("a, button");
                gsap.to(".cursor-ring", { scale: hit ? 1.9 : 1, duration: 0.35, ease: "power3.out" });
              });
              window.addEventListener("mousemove", onMove);
              window.addEventListener("mouseover", onOver);

              /* magnetic buttons */
              const magnets = q("[data-magnetic]") as HTMLElement[];
              const cleanups = magnets.map((el) => {
                const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
                const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
                const move = contextSafe((e: MouseEvent) => {
                  const r = el.getBoundingClientRect();
                  xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
                  yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
                });
                const leave = contextSafe(() => {
                  xTo(0);
                  yTo(0);
                });
                el.addEventListener("mousemove", move);
                el.addEventListener("mouseleave", leave);
                return () => {
                  el.removeEventListener("mousemove", move);
                  el.removeEventListener("mouseleave", leave);
                };
              });

              /* watchlist: re-scramble ticker on hover */
              const watchRows = q(".watch-row") as HTMLElement[];
              const watchCleanups = watchRows.map((row) => {
                const tick = row.querySelector<HTMLElement>(".watch-ticker");
                const enter = contextSafe(() => {
                  if (!tick) return;
                  gsap.to(tick, {
                    duration: 0.5,
                    overwrite: true,
                    scrambleText: { text: tick.dataset.ticker ?? "", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", speed: 0.8 },
                  });
                });
                row.addEventListener("mouseenter", enter);
                return () => row.removeEventListener("mouseenter", enter);
              });

              return () => {
                window.removeEventListener("mousemove", onMove);
                window.removeEventListener("mouseover", onOver);
                cleanups.forEach((fn) => fn());
                watchCleanups.forEach((fn) => fn());
                html.style.overflow = "";
              };
            }

            return () => {
              html.style.overflow = "";
            };
          },
        );
      }

      return () => {
        cancelled = true;
        ctx.revert();
      };
    },
    { scope: root },
  );

  return (
    <div className="page" ref={root}>
      <div className="grain" aria-hidden />
      <div className="cursor-ring" aria-hidden />
      <div className="cursor-dot" aria-hidden />

      {/* ---------- preloader ---------- */}
      <div className="preloader" aria-hidden>
        <div className="preloader-top">
          <span>Mofe Banks</span>
          <span>Portfolio · 2026</span>
        </div>
        <div>
          <div className="preloader-word display">
            {"MOFE".split("").map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        </div>
        <div className="preloader-bottom">
          <span>Syncing ledger…</span>
          <span className="preloader-count">000</span>
        </div>
        <div className="preloader-bar" />
      </div>

      <nav className="topbar">
        <div className="topbar-inner">
          <button className="brand display" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Mofe<i>.</i>
          </button>
          <div className="nav-right">
            <div className="navlinks">
              <button onClick={() => scrollTo("about")}>About</button>
              <button onClick={() => scrollTo("ledger")}>Shipped</button>
              <button onClick={() => scrollTo("watchlist")}>Watchlist</button>
              <button onClick={() => scrollTo("approach")}>Approach</button>
              <button onClick={() => scrollTo("stack")}>Stack</button>
              <button onClick={() => scrollTo("contact")}>Contact</button>
            </div>
            <ThemeToggle />
          </div>
        </div>
        <div className="progress" />
      </nav>

      {/* ---------- hero ---------- */}
      <header className="hero">
        <div className="hero-grid" aria-hidden />
        <div className="hero-blob" aria-hidden />
        <div className="wrap">
          <div className="eyebrow">
            <span className="eyebrow-text">Solo builder · Solana | Sui | Ethereum | Avalanche | Monad · Ibadan, Nigeria</span>
          </div>
          <h1 className="hero-name display" aria-label="Mofe Banks">
            <span className="line">Mofe</span>
            <span className="line outline">Banks</span>
          </h1>
          <div className="hero-row">
            <p className="hero-headline">
              I ship full-stack products on <span className="accent-word">any chain</span> — alone, in public, on
              deadline.
            </p>
            <div>
              <p className="hero-sub">
                Full-stack blockchain developer. Member of Superteam Nigeria. I write the contracts, the backend, and
                the frontend myself, and I use hackathons as a running proof of work.
              </p>
              <div className="hero-actions">
                <button className="btn" data-magnetic onClick={() => scrollTo("ledger")}>
                  View the ledger <ArrowDown size={14} />
                </button>
                <button className="btn btn-ghost" data-magnetic onClick={() => scrollTo("contact")}>
                  Get in touch
                </button>
              </div>
            </div>
          </div>
          <div className="live-strip">
            <span className="dot" />
            LIVE ON MAINNET ·{" "}
            <a href="https://suisend.xyz" target="_blank" rel="noreferrer">
              SuiSend → suisend.xyz
            </a>
          </div>
        </div>
        <div className="scroll-cue">Scroll</div>
      </header>

      {/* ---------- marquee ---------- */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((g) => (
            <div className="marquee-group display" key={g}>
              {MARQUEE_WORDS.map((w, i) => (
                <span key={w} style={{ display: "contents" }}>
                  <span className={i % 2 ? "outline" : ""}>{w}</span>
                  <span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- about ---------- */}
      <section id="about">
        <div className="wrap">
          <SectionHead index="01" eyebrow="Who I am" title="About" />
          <div className="about-grid">
            <div className="about-text">
              <p>
                I&apos;m a solo full-stack developer building on Solana, Sui, and whatever chain the problem calls for.
                Most of what I build starts as a hackathon entry and ends up as something people actually use —
                contracts, backend, and frontend, all built by me, end to end.
              </p>
              <p>
                My workflow is fast and AI-tooling-heavy: I&apos;d rather ship a working version on mainnet this week
                than a perfect one next quarter. I treat hackathons the way a game theorist treats a repeated game —
                the point isn&apos;t any single prize, it&apos;s the reputation and skill that compound every time you
                show up.
              </p>
              <p>
                When I&apos;m not building, I&apos;m usually reading about Taoism or game theory — both keep showing up
                in how I approach software: do less, but make sure what&apos;s left actually works.
              </p>
            </div>
            <div className="about-facts">
              {ABOUT_FACTS.map((f) => (
                <div className="about-fact" key={f.label}>
                  <div className="about-fact-label">{f.label}</div>
                  <div className="about-fact-value">{f.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ledger ---------- */}
      <section id="ledger">
        <div className="wrap">
          <SectionHead index="02" eyebrow="A running ledger of what I've built" title="Shipped" count={PROJECTS.length} />
          <div className="ledger">
            {PROJECTS.map((p, i) => (
              <LedgerRow project={p} index={i} key={p.name} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- watchlist ---------- */}
      <section id="watchlist">
        <div className="wrap">
          <SectionHead index="03" eyebrow="Long positions — where I want to end up" title="Interested In" count={INTERESTS.length} />
          <div className="watch">
            <div className="watch-head" aria-hidden>
              <span />
              <span>Sym</span>
              <span>Company</span>
              <span className="watch-col-sector">Sector</span>
              <span className="watch-col-pos">Position</span>
              <span />
            </div>
            {INTERESTS.map((c) => (
              <a className="watch-row" key={c.name} href={c.href} target="_blank" rel="noreferrer">
                <span className="watch-dot" aria-hidden />
                <span className="watch-ticker" data-ticker={c.ticker}>
                  {c.ticker}
                </span>
                <span className="watch-main">
                  <span className="watch-name">{c.name}</span>
                  <span className="watch-why">{c.why}</span>
                </span>
                <span className="watch-sector">{c.sector}</span>
                <span className="watch-pos">▲ LONG</span>
                <ArrowUpRight className="watch-arrow" size={18} strokeWidth={2} />
              </a>
            ))}
          </div>
          <p className="watch-note">
            Not a 3-week sprint, not a 6-month one. I want to be awesome, do more with AI, and make an impact —
            this is the long game.
          </p>
        </div>
      </section>

      {/* ---------- approach ---------- */}
      <section id="approach" className="approach">
        <div className="approach-inner">
          <div className="wrap">
            <SectionHead index="04" eyebrow="How I build — three working principles" title="Approach" />
          </div>
          <div className="principles-track">
            {PRINCIPLES.map((p, i) => (
              <article className="principle-card" key={p.title}>
                <span className="principle-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
            <div className="principle-end display">
              Do less.
              <br />
              Ship it.
            </div>
          </div>
        </div>
      </section>

      {/* ---------- stack ---------- */}
      <section id="stack">
        <div className="wrap">
          <SectionHead index="05" eyebrow="What I build with" title="Stack" />
          <div className="stack-groups">
            {STACK_GROUPS.map((g) => (
              <div className="stack-row" key={g.label}>
                <div className="stack-label">{g.label}</div>
                <div className="stack-items">
                  {g.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- track record ---------- */}
      <section id="track">
        <div className="wrap">
          <SectionHead index="06" eyebrow="Where I've competed" title="Record" />
          <div className="track-list">
            <div className="track-line">
              <div className="track-line-fill" />
            </div>
            {TRACK_RECORD.map((t) => (
              <div className="track-row" key={t.org}>
                <div className="track-org">{t.org}</div>
                <div className="track-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section id="contact" className="contact">
        <div className="contact-big display" aria-hidden>
          Let&apos;s <span className="green">✦</span> <span className="outline">Build</span>{" "}
          <span className="green">✦</span> Ship
        </div>
        <div className="wrap">
          <div className="eyebrow">Open to work</div>
          <div className="contact-row">
            <div>
              <h2>Building on Solana or Sui? Want a solo full-stack builder who ships?</h2>
              <p className="contact-sub">
                I&apos;m available for ecosystem roles, freelance builds, and hackathon collaborations. Reach me
                wherever&apos;s easiest for you.
              </p>
            </div>
            <div className="contact-grid">
              {CONTACTS.map(({ platform, value, href, Icon }) => (
                <a
                  key={platform}
                  className="contact-card"
                  href={href}
                  target={platform === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="contact-platform">{platform}</span>
                    <br />
                    <span className="contact-value">{value}</span>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer>
          <div className="wrap footer-meta">
            <span>© 2026 Mofe Banks</span>
            <span>Built solo, shipped often.</span>
          </div>
          <div className="footer-name display" aria-hidden>
            Mofe
          </div>
        </footer>
      </section>
    </div>
  );
}
