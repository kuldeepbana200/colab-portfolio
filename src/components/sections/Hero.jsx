import { useEffect, useRef } from "react";
import Arrow from "../common/Arrow";

function HeroPlate() {
  const plateRef = useRef(null);

  useEffect(() => {
    const plate = plateRef.current;
    if (!plate || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    let scrollFrame = 0;
    const handlePointerMove = (event) => {
      const bounds = plate.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      plate.style.setProperty("--pointer-x", `${(x * 13).toFixed(1)}px`);
      plate.style.setProperty("--pointer-y", `${(y * 13).toFixed(1)}px`);
      plate.style.setProperty("--pointer-rotate", `${(x * 5).toFixed(1)}deg`);
    };
    const resetPointer = () => {
      plate.style.setProperty("--pointer-x", "0px");
      plate.style.setProperty("--pointer-y", "0px");
      plate.style.setProperty("--pointer-rotate", "0deg");
    };
    const updateScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const bounds = plate.getBoundingClientRect();
        const distance =
          window.innerHeight * 0.52 - (bounds.top + bounds.height * 0.5);
        const progress = Math.max(
          -1,
          Math.min(1, distance / (window.innerHeight + bounds.height)),
        );
        plate.style.setProperty(
          "--plate-scroll-y",
          `${(progress * -16).toFixed(1)}px`,
        );
      });
    };
    plate.addEventListener("pointermove", handlePointerMove);
    plate.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    updateScroll();
    return () => {
      cancelAnimationFrame(scrollFrame);
      plate.removeEventListener("pointermove", handlePointerMove);
      plate.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div className="hero-plate" data-reveal ref={plateRef}>
      <div className="plate-topline">
        <span>FS / DIGITAL PRACTICE</span>
        <span>FIG. 001 — 2026</span>
      </div>
      <div className="plate-grid">
        <div className="plate-side-label">
          <span>DESIGN</span>
          <span>DEVELOPMENT</span>
          <span>DELIVERY</span>
        </div>
        <div className="plate-main">
          <div className="plate-mini-nav">
            <span className="mini-symbol">F—</span>
            <span>
              AN EXERCISE IN CLARITY <b>↗</b>
            </span>
          </div>
          <div className="plate-heading">
            Make your
            <br />
            next move
            <br />
            <em>count.</em>
          </div>
          <div className="plate-bottom">
            <span>
              Thoughtful digital work
              <br />
              for businesses in motion.
            </span>
            <span className="plate-index">
              01
              <br />
              <small>03</small>
            </span>
          </div>
        </div>
        <div
          className="plate-art"
          aria-label="FORM Studio animated geometric mark"
        >
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="art-orbit orbit-three"></div>
          <div className="art-cross cross-a"></div>
          <div className="art-cross cross-b"></div>
          <div className="art-core">
            <span>F</span>
          </div>
          <span className="art-caption art-caption-top">
            IDEA / FORM / FUNCTION
          </span>
          <span className="art-caption art-caption-bottom">
            BUILT AROUND THE BRIEF
          </span>
          <span className="art-coordinate">00° / 01°</span>
        </div>
      </div>
      <div className="plate-footline">
        <span>INDEPENDENT BY DESIGN</span>
        <span>
          BUILT WITH INTENT <i>●</i>
        </span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero page-wrap" id="top">
      <div className="hero-title-row">
        <p className="eyebrow">
          <span className="status-dot"></span> TWO STUDENTS. ONE SHARED
          CURIOSITY.
        </p>
        <span className="hero-edition">
          EST. 2026&nbsp; / &nbsp;INDEPENDENT PRACTICE
        </span>
      </div>
      <h1>
        We make digital
        <br />
        <span>
          work <em>work harder.</em>
        </span>
      </h1>
      <div className="hero-lower">
        <div className="hero-summary">
          <p>
            We are two students who build because we genuinely love making
            things. We bring that curiosity to useful websites and digital
            products for people building something of their own.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Tell us about your project <Arrow diagonal />
            </a>
            <a className="inline-link" href="#work">
              Explore selected work <Arrow />
            </a>
          </div>
          <div className="hero-note">
            <span>THOUGHT / DESIGN / DEVELOPMENT</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
        <HeroPlate />
      </div>
    </section>
  );
}

export default Hero;
