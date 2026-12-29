import { ResumeProject } from "../../../src/data/types";
import RenderableComponent from '../shared/renderableComponent';
import Section from '../shared/section';
import content from '../../../src/data/content';

type ProjectEntryProps = {
    entry: ResumeProject
}

type ProjectSectionProps = {
    projects: ResumeProject[]
}

export function ProjectEntry({ entry }: ProjectEntryProps) {

    return (
        <article className="card project-card fade-in-up">
            <header className="project-header">
                <h3>
                    {entry.titleHref ? (
                        <a href={entry.titleHref} target="_blank" rel="noopener noreferrer"
                            aria-label={content.projects.linkLabel(entry.title ?? '')}>
                            {entry.title}
                        </a>
                    ) : entry.title}
                </h3>
                {entry.description && <p className="project-time">{entry.description}</p>}
            </header>
            {entry.body &&
                entry.body.length > 0 &&
                entry.body.map((renderable, renderableIndex) => (
                    <RenderableComponent key={renderableIndex} data={renderable} className="project-goal" />
                ))}
        </article>
    );
};

export default function ProjectSection({ projects }: ProjectSectionProps) {
    return (
        <Section id="project" heading={content.sections.project}>
            <div className="projects-list">
                {projects.map(function (entry, index) {
                    return (
                        <ProjectEntry key={index} entry={entry} />
                    );
                })}
            </div>
        </Section>
    );
};
