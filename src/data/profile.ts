/**
 * Machine-readable views of the resume data: page metadata, Person JSON-LD and llms.txt.
 * Everything here is derived from ./resume so crawlers and AI agents see the same facts as the page.
 */
import resume from "./resume";
import content from "./content";
import { Renderable, ResumeSkillDetail } from "./types";

const { about } = resume;

/** Canonical origin of the site, without a trailing slash. */
export const siteUrl = about.website.replace(/\/+$/, "");
export const siteName = about.organization;
export const pageTitle = content.meta.title(resume.name, resume.title);
export const siteDescription = content.meta.description({
  name: resume.name,
  jobTitle: resume.title,
  city: about.location.city,
  country: about.location.countryCode,
  organization: about.organization,
});

const personId = `${siteUrl}/#person`;
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const emailProfile = about.social.find((p) => p.network.toLowerCase() === "email");
const webProfiles = about.social.filter((p) => p !== emailProfile);

/** Plain-text version of a Renderable, for JSON-LD and llms.txt. */
export function renderableToText(data: Renderable): string {
  if (typeof data === "string") return data;
  switch (data.type) {
    case "important":
      return data.text;
    case "link":
      return data.text;
    case "newline":
      return "\n";
    case "pills":
      return data.items.join(", ");
    case "paragraph":
      return data.items.map(renderableToText).join(" ").replace(/\s+/g, " ").trim();
    case "list":
      return data.items.map(renderableToText).join(" ");
    default:
      return "";
  }
}

/** Ends the text with a full stop unless it already ends a sentence. */
const asSentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

/** List items as sentences, so they read correctly when joined into one line. */
function listItems(data?: Renderable): string[] {
  if (!data || typeof data === "string" || data.type !== "list") return [];
  return data.items
    .map((item) => renderableToText(item).trim())
    .filter(Boolean)
    .map(asSentence);
}

const stripAnnotations = (name: string) => name.replace(/\s*\(.*?\)\s*/g, "").trim();

// Same levels and labels as the badges in the Skills section.
const skillRanks = content.skillLevels;
const text = content.llms;

function skillsAtRank(rank: string): ResumeSkillDetail[] {
  return resume.skills.flatMap((group) => group.skillDetails).filter((skill) => skill.level === rank);
}

/** Skill names without annotations such as "(16 years)", de-duplicated. */
function knowsAbout(): string[] {
  const names = resume.skills
    .flatMap((group) => group.skillDetails)
    .map((skill) => stripAnnotations(skill.name))
    .filter(Boolean);
  return [...new Set(names)];
}

function yearOf(text?: string): string | undefined {
  return text?.match(/\b(19|20)\d{2}\b/)?.[0];
}

/** schema.org graph for the home page: WebSite, ProfilePage, Person, Organization with its services, and publications. */
export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: siteName,
        description: siteDescription,
        inLanguage: content.meta.lang,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: `${siteUrl}/`,
        name: pageTitle,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        inLanguage: content.meta.lang,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: resume.name,
        givenName: about.firstName,
        familyName: about.lastName,
        jobTitle: resume.title,
        description: siteDescription,
        url: `${siteUrl}/`,
        ...(emailProfile && { email: emailProfile.url }),
        address: {
          "@type": "PostalAddress",
          addressLocality: about.location.city,
          addressRegion: about.location.region,
          addressCountry: about.location.countryCode,
        },
        worksFor: { "@id": organizationId },
        alumniOf: resume.education.map((entry) => ({
          "@type": "CollegeOrUniversity",
          name: entry.institution,
        })),
        hasCredential: resume.education.map((entry) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: `${entry.area}, ${entry.studyType}`,
          recognizedBy: { "@type": "CollegeOrUniversity", name: entry.institution },
        })),
        knowsAbout: knowsAbout(),
        sameAs: webProfiles.map((profile) => profile.url),
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: about.organization,
        url: `${siteUrl}/`,
        founder: { "@id": personId },
        ...(emailProfile && { email: emailProfile.url }),
        makesOffer: resume.expertise.map((entry) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: entry.title,
            description: [entry.description, ...entry.highlights].map((text) => asSentence(text.trim())).join(" "),
            provider: { "@id": personId },
          },
        })),
      },
      ...resume.publications.map((publication) => ({
        "@type": "ScholarlyArticle",
        name: publication.title,
        url: publication.titleHref,
        datePublished: yearOf(publication.description),
        description: (publication.body ?? []).map(renderableToText).join(" "),
        author: { "@id": personId },
      })),
    ],
  };
}

