import WelcomeSection from "./components/sections/welcome";
import AboutSection from "./components/sections/about";
import ExpertiseSection from "./components/sections/expertise";
import ExperiencesSection from "./components/sections/experience";
import PublicationSection from "./components/sections/publication";
import ProjectSection from "./components/sections/project";
import SkillsSection from "./components/sections/skills";
import Contact from "./components/sections/contact";
import HireMe from "./components/shared/hireme";
import { FaFaceSmile, FaHandshake, FaWrench } from "react-icons/fa6";
import resume from "../src/data/resume";
import type { Metadata } from "next";
import { buildPersonJsonLd, jsonLdScript } from "../src/data/profile";
import content from "../src/data/content";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
};

export default function HomePage() {
    return resume ? (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLdScript(buildPersonJsonLd()) }}
            />
            <WelcomeSection />
            <AboutSection about={resume.about} />
            <ExpertiseSection expertise={resume.expertise} />
            <HireMe {...content.callToAction.afterExpertise}>
                <FaHandshake />
            </HireMe>
            <SkillsSection skills={resume.skills} />
            <HireMe {...content.callToAction.afterSkills}>
                <FaWrench />
            </HireMe>
            <ExperiencesSection experiences={resume.experiences} />
            <HireMe {...content.callToAction.afterExperience}>
                <FaFaceSmile />
            </HireMe>
            <ProjectSection projects={resume.projects} />
            <PublicationSection publications={resume.publications} />
            <Contact />
        </>
    ): <WelcomeSection />;
}
