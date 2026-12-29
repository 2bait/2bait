/**
 * All interface text of the site in one place: navigation, section headings, buttons,
 * form labels, accessible names, metadata and the 404 page.
 *
 * Facts about me (bio, expertise, skills, experience, projects, contact details) stay in ./resume.
 * Texts that need a value are small functions, so this file is TypeScript rather than JSON.
 */

/** Ids of the home page sections; also the "#hash" each one is reached by. */
export type SectionId =
  | "welcome"
  | "about"
  | "expertise"
  | "skill"
  | "experience"
  | "project"
  | "publication"
  | "education"
  | "contact";

/** Subtitle under a section title; `highlight` is the underlined part at the end. */
export type Subtitle = { text: string; highlight?: string };

export type SectionHeading = {
  /** Label in the main navigation; leave out to keep the section out of the menu. */
  navLabel?: string;
  title?: string;
  subtitle?: Subtitle;
};

export type CallToAction = {
  caption: string;
  description?: string;
  action: string;
};

const tagline = "From Bait to Brilliance";
const mostImpact: Subtitle = { text: "Where I create the", highlight: "most impact" };

const content = {
  meta: {
    lang: "en",
    locale: "en_US",
    /** Page title, e.g. "Borut Ajdič – Digital Transformation Consultant". */
    title: (name: string, jobTitle: string) => `${name} – ${jobTitle}`,
    description: (p: { name: string; jobTitle: string; city: string; country: string; organization: string }) =>
      `${p.name} is a ${p.jobTitle.toLowerCase()} based in ${p.city}, ${p.country}. ` +
      `Founder of ${p.organization}, specialising in Infor M3, ERP and the digital transformation of manufacturing companies.`,
  },

  brand: {
    tagline,
    homeLinkLabel: `${tagline}: 2bait home page`,
  },

  navigation: {
    label: "Main",
    theme: {
      text: "Mode",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
    },
    menu: {
      open: "Open navigation menu",
      close: "Close navigation menu",
    },
  },

  /** In menu order. */
  sections: {
    welcome: { navLabel: "Home" },
    about: { navLabel: "About", title: "About Me", subtitle: { text: "Who I am & how to", highlight: "reach me" } },
    expertise: { navLabel: "Expertise", title: "Expertise", subtitle: mostImpact },
    skill: { navLabel: "Skills", title: "Skills", subtitle: mostImpact },
    experience: { navLabel: "Experience", title: "Experience", subtitle: mostImpact },
    project: { navLabel: "Projects", title: "Projects", subtitle: mostImpact },
    publication: { navLabel: "Publications", title: "Publications" },
    // Not on the page yet; add a navLabel when it is.
    education: { title: "Education", subtitle: mostImpact },
    contact: { navLabel: "Contact", title: "Contact", subtitle: { text: "Where can I create the", highlight: "most impact?" } },
  } satisfies Record<SectionId, SectionHeading>,

  hero: {
    kicker: "Strategic Digital Transformation",
    title: tagline,
    subtitle:
      "We empower Manufacturing firms with a roadmap to digital evolution, making Digital Transformation a strategic advantage.",
    skillsLabel: "Core skills",
    skills: ["Infor M3", "Full‑Stack", ".NET C#", "Angular", "Claude AI"],
    actions: {
      contact: { text: "Contact me", label: "Contact me through the contact form" },
      projects: { text: "View projects", label: "View projects: Infor M3 consulting work" },
    },
    banner: {
      role: "Builder",
      quote: "If only we could change the team dynamics at work...",
      experience: { value: "12+ yrs", label: "experience" },
      focus: {
        label: "Current Focus",
        items: ["Infor M3", "Edge‑ready APIs", "Angular", "Claude AI"],
      },
    },
  },

  about: {
    contactHeading: "Contact & Identity",
    legalName: "2Bait, Borut Ajdič s.p.",
    vcard: {
      caption: "Scan or save contact details",
      downloadLabel: (name: string) => `Scan or save contact details: download ${name}'s vCard`,
      qrTitle: (name: string) => `QR code with the contact details of ${name}`,
    },
  },

  /** Banners between sections that lead to the contact form. */
  callToAction: {
    afterExpertise: {
      caption: "Think we're a good fit?",
      description: "I bring years of hands‑on experience solving real‑world challenges with reliable, scalable solutions.",
      action: "let's connect",
    },
    afterSkills: {
      caption: "Think that works?",
      description: "I combine a strong technical skillset with adaptability, delivering results across diverse technologies.",
      action: "Let’s Work Together",
    },
    afterExperience: {
      caption: "Think we're a good fit?",
      action: "Let’s Work Together",
    },
  } satisfies Record<string, CallToAction>,
  callToActionLinkLabel: (action: string) => `${action}: go to the contact form`,

  /** Badge per skill level in resume/skills.ts; levels not listed get no badge. */
  skillLevels: {
    "100": "Expert",
    "90": "Profi",
    "80": "Competent",
  } as Record<string, string>,

  projects: {
    linkLabel: (title: string) => `${title}: visit the client's website (opens in a new tab)`,
  },

  publications: {
    linkLabel: (title: string) => `${title}: read the full text (opens in a new tab)`,
  },

  contactForm: {
    label: "Contact form",
    honeypot: "Don't fill this out:",
    fields: {
      name: "Name",
      title: "Title",
      organization: "Organization",
      email: "Email",
      message: "Message",
    },
    interests: {
      legend: "What are you interested in?",
      options: [
        { value: "consulting", label: "Consulting" },
        { value: "freelance", label: "Freelance work" },
        { value: "longterm", label: "Long term collaboration" },
        { value: "other", label: "Other" },
      ],
    },
    submit: "Send message",
  },

  social: {
    listLabel: "Contact and social profiles",
    /** Accessible name of a profile link, e.g. "LinkedIn profile: borutajdic". */
    linkLabel: (network: string, display: string) =>
      network.toLowerCase() === "email" ? `Email ${display}` : `${network} profile: ${display}`,
  },

  footer: {
    builtBy: "This site is developed in React.js by",
    copyright: (year: number, name: string) => `© ${year} ${name}`,
    copyrightLinkLabel: (year: number, name: string) => `© ${year} ${name}: GitHub profile (opens in a new tab)`,
    rights: "All rights reserved.",
  },

  notFound: {
    metaTitle: "Page not found",
    metaDescription: "This page got off the hook. Every section of the site is still on the radar.",
    kicker: "Error 404 · Off the radar",
    title: "This page got off the hook.",
    subtitle:
      "The link is broken or the page has moved on. Every section of the site is still on the radar, so pick a signal and you're back on course.",
    actions: {
      home: "Back to home",
      reportBrokenLink: "Report a broken link",
    },
    radar: {
      label: "Sections you can visit",
      code: "404",
      status: "No signal",
      inRange: "sections in range",
    },
  },

  /** Headings and labels of /llms.txt. */
  llms: {
    expertise: "Expertise",
    skills: "Core skills",
    otherSkills: "Also works with",
    projects: "Top projects",
    experience: "Experience",
    education: "Education",
    publications: "Publications",
    contact: "Contact",
    contactForm: "Contact form",
    website: "Website",
    location: "Location",
  },
} as const;

export default content;
