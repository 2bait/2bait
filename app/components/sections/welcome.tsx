import Section from '../shared/section';
import Banner from '../banner';
import SectionLink from '../shared/sectionLink'
import content from '../../../src/data/content';

export default function Welcome() {
  const { hero } = content;
  return (
    <Section id="welcome" className="section-hero" >
      <div className="hero-left fade-in-up">
        <p className="hero-kicker">{hero.kicker}</p>
        <h1 className="hero-title">{hero.title}</h1>
        <p className="hero-subtitle">{hero.subtitle}</p>

        <ul className="hero-skills" aria-label={hero.skillsLabel}>
          {hero.skills.map((skill) => (
            <li key={skill} className="pill">{skill}</li>
          ))}
        </ul>

        <div className="hero-actions">
          <SectionLink section="contact" className="btn btn-primary" aria-label={hero.actions.contact.label}>
            {hero.actions.contact.text}
          </SectionLink>
          <SectionLink section="project" className="btn btn-secondary" aria-label={hero.actions.projects.label}>
            {hero.actions.projects.text}
          </SectionLink>
        </div>
      </div>

      <aside className="hero-right parallax-card">
        <Banner></Banner>
      </aside>
    </Section>

  );
};
