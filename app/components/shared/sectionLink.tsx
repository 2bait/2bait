'use client'

import React from 'react';

type SectionLinkProps = {
    section: string;
    className?: string;
    onClick?: () => void;
    children: React.ReactNode;
};

/**
 * Link to a section of the home page.
 *
 * When the section is on the current page, scroll to it ourselves: neither the
 * browser nor Next.js reliably re-scrolls when the URL already ends in the same
 * hash (e.g. click "Projects", scroll up, click "Projects" again).
 * From any other page the plain href "/#section" navigates home.
 */
export default function SectionLink({ section, className, onClick, children }: SectionLinkProps) {
    const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        onClick?.();

        // let modified clicks (new tab, etc.) behave normally
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const target = document.getElementById(section);
        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView();
        if (window.location.hash !== `#${section}`) {
            window.history.pushState(null, '', `#${section}`);
        }
    };

    return (
        <a href={`/#${section}`} className={className} onClick={handleClick}>
            {children}
        </a>
    );
}
