import { ResumeExpertise } from "../../../src/data/types";
import Section from '../shared/section';
import content from '../../../src/data/content';

type ExpertiseEntryProps = {
  entry: ResumeExpertise;
};

type ExpertiseSectionProps = {
  expertise: ResumeExpertise[];
};

export function ExpertiseEntry({ entry }: ExpertiseEntryProps) {
  return (
    <article className="card fade-in-up">
      <h3>{entry.title}</h3>
      <p>{entry.description}</p>
      <ul className="card-list">
        {entry.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  );
};

export default function ExpertiseSection({ expertise }: ExpertiseSectionProps) {

  return (
    <Section id="expertise" heading={content.sections.expertise}>
      <div className="grid-3">
        {expertise.map((entry) => (
          <ExpertiseEntry key={entry.title} entry={entry} />
        ))}
      </div>
    </Section>

  );
};
