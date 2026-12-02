export const locales = ["en", "ro"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type SectionId = "profile" | "experience" | "projects" | "skills" | "education" | "contact";

export type Role = {
  title: string;
  period: string;
  bullets: { title: string; detail: string }[];
  stack?: string[];
};

export type Job = {
  company: string;
  meta: string;
  summary: string;
  color: string;
  roles: Role[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  icon: "house" | "car" | "waveform";
  /** Real app icon in /public (falls back to the generated icon). */
  iconImage?: string;
  facts: { label: string; value: string; note?: string }[];
  description: string;
  highlights: string[];
  stack: string[];
  accent: string;
};

export type CvContent = {
  meta: { title: string; description: string };
  nav: Record<SectionId, string>;
  profile: {
    role: string;
    focus: string;
    actions: { email: string; linkedin: string; cv: string };
    infoHeader: string;
    rows: { location: string; work: string; availability: string; email: string; linkedin: string };
    values: { location: string; work: string; availability: string };
    glanceHeader: string;
    aboutHeader: string;
  };
  stats: { label: string; value: string }[];
  about: { paragraphs: string[] };
  experience: {
    title: string;
    subtitle: string;
    stackLabel: string;
    showMore: string;
    showLess: string;
    jobs: Job[];
  };
  projects: {
    title: string;
    subtitle: string;
    screenshotsSoon: string;
    previewLabel: string;
    featuresLabel: string;
    stackLabel: string;
    items: Project[];
    gallery: { close: string; prev: string; next: string; open: string };
  };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: {
    title: string;
    school: string;
    degree: string;
    period: string;
    note: string;
    coursework: string;
    projectLabel: string;
    project: string;
  };
  languages: { title: string; items: { name: string; level: string }[] };
  contact: {
    title: string;
    text: string;
    email: string;
    linkedin: string;
    downloadCv: string;
    footer: string;
  };
};
