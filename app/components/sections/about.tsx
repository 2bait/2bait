import { ResumeAbout } from "../../../src/data/types";
import Vcf from "./vcf";
import Section from '../shared/section';
import content from '../../../src/data/content';
import { mapIcon, socialLinkLabel } from "../social_media";
import { FaHouse, FaLocationDot } from "react-icons/fa6";

type AboutProps = {
    about: ResumeAbout;
};

export default function About({ about }: AboutProps) {

    return (
        <Section id="about" heading={content.sections.about}>
            <div className='split-layout'>
                <div className="split-left fade-in-up">
                    {about.summary.map(function (content, index) {
                        return (
                            <p key={index}>
                                {content}
                            </p>
                        );
                    })}
                </div>
                <div className="split-right fade-in-up">
                    <div className="glass-panel strong">
                        <h3>{content.about.contactHeading}</h3>
                        <address className="contact-address">
                            <ul className="contact-list">
                                <li>
                                    <FaHouse aria-hidden="true" /> {content.about.legalName}
                                </li>
                                <li>
                                    <FaLocationDot aria-hidden="true" /> {about.location.city}, {about.location.countryCode}
                                </li>
                                {about.social.map(function (content, index) {
                                    return (
                                        <li key={index}>
                                            {mapIcon(content.network.toLowerCase())}{" "}
                                            <a href={content.url} aria-label={socialLinkLabel(content)}>
                                                {content.display}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </address>
                        <div className="qr-block">
                            <Vcf about={about} />
                        </div>
                    </div>
                </div>
            </div>
        </Section>

    );
};
