'use client'
import useDarkMode from "@/src/useDarkMode";
import React, { useEffect, useState } from "react";

import NavigationLink from "./navigation_link";
import { usePathname } from 'next/navigation'
import Link from "next/link";
import { FaBars, FaXmark } from "react-icons/fa6";
import content from "../../../src/data/content";
import type { SectionId } from "../../../src/data/content";


export type NavigationItem = {
    id: SectionId;
    label: string;
};

type NavigationProps = {
    navigation: NavigationItem[];
};

export default function Navigation({ navigation }: NavigationProps) {
    //const [navigationOpen, setNavigationOpen] = useState<boolean>(false);


    // const toggleNavigation = () => {
    //     setNavigationOpen((navigationOpen) => !navigationOpen);
    // };

    const [visibleSection, setVisibleSection] = useState("welcome");
    const [isOpen, setOpen] = useState(false);
    const { isDarkMode, toggleDarkMode } = useDarkMode();
    const pathname = usePathname();
    const text = content.navigation;

    useEffect(() => {
        const targetSections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        if (id) {
                            setVisibleSection(id);
                        }
                    }
                });
            },
            {
                root: null,
                threshold: 0.3,        // sweet spot for stacked sections
                rootMargin: "0px 0px -40% 0px", // triggers when top 60% of viewport
            }
        );

        targetSections.forEach((section) => {
            observer.observe(section);
        });

        return () => observer.disconnect();
    }, [pathname]); // re-scan sections after client-side navigation (e.g. 404 -> home)


    return (
        <>
            <Link href="/" className="nav-logo" aria-label={content.brand.homeLinkLabel}>{content.brand.tagline}</Link>
            <nav id="nav-menu" className={`nav-menu ${isOpen ? "show" : ""}`} aria-label={text.label}>

                {navigation.map(({ id, label }) => (
                    <NavigationLink
                        key={id}
                        link={id}
                        name={label}
                        isSelected={visibleSection === id}
                        onClick={() => { setVisibleSection(id); setOpen(false); }}
                    />
                ))}


                <button id="theme-toggle"
                    type="button"
                    className="theme-toggle"
                    onClick={toggleDarkMode}
                    aria-label={isDarkMode ? text.theme.switchToLight : text.theme.switchToDark}
                >
                    <span id="themeIcon" aria-hidden="true">{isDarkMode ? '🌙' : '☀️'}</span>
                    <span id="themeMode">{text.theme.text}</span>
                </button>
            </nav>
            <button id="mobile-toggle"
                type="button"
                onClick={() => setOpen(!isOpen)}
                aria-controls="nav-menu"
                aria-expanded={isOpen}
                aria-label={isOpen ? text.menu.close : text.menu.open}
            >
                {isOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
        </>
    );
};
