import { ResumeProject } from "../../../src/data/types";
import RenderableComponent from '../shared/renderableComponent';
import Section from '../shared/section';
import { TextHighlight } from '../shared/textHighlight';

type ProjectEntryProps = {
    entry: ResumeProject
}

type ProjectSectionProps = {
    projects: ResumeProject[]
}

export function ProjectEntry({ entry }: ProjectEntryProps) {

    return (
        <article className="card project-card fade-in-up">
            <div className="project-header">
                <h3>
                    {entry.titleHref ? (
                        <a href={entry.titleHref} target="_blank" rel="noreferrer">
                            {entry.title}
                        </a>
                    ) : entry.title}
                </h3>
                {entry.description && <span className="project-time">{entry.description}</span>}
            </div>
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
        <Section id="project" title="Projects" subtitle={<>
            Where I create the{" "}
            <TextHighlight
                variant="underline"
                color="neonPurple"
            >
                most impact
            </TextHighlight>
        </>}>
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
