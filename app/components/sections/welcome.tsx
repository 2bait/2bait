import Section from '../shared/section';
import Banner from '../banner';
import SectionLink from '../shared/sectionLink'

export default function Welcome() {
  return (
    <Section id="welcome" className="section-hero" >
      <div className="hero-left fade-in-up">
        <p className="hero-kicker">Strategic Digital Transformation</p>
        <h1 className="hero-title">From Bait to Brilliance</h1>
        <p className="hero-subtitle">
          We empower Manufacturing firms with a roadmap to digital
          evolution, making Digital Transformation a strategic advantage.
        </p>

        <div className="hero-skills">
          <span className="pill">Infor M3</span>
          <span className="pill">Full‑Stack</span>
          <span className="pill">.NET C#</span>
          <span className="pill">Angular</span>
          <span className="pill">Claude AI</span>
        </div>

        <div className="hero-actions">
          <SectionLink section="contact" className="btn btn-primary">
            Contact me
          </SectionLink>
          <SectionLink section="project" className="btn btn-secondary">
            View projects
          </SectionLink>
        </div>
      </div>

      <aside className="hero-right parallax-card">
        <Banner></Banner>
      </aside>
    </Section>

  );
};
