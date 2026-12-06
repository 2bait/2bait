import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Page not found",
    // Replace the layout's "index, follow" so every robots tag agrees with Next's injected noindex.
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    description: "This page got off the hook. Every section of the site is still on the radar.",
};

// One sweep of the radar, in seconds. Blips ping when the sweep passes them.
const SWEEP_SECONDS = 6;

// angle: degrees clockwise from the top; radius: % of the radar's width from its centre.
// Labels sit centred under each dot, so keep long labels away from the card's side edges.
const blips = [
    { label: "About", href: "/#about", angle: 20, radius: 36 },
    { label: "Expertise", href: "/#expertise", angle: 75, radius: 34 },
    { label: "Skills", href: "/#skill", angle: 135, radius: 36 },
    { label: "Experience", href: "/#experience", angle: 200, radius: 34 },
    { label: "Publications", href: "/#publication", angle: 255, radius: 30 },
    { label: "Contact", href: "/#contact", angle: 310, radius: 32 },
];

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
                <p className="hero-kicker">Error 404 · Off the radar</p>
                <h1 className="hero-title">This page got off the hook.</h1>
                <p className="hero-subtitle">
                    The link is broken or the page has moved on. Every section of the
                    site is still on the radar, so pick a signal and you&apos;re back on course.
                </p>

                <div className="hero-actions">
                    <Link href="/" className="btn btn-primary">
                        Back to home
                    </Link>
                    <Link href="/#contact" className="btn btn-secondary">
                        Report a broken link
                    </Link>
                </div>
            </div>

            <aside className="hero-right parallax-card">
                <nav
                    className="radar"
                    aria-label="Sections you can visit"
                    style={{ "--sweep": `${SWEEP_SECONDS}s` } as CSSProperties}
                >
                    <div className="radar-grid" aria-hidden="true" />
                    <div className="radar-sweep" aria-hidden="true" />

                    <div className="radar-core" aria-hidden="true">
                        <strong>404</strong>
                        <span>No signal</span>
                    </div>

                    <div className="hero-pill radar-status">
                        <span>{blips.length}</span> sections in range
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
