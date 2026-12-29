import React from 'react';
import { ResumeSkill, ResumeSkillDetail } from "../../../src/data/types";
import Section from "../shared/section";
import content from '../../../src/data/content';

type SkillDetailEntryProps = {
    entry: ResumeSkillDetail;
}

type SkillEntryProps = {
    skillEntry: ResumeSkill;
}

type SkillsSectionProps = {
    skills: ResumeSkill[];
}

// Badge colour per level; the badge text comes from content.skillLevels.
const rankClassNames: Record<string, string> = {
    "100": "ribbon-rank-expert",
    "90": "ribbon-rank-profi",
    "80": "ribbon-rank-competent",
};

export function SkillDetailEntry({ entry }: SkillDetailEntryProps) {
    const rank = content.skillLevels[entry.level];
    return (
        <li className='ribbon'>
            <span className="ribbon-label">
                {entry.name}
            </span>
            {rank ? <span className={`ribbon-rank ${rankClassNames[entry.level]}`}>{rank}</span> : null}
        </li>
    );
};

export function SkillEntry({ skillEntry }: SkillEntryProps) {
    return (
        <article className='card fade-in-up'>
            <h3>{skillEntry.title}</h3>
            {skillEntry.description ? <p className='card-subtitle'>{skillEntry.description}</p> : null}
            <ul className="ribbon-list">
                {skillEntry.skillDetails.map(function (entry, index) {
                    return (
                        <SkillDetailEntry key={index} entry={entry} />
                    );
                })}
            </ul>
        </article>
    );
};

export default function SkillsSection({ skills }: SkillsSectionProps) {

    return (
        <Section id="skill" heading={content.sections.skill}>
            <div className='grid-3'>
                {skills.map(function (skillEntry, index) {
                    return (
                        <SkillEntry
                            key={index}
                            skillEntry={skillEntry} />
                    );
                })}
            </div>
        </Section>
    );
};
