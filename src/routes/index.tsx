import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, Blocks, Handshake, Layers, ShieldCheck, Target, Users } from "lucide-react";

import cidLogo from "../assets/brand/cid-logo-white.png";
import ahmedPortrait from "../assets/people/ahmed-salama.webp";
import daliaPortrait from "../assets/people/dalia-wahba.avif";
import { ArticleCard, PlannedArticleCard } from "../components/site/ArticleCard";
import { ButtonLink } from "../components/site/ButtonLink";
import { ContactCta } from "../components/site/ContactCta";
import { EngagementFlow } from "../components/site/EngagementFlow";
import { RevealText } from "../components/site/Motion";
import { PageHero } from "../components/site/PageHero";
import { Section, SectionHeading } from "../components/site/Section";
import { ServiceTiles } from "../components/site/ServiceTiles";
import { people, whyTalin } from "../content/about";
import { plannedArticles } from "../content/planned-articles";
import { serviceOfferingIntro } from "../content/services";
import { capabilities, connectedModes, isHiddenPage, primaryCta, whoWeAre } from "../content/site";
import { fetchArticles } from "../lib/content/functions";
import { seo } from "../lib/seo";

export const Route = createFileRoute("/")({
  loader: async () => ({ latest: (await fetchArticles()).slice(0, 3) }),
  head: () =>
    seo({
      title: "Talin | Human-Led Intelligence",
      description:
        "We turn technology investment into measurable, sustainable growth by aligning strategy, technology, and people around real business value.",
      path: "/",
    }),
  component: Home,
});

// Links shared before the multi-page site pointed at sections of the old one-page site.
const legacyAnchors: Record<string, { to: "/about" | "/what-we-do" | "/how-we-work" | "/contact" | "/careers"; hash?: string }> = {
  "#about": { to: "/about" },
  "#services": { to: "/what-we-do" },
  "#approach": { to: "/how-we-work" },
  "#engagement-flow": { to: "/how-we-work" },
  "#leadership": { to: "/about", hash: "leadership" },
  "#careers": { to: "/careers" },
  "#contact": { to: "/contact" },
};

// One icon per "Why Talin" statement, in order.
const whyIcons = [Target, Layers, Users, Handshake, Blocks, ShieldCheck];

