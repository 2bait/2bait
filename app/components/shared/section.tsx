'use client';
import React, {  useEffect, useState } from 'react';
import type { SectionHeading, SectionId } from '../../../src/data/content';
import { TextHighlight } from './textHighlight';

type SectionProps = {
    id: SectionId;
    /** Title and subtitle, from content.sections. */
    heading?: SectionHeading;
    children: React.ReactNode;
    className?: string;
};

export default function Section({ id, heading, children, className }: SectionProps) {

    const [visibleSection, setVisibleSection] = useState("");

    useEffect(() => {
        const targetSections = document.querySelectorAll("section");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    if (id) {
                        setVisibleSection(id);
                    }
                }
            });
        });

        targetSections.forEach((section) => {
            observer.observe(section);
        });
    }, []);

    const title = heading?.title;
    const subtitle = heading?.subtitle;

    return (
        <section id={id} className={`section ${className ? className : ""} `}
            aria-labelledby={title ? `${id}-title` : undefined}>
            {title ? <header className='section-header'>
                <h2 id={`${id}-title`}>{title}</h2>
                {subtitle ? <p className={`section-subtitle underline ${visibleSection == id ? "animate-underline" : ""}`}>
                    {subtitle.text}
                    {subtitle.highlight ? <>
                        {" "}
                        <TextHighlight variant="underline" color="neonPurple">{subtitle.highlight}</TextHighlight>
                    </> : null}
                </p> : null}
            </header> : null
            }
            {children}
        </section>
    );
};
