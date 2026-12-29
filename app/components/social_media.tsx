import React from 'react';
import { SocialProfile } from "../../src/data/types";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import content from "../../src/data/content";

type SocialMediaProps = {
    profiles: SocialProfile[]
}

/** Accessible name for a profile link, e.g. "LinkedIn profile: borutajdic". */
export function socialLinkLabel(profile: SocialProfile) {
    return content.social.linkLabel(profile.network, profile.display);
}

// Icons are decorative: the link text or aria-label carries the meaning.
export function mapIcon(socialMedia: string) {
    switch (socialMedia) {
        case 'email':
            return (
                <FaEnvelope aria-hidden="true" focusable="false" />
            );
        case 'github':
            return (
                <FaGithub aria-hidden="true" focusable="false" />
            );
        case 'linkedin':
            return (
                <FaLinkedin aria-hidden="true" focusable="false" />
            );
        // case 'quora':
        //     return (
        //         <i className='fa fa-fw'>
        //             <strong className='fa-quora'>Q</strong>
        //         </i>
        //     );
        default:
            return (
                <i className={`fa fa-fw`} aria-hidden="true" />
            );
    }
}

export default function SocialMedia({ profiles }: SocialMediaProps) {

    return (
        <div className="footer-social">
            <ul className='social-links' aria-label={content.social.listLabel}>
                {profiles.map(function (profile, index) {
                    const icon = mapIcon(profile.network.toLowerCase());
                    return (
                        <li key={index}>
                            <a href={profile.url} aria-label={socialLinkLabel(profile)} title={socialLinkLabel(profile)}>
                                {icon}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
