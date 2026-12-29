import { ResumeExperiences, Renderable } from "../../../src/data/types";
import RenderableComponent from '../shared/renderableComponent';
import Datetime from '../../../src/utils/datetime';
import Section from '../shared/section';
import content from '../../../src/data/content';

type ExperiencesSectionProps = {
    experiences: ResumeExperiences[]
}
type ExperienceEntryProps = {
    entry: ResumeExperiences;
}

export function ExperienceEntry({ entry }: ExperienceEntryProps) {
    return (
        <li className="timeline-item fade-in-up">
            <span className="timeline-dot" aria-hidden="true" />
            <article className="timeline-content card">
                <span className="timeline-period">{Datetime.getDisplayFromDate(entry.startDate)} - {Datetime.getDisplayFromDate(entry.endDate)}</span>
                <h3>{entry.position}</h3>
                <p className="timeline-company">{entry.company}</p>
                {entry.highlights && entry.highlights.items.length > 0 &&
                    <RenderableComponent data={entry.highlights as Renderable} className="card-list" />}
            </article>
        </li>
    );
};

export default function ExperiencesSection({ experiences }: ExperiencesSectionProps) {
    return (
        <Section id="experience" heading={content.sections.experience}>
            <ol className="timeline">
                {experiences.map(function (entry, index) {
                    return (
                        <ExperienceEntry key={index} entry={entry}></ExperienceEntry>
                    )
                })}
            </ol>

        </Section>

    );
};