function Home() {
  const { latest } = Route.useLoaderData();
  // Three cards: the newest articles, topped up with the planned titles not yet published.
  const published = new Set(latest.map((article) => article.title.trim().toLowerCase()));
  const planned = plannedArticles.filter((title) => !published.has(title.toLowerCase())).slice(0, Math.max(0, 3 - latest.length));
  const navigate = useNavigate();

  useEffect(() => {
    const target = legacyAnchors[window.location.hash];
    if (target && !isHiddenPage(target.to)) void navigate({ ...target, replace: true });
  }, [navigate]);

  return (
    <>
      <PageHero
        size="home"
        headline={
          <>
            Human-Led <em>Intelligence.</em>
          </>
        }
        subheading="We turn technology investment into measurable, sustainable growth by aligning strategy, technology, and people around real business value."
      >
        <ul className="capability-line" aria-label="Capabilities">
          {capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="hero__actions">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </div>
      </PageHero>

      <Section tone="pastel" labelledBy="who-we-are" className="section--flush-bottom">
        <SectionHeading id="who-we-are" title={whoWeAre.title} />
        <div className="statement text-reveal" data-reveal>
          <div className="statement__copy">
            {whoWeAre.paragraphs.map((paragraph, index) => (
              <p key={paragraph}>
                <RevealText text={paragraph} start={index === 0 ? 0 : whoWeAre.paragraphs[0].split(/\s+/).length} />
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="pastel" labelledBy="modes-title">
        <SectionHeading id="modes-title" title="Two Connected Modes" />
        <div className="seam" data-reveal>
          {connectedModes.map((mode, index) => (
            <article key={mode.title} className={`seam__half seam__half--${index === 0 ? "advisory" : "delivery"}`}>
              <h3 className="seam__title">{mode.title}</h3>
              <p className="seam__copy">{mode.copy}</p>
            </article>
          ))}
          <span className="seam__node" aria-hidden="true">
            <ArrowRight size={26} strokeWidth={1.75} />
          </span>
        </div>
        <div className="section-actions">
          <ButtonLink to="/how-we-work" variant="ghost-dark">
            See how we work
          </ButtonLink>
        </div>
      </Section>

      <Section tone="mist" labelledBy="offering-title">
        <SectionHeading id="offering-title" title="Our Service Offering" intro={serviceOfferingIntro} />
        <div data-reveal>
          <ServiceTiles />
        </div>
        <div className="section-actions">
          <ButtonLink to="/what-we-do" variant="ghost-dark">
            See what we do
          </ButtonLink>
        </div>
      </Section>

      <Section tone="navy" labelledBy="why-title">
        <SectionHeading id="why-title" title="Why Talin" />
        <ul className="why-grid" data-reveal>
          {whyTalin.map((statement, index) => {
            const Icon = whyIcons[index] ?? Target;
            return (
              <li key={statement} className="why-cell">
                <Icon aria-hidden="true" size={28} strokeWidth={1.5} />
                <p>{statement}</p>
              </li>
            );
          })}
        </ul>

        <div className="navy-divider" />

        <SectionHeading
          id="home-flow-title"
          title="How We Work"
          intro="Every engagement moves through five steps, from understanding the goal to sustaining what works."
        />
        <EngagementFlow />
        <div className="section-actions">
          <ButtonLink to="/how-we-work" variant="ghost-light">
            See how we work
          </ButtonLink>
        </div>
      </Section>

      {latest.length + planned.length > 0 && (
        <Section tone="pastel" labelledBy="insights-title">
          <SectionHeading
            id="insights-title"
            title="Latest Insights"
            intro="Ideas and perspectives on turning technology investment into measurable business value."
          />
          <div className="article-grid">
            {latest.map((article) => (
              <ArticleCard key={article.slug} article={article} showDate={false} />
            ))}
            {planned.map((title) => (
              <PlannedArticleCard key={title} title={title} />
            ))}
          </div>
          <div className="section-actions">
            <ButtonLink to="/insights" variant="ghost-dark">
              See all insights
            </ButtonLink>
          </div>
        </Section>
      )}

      <Section tone="white" labelledBy="minds-title">
        <SectionHeading id="minds-title" title="The Minds Behind Talin" />
        <ul className="people-grid">
          <li className="person-tile" data-reveal>
            <img className="person-tile__portrait" src={ahmedPortrait} alt="Portrait of Ahmed Salama" width={400} height={400} loading="eager" decoding="async" />
            <h3 className="person-tile__name">{people.ahmed.name}</h3>
            <p className="person-tile__role">{people.ahmed.role}</p>
          </li>
          <li className="person-tile" data-reveal>
            <img className="person-tile__portrait person-tile__portrait--dalia" src={daliaPortrait} alt="Portrait of Dalia Wahba" width={400} height={400} loading="eager" decoding="async" />
            <h3 className="person-tile__name">{people.dalia.name}</h3>
            <p className="person-tile__role">{people.dalia.role}</p>
          </li>
          <li className="person-tile" data-reveal>
            <span className="person-tile__portrait person-tile__portrait--logo">
              <img src={cidLogo} alt="CID Consulting logo" loading="eager" decoding="async" />
            </span>
            <h3 className="person-tile__name">{people.cid.name}</h3>
            <p className="person-tile__role">{people.cid.role}</p>
          </li>
        </ul>
        <div className="section-actions section-actions--center">
          <ButtonLink to="/about" hash="leadership" variant="ghost-dark">
            Meet the team
          </ButtonLink>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