/** Serialise JSON-LD for an inline <script>, escaping "<" so the data cannot close the tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** llms.txt (https://llmstxt.org): who I am, expertise, core skills, top projects and how to get in touch. */
export function buildLlmsTxt(): string {
  const lines: string[] = [];
  const push = (...text: string[]) => lines.push(...text);
  const section = (title: string) => push("", `## ${title}`, "");

  push(`# ${resume.name}`, "", `> ${siteDescription}`, "");
  push(...about.summary.flatMap((paragraph) => [paragraph, ""]));
  lines.pop();

  section(text.expertise);
  for (const entry of resume.expertise) {
    push(`- **${entry.title}**: ${asSentence(entry.description.trim())}`);
    push(...entry.highlights.map((highlight) => `  - ${highlight.trim()}`));
  }

  section(text.skills);
  for (const [level, label] of Object.entries(skillRanks).sort(([a], [b]) => Number(b) - Number(a))) {
    const names = skillsAtRank(level).map((skill) => skill.name);
    if (names.length) push(`- ${label}: ${[...new Set(names)].join(", ")}`);
  }
  const ranked = new Set(
    Object.keys(skillRanks).flatMap((level) => skillsAtRank(level).map((skill) => stripAnnotations(skill.name))),
  );
  const otherTools = [...new Set(
    resume.skills
      .flatMap((group) => group.skillDetails)
      .filter((skill) => !ranked.has(stripAnnotations(skill.name)))
      .map((skill) => skill.name),
  )];
  if (otherTools.length) push(`- ${text.otherSkills}: ${otherTools.join(", ")}`);

  section(text.projects);
  for (const project of resume.projects) {
    const title = project.titleHref ? `[${project.title}](${project.titleHref})` : project.title;
    const details = (project.body ?? []).flatMap((item) =>
      typeof item !== "string" && item.type === "list" ? listItems(item) : [renderableToText(item)]);
    const meta = project.description ? ` (${project.description})` : "";
    push(`- ${title}${meta}: ${details.join(" ")}`);
  }

  section(text.experience);
  for (const job of resume.experiences) {
    const highlights = listItems(job.highlights);
    push(`- ${job.position}, ${job.company} (${job.startDate} – ${job.endDate})${highlights.length ? `: ${highlights.join(" ")}` : ""}`);
  }

  section(text.education);
  for (const entry of resume.education) {
    push(`- ${entry.area}, ${entry.studyType}, ${entry.institution} (${entry.startDate} – ${entry.endDate})`);
  }

  if (resume.publications.length) {
    section(text.publications);
    for (const publication of resume.publications) {
      const title = publication.titleHref ? `[${publication.title}](${publication.titleHref})` : publication.title;
      push(`- ${title}: ${publication.description ?? ""}`.trimEnd());
    }
  }

  section(text.contact);
  for (const profile of about.social) {
    push(`- ${profile.network}: [${profile.display}](${profile.url})`);
  }
  push(`- ${text.contactForm}: [${siteUrl}/#contact](${siteUrl}/#contact)`);
  push(`- ${text.website}: [${siteUrl}/](${siteUrl}/)`);
  push(`- ${text.location}: ${about.location.city}, ${about.location.region}, ${about.location.countryCode}`);

  return lines.join("\n") + "\n";
}
