import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Wrench } from "lucide-react";

import { ContactCta } from "../components/site/ContactCta";
import { EngagementFlow } from "../components/site/EngagementFlow";
import { PageHero } from "../components/site/PageHero";
import { Section, SectionHeading } from "../components/site/Section";
import { principleIcons } from "../components/site/icons";
import { clientsReceive, howWeWorkHero, principles, valueMethod } from "../content/how-we-work";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/how-we-work")({
  head: () =>
    seo({
      title: "How we work | Talin",
      description: "A business-first, tech-agnostic approach with people at the center, from discovery to sustained results.",
      path: "/how-we-work",
    }),
  component: HowWeWork,
});

function HowWeWork() {
  return (
    <>
      <PageHero headline={howWeWorkHero.headline} subheading={howWeWorkHero.subheading} />

      <Section tone="pastel" labelledBy="partner-title">
        <SectionHeading id="partner-title" title="How We Partner" />
        <div className="principle-grid">
          {principles.map((principle) => {
            const Icon = principleIcons[principle.id];
            return (
              <article key={principle.id} className="glass-card principle-card" data-reveal>
                <Icon aria-hidden="true" size={32} strokeWidth={1.5} />
                <h3 className="card-title">{principle.title}</h3>
                <p className="card-copy">{principle.copy}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="white" labelledBy="receive-title">
        <SectionHeading id="receive-title" title="What Clients Receive" />
        <div className="receive-grid">
          {clientsReceive.map((group) => (
            <article key={group.title} className="glass-card receive-card" data-reveal>
              <h3 className="receive-card__title">{group.title}</h3>
              <ul>
                {group.items.map(([name, description]) => (
                  <li key={name}>
                    <Check aria-hidden="true" size={16} />
                    <span>
                      <strong>{name}:</strong> {description}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="navy" labelledBy="flow-title">
        <SectionHeading id="flow-title" title="Engagement Flow" />
        <EngagementFlow />
      </Section>

      <Section tone="mist" labelledBy="value-title">
        <SectionHeading id="value-title" title={valueMethod.headline} />
        <div className="value-intro" data-reveal>
          <p>{valueMethod.introduction}</p>
          <p className="value-intro__principle">{valueMethod.principle}</p>
          <p>{valueMethod.offeringsNote}</p>
        </div>
        <ValueSlides />
      </Section>

      <ContactCta />
    </>
  );
}

/*
 * VALUE phases as tabs: the letters V A L U E share one blue, a bar slides under
 * the selected one, and that phase opens on one navy panel.
 */
function ValueSlides() {
  const phases = valueMethod.phases;
  const [active, setActive] = useState(0);
  const letters = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);

  // Links to #phase-<name> open that phase.
  useEffect(() => {
    const target = phases.findIndex((phase) => `#phase-${phase.name.toLowerCase()}` === window.location.hash);
    if (target > 0) setActive(target);
  }, [phases]);

  /*
   * The panel is as tall as the selected phase. Animating height would re-lay-out the
   * whole page on every frame, so the panel takes its larger size once and a clip-path
   * (cheap to animate) slides its bottom edge from the old height to the new one.
   */
  useEffect(() => {
    const box = panel.current;
    const slide = box?.children[active] as HTMLElement | undefined;
    if (!box || !slide) return;
    const from = box.offsetHeight;
    const to = slide.offsetHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animation: Animation | undefined;
    if (!box.style.height || reduce || from === to || typeof box.animate !== "function") {
      box.style.height = `${to}px`;
    } else {
      const tall = Math.max(from, to);
      const clip = (height: number) => `inset(-6rem 0 ${tall - height}px 0 round 0 0 1.5rem 1.5rem)`;
      box.style.height = `${tall}px`;
      box.classList.add("is-resizing");
      animation = box.animate([{ clipPath: clip(from) }, { clipPath: clip(to) }], {
        duration: 340,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
      animation.onfinish = () => {
        box.style.height = `${slide.offsetHeight}px`;
        box.classList.remove("is-resizing");
      };
    }
    // Later size changes (window resize, fonts loading) apply straight away.
    const observer = new ResizeObserver(() => {
      if (!animation || animation.playState === "finished") box.style.height = `${slide.offsetHeight}px`;
    });
    observer.observe(slide);
    return () => {
      observer.disconnect();
      if (animation && animation.playState !== "finished") {
        animation.cancel();
        box.style.height = `${slide.offsetHeight}px`;
        box.classList.remove("is-resizing");
      }
    };
  }, [active]);

  // Keep the bar under the selected letter, including after fonts load and on resize.
  useEffect(() => {
    const place = () => {
      const letter = tabs.current[active]?.querySelector<HTMLElement>(".value-tab__letter");
      const row = letters.current;
      if (!letter || !row || !bar.current) return;
      const box = letter.getBoundingClientRect();
      bar.current.style.left = `${box.left - row.getBoundingClientRect().left}px`;
      bar.current.style.width = `${box.width}px`;
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const select = (index: number, focus = false) => {
    const next = (index + phases.length) % phases.length;
    if (focus) tabs.current[next]?.focus();
    setActive(next);
  };

  const navLabels = ["Previous", "Next", ...phases.map((item) => item.name)];
  const previous = phases[active - 1];
  const next = phases[active + 1];

  return (
    <div className="value-tabs" data-reveal>
      <div className="value-letters" role="tablist" aria-label="VALUE phases" ref={letters}>
        {phases.map((item, index) => (
          <button
            key={item.letter}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`value-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`value-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            className="value-tab focus-ring"
            onClick={() => select(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                select(active + 1, true);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                select(active - 1, true);
              }
            }}
          >
            <span className="value-tab__letter" aria-hidden="true">
              {item.letter}
            </span>
            <span className="value-tab__name">{item.name}</span>
          </button>
        ))}
        <span className="value-letters__bar" ref={bar} aria-hidden="true" />
      </div>

      <div className="value-nav">
        <div className="value-nav__buttons">
          <button
            type="button"
            className="value-nav__button focus-ring"
            disabled={!previous}
            aria-label={previous ? `Previous phase: ${previous.name}` : "Previous phase"}
            onClick={() => select(active - 1)}
          >
            <ArrowLeft aria-hidden="true" size={18} />
            <NavLabel labels={navLabels} current={previous?.name ?? "Previous"} />
          </button>
          <button
            type="button"
            className="value-nav__button focus-ring"
            disabled={!next}
            aria-label={next ? `Next phase: ${next.name}` : "Next phase"}
            onClick={() => select(active + 1)}
          >
            <NavLabel labels={navLabels} current={next?.name ?? "Next"} />
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>

      {/*
        Every phase is rendered; only the selected one is in the flow and visible, and the
        panel eases to its height when the phase changes.
      */}
      <div className="value-panel" ref={panel}>
        {phases.map((phase, index) => (
          <div
            key={phase.letter}
            id={`value-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`value-tab-${index}`}
            aria-hidden={active !== index}
            inert={active !== index}
            className={`value-slide${active === index ? " is-active" : ""}`}
          >
            <header className="value-slide__head">
              <h3 className="value-slide__name" id={`phase-${phase.name.toLowerCase()}`}>
                {phase.name}
              </h3>
              <div className="value-slide__tools">
                <p className="value-slide__label">Tools.</p>
                <div className="value-slide__tags">
                  {phase.tools.split(", ").map((tool) => (
                    <span key={tool} className="value-slide__tool">
                      <Wrench aria-hidden="true" size={18} strokeWidth={1.6} />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </header>
            <div className="value-slide__question">
              <p className="value-slide__label">Question.</p>
              <p className="value-slide__ask">{phase.question}</p>
            </div>
            <div className="value-slide__offerings">
              <h4 className="value-slide__label">Offerings In This Phase</h4>
              <ul>
                {phase.offerings.map(([name, copy]) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    <span>{copy}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="value-slide__gate">
              <span className="value-slide__label">Decision gate.</span>
              <span className="value-slide__gate-text">{phase.gate}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/*
 * Every possible label sits in the same grid cell and only the current one shows,
 * so both arrow buttons are as wide as the longest name and never change size.
 */
function NavLabel({ labels, current }: { labels: string[]; current: string }) {
  return (
    <span className="value-nav__label" aria-hidden="true">
      {labels.map((label) => (
        <span key={label} className={label === current ? undefined : "is-sizer"}>
          {label}
        </span>
      ))}
    </span>
  );
}
