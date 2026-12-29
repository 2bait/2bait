import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import content from "../src/data/content";
import type { SectionId } from "../src/data/content";

const text = content.notFound;

export const metadata: Metadata = {
    title: text.metaTitle,
    description: text.metaDescription,
};

// One sweep of the radar, in seconds. Blips ping when the sweep passes them.
const SWEEP_SECONDS = 6;

// angle: degrees clockwise from the top; radius: % of the radar's width from its centre.
// Labels sit centred under each dot, so keep long labels away from the card's side edges.
// Labels are the navigation labels from content.sections.
const blips = ([
    { section: "about", angle: 20, radius: 36 },
    { section: "expertise", angle: 75, radius: 34 },
    { section: "skill", angle: 135, radius: 36 },
    { section: "experience", angle: 200, radius: 34 },
    { section: "publication", angle: 255, radius: 30 },
    { section: "contact", angle: 310, radius: 32 },
] satisfies { section: SectionId; angle: number; radius: number }[]).map(({ section, ...position }) => ({
    label: content.sections[section].navLabel,
    href: `/#${section}`,
    ...position,
}));

function blipStyle(angle: number, radius: number): CSSProperties {
    const rad = (angle * Math.PI) / 180;
    return {
        "--x": `${(50 + radius * Math.sin(rad)).toFixed(2)}%`,
        "--y": `${(50 - radius * Math.cos(rad)).toFixed(2)}%`,
        "--delay": `${((angle / 360) * SWEEP_SECONDS).toFixed(2)}s`,
    } as CSSProperties;
}

export default function NotFound() {
    return (
        <section id="not-found" className="section section-hero not-found">
            <div className="hero-left fade-in-up">
                <p className="hero-kicker">{text.kicker}</p>
                <h1 className="hero-title">{text.title}</h1>
                <p className="hero-subtitle">{text.subtitle}</p>

                <div className="hero-actions">
                    <Link href="/" className="btn btn-primary">
                        {text.actions.home}
                    </Link>
                    <Link href="/#contact" className="btn btn-secondary">
                        {text.actions.reportBrokenLink}
                    </Link>
                </div>
            </div>

            <aside className="hero-right parallax-card">
                <nav
                    className="radar"
                    aria-label={text.radar.label}
                    style={{ "--sweep": `${SWEEP_SECONDS}s` } as CSSProperties}
                >
                    <div className="radar-grid" aria-hidden="true" />
                    <div className="radar-sweep" aria-hidden="true" />

                    <div className="radar-core" aria-hidden="true">
                        <strong>{text.radar.code}</strong>
                        <span>{text.radar.status}</span>
                    </div>

                    <div className="hero-pill radar-status">
                        <span>{blips.length}</span> {text.radar.inRange}
                    </div>

                    <ul className="radar-blips">
                        {blips.map(({ label, href, angle, radius }) => (
                            <li key={href} className="radar-blip" style={blipStyle(angle, radius)}>
                                <Link href={href}>
                                    <i aria-hidden="true" />
                                    <span>{label}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
        </section>
    );
}
