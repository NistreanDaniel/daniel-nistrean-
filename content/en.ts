import type { CvContent } from "./types";

export const en: CvContent = {
  meta: {
    title: "Nistrean Daniel · React Native Developer",
    description:
      "React Native developer (iOS & Android, TypeScript) with 4 years of experience shipping apps to the App Store and Google Play. Open to remote work in the EU.",
  },
  nav: {
    profile: "Profile",
    experience: "Experience",
    projects: "Apps",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
  },
  profile: {
    role: "React Native Developer",
    focus: "Mobile (iOS & Android) · TypeScript",
    actions: { email: "email", linkedin: "LinkedIn", cv: "CV" },
    infoHeader: "Info",
    rows: { location: "Location", work: "Work", availability: "Availability", email: "Email", linkedin: "LinkedIn" },
    values: { location: "Chișinău, Moldova", work: "Open to remote (EU)", availability: "1 week after offer" },
    glanceHeader: "At a glance",
    aboutHeader: "About",
  },
  stats: [
    { label: "Software development", value: "4 years" },
    { label: "React Native", value: "3+ years" },
    { label: "Legacy app rewrite, solo", value: "~4 months" },
    { label: "Issuing a warranty (HVAC app)", value: "20 min → 1 min" },
  ],
  about: {
    paragraphs: [
      "React Native developer with 4 years of software development experience (3+ in React Native), shipping mobile apps to the App Store and Google Play.",
      "I rewrote a legacy iOS-first consumer app as a stable cross-platform React Native app, completing it as the sole mobile developer. I also built an internal operations app from scratch for an HVAC company, replacing a shared Excel workflow with real-time multi-user sync and letting installers issue a warranty in about 1 minute.",
      "Strong in offline-first sync, client/server state (TanStack Query), TypeScript, automated testing and CI/CD.",
    ],
  },
  experience: {
    title: "Experience",
    subtitle: "Where I've worked and what I shipped.",
    stackLabel: "Stack",
    showMore: "Show {n} more",
    showLess: "Show less",
    jobs: [
      {
        company: "Lumera 8",
        color: "#FF9500",
        meta: "Full-time · Aug 2025 – Jun 2026",
        summary:
          "Rewrote a legacy, iOS-first consumer app as a stable cross-platform React Native app (iOS and Android), as the sole mobile developer.",
        roles: [
          {
            title: "Software Developer (React Native)",
            period: "Aug 2025 – Jun 2026",
            bullets: [
              {
                title: "Full rewrite in about 4 months",
                detail:
                  "Started in a team of two and finished as the sole mobile developer; published on the App Store and Google Play, then continued with new features.",
              },
              {
                title: "Offline-first score tracking",
                detail: "Background sync keeps the app usable on unreliable connectivity.",
              },
              {
                title: "No more data-inconsistency bugs",
                detail: "Defined client/server state boundaries with TanStack Query, eliminating a recurring class of bugs.",
              },
              {
                title: "Structured architecture",
                detail: "Replaced inconsistent legacy code with consistent patterns, so new features no longer break existing ones.",
              },
              {
                title: "Complex features",
                detail: "Game creation and editing, group management, live leaderboards, drag-and-drop and real-time score editing.",
              },
              {
                title: "Tests, CI/CD and releases",
                detail:
                  "Automated tests (Jest), CI/CD with GitHub and EAS; handled releases to the App Store and to Google Play through Play Console.",
              },
              {
                title: "Mobile-first API contracts",
                detail: "Worked with a backend developer on API contracts shaped around mobile constraints.",
              },
            ],
            stack: ["React Native", "TypeScript", "Expo", "TanStack Query", "React Navigation", "Reanimated", "REST APIs", "EAS", "GitHub", "Jest"],
          },
        ],
      },
      {
        company: "Encrono",
        color: "#34C759",
        meta: "Contract, part-time, project-based · Jan 2025 – Present",
        summary:
          "Built an internal operations app from scratch for an HVAC company, as the sole mobile developer, alongside a Django backend developer.",
        roles: [
          {
            title: "Mobile App Developer (React Native)",
            period: "Jan 2025 – Present",
            bullets: [
              {
                title: "A warranty in 1 minute, not 20",
                detail:
                  "Replaced a shared Excel sheet that only one installer could fill in at a time (about 20 minutes each per day) with a warranty tracking system.",
              },
              {
                title: "Real-time multi-user entry",
                detail: "Installers work at the same time and no longer wait for each other.",
              },
              {
                title: "QR and barcode scanning",
                detail: "Built for real-world reliability, not only the happy path.",
              },
              {
                title: "Jira-style task board",
                detail: "For managing the company's internal tasks.",
              },
              {
                title: "State and data strategy",
                detail: "Defined TanStack Query + Redux usage to support feature growth without rewrites.",
              },
              {
                title: "UI and coding standards",
                detail: "Established UI consistency and coding standards used across the app.",
              },
            ],
            stack: ["React Native", "TypeScript", "Redux", "TanStack Query", "React Navigation", "NativeWind", "Expo"],
          },
        ],
      },
      {
        company: "Tenerlab",
        color: "#5856D6",
        meta: "Full-time · Sep 2022 – Jan 2025",
        summary: "Three roles, growing from junior web developer to mobile and backend work.",
        roles: [
          {
            title: "Backend Developer (PHP)",
            period: "Sep 2024 – Jan 2025",
            bullets: [
              {
                title: "Replaced a C++ conversion layer",
                detail:
                  "Moved a document, file and image conversion tool to Linux libraries (LibreOffice, ImageMagick) and rewrote part of its processing logic; PHP on Linux with a custom in-house framework.",
              },
            ],
            stack: ["PHP", "Linux", "LibreOffice", "ImageMagick"],
          },
          {
            title: "Mobile App Developer (React Native)",
            period: "Mar 2023 – Sep 2024",
            bullets: [
              {
                title: "iOS apps for a global luxury brand",
                detail: "Production apps used internally, including a feature that scans NFC tags and reads their data into the app.",
              },
              {
                title: "React Native and SDK upgrades",
                detail: "Kept the codebase current with new iOS releases, ahead of forced deprecations.",
              },
              {
                title: "Release process",
                detail: "From TestFlight builds to App Store submission.",
              },
              {
                title: "Team practices",
                detail: "Architecture discussions, code reviews and production-incident response.",
              },
            ],
            stack: ["React Native", "TypeScript", "Firebase", "Expo", "Xcode", "TestFlight", "App Store Connect"],
          },
          {
            title: "Web Developer (React)",
            period: "Sep 2022 – Mar 2023",
            bullets: [
              {
                title: "Started as a junior",
                detail: "Built UI features for internal React web applications and dashboards.",
              },
            ],
            stack: ["React", "TypeScript"],
          },
        ],
      },
    ],
  },
  projects: {
    title: "Apps",
    subtitle: "Personal apps I design, build and ship on my own. Currently in testing on TestFlight.",
    previewLabel: "Preview",
    featuresLabel: "Features",
    screenshotsSoon: "Screenshots coming soon",
    stackLabel: "Built with",
    gallery: { close: "Close", prev: "Previous screenshot", next: "Next screenshot", open: "Open screenshot" },
    items: [
      {
        slug: "mymorhen",
        name: "MyMorhen",
        tagline: "Home utilities, under control.",
        status: "TestFlight",
        icon: "house",
        iconImage: "/icons/mymorhen.png",
        facts: [
          { label: "Platform", value: "iOS", note: "iPhone" },
          { label: "Account", value: "None", note: "data on device" },
          { label: "Reading", value: "OCR", note: "on-device" },
          { label: "Market", value: "MD", note: "MDL, local tariffs" },
        ],
        description:
          "A mobile app for tracking home utility meters (cold and hot water, gas, electricity and custom meters). Take a photo of the meter or type the reading, and the app calculates consumption and cost, reminds you when to read, shows where the money goes and estimates gas use based on the weather.",
        highlights: [
          "On-device OCR suggests the reading from a photo; the user confirms it",
          "Weather-based gas estimate, calibrated on the user's own readings",
          "Cost analytics, year-over-year comparisons and plain-language insights",
          "Monthly local reminders per utility",
          "Offline and private: no account, data stays on the phone",
        ],
        stack: ["Expo SDK 58", "React Native", "TypeScript", "SQLite", "Zustand", "Zod", "Reanimated", "Open-Meteo", "EAS"],
        accent: "#4F46E5",
      },
      {
        slug: "mycar",
        name: "MyCar",
        tagline: "A service logbook for your car.",
        status: "TestFlight",
        icon: "car",
        iconImage: "/icons/mycar.png",
        facts: [
          { label: "Platform", value: "iOS", note: "native SwiftUI UI" },
          { label: "Tests", value: "85", note: "Jest" },
          { label: "Languages", value: "4", note: "EN · RO · RU · UK" },
          { label: "Server", value: "None", note: "fully offline" },
        ],
        description:
          "An iOS app for keeping track of a car: service history, costs and things to do. Fully offline, no account and no server. I took over an early React Native version, rewrote the UI with native iOS components, restructured the architecture and fixed data-loss bugs.",
        highlights: [
          "Native iOS UI with SwiftUI components (@expo/ui): lists, forms, menus, sheets",
          "Service history by year, with search, filters and totals per currency",
          "To-dos due by date or by mileage, with local notifications",
          "Full backup and restore (including photos and attachments), validated on import",
          "SQLite with versioned migrations, tested against 4 old schema versions",
          "85 automated tests, feature-based architecture enforced with ESLint",
        ],
        stack: ["Expo SDK 58", "React Native", "TypeScript", "Expo Router", "@expo/ui", "SQLite", "TanStack Query", "Jest"],
        accent: "#EF4444",
      },
      {
        slug: "voice-analyzer",
        name: "Vocal Spectrum Analyzer",
        tagline: "University project",
        status: "UTM",
        icon: "waveform",
        facts: [
          { label: "UI", value: "RN", note: "React Native" },
          { label: "DSP", value: "Python", note: "signal processing" },
          { label: "Hardware", value: "ESP32", note: "local server" },
        ],
        description:
          "A vocal spectrum analysis system that tells users how to mix their voice against an uploaded reference track.",
        highlights: [
          "Record your voice in the app, or pick a vocal file, next to the instrumental track",
          "Compares the spectral bands of the vocal and the track (sub-low to air)",
          "Detects issues like a boxy midrange or weak presence, and suggests concrete EQ moves",
          "React Native UI, Python signal-processing logic, ESP32 running a local server",
        ],
        stack: ["React Native", "Python", "ESP32"],
        accent: "#14B8A6",
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Core", items: ["React Native", "React", "TypeScript", "JavaScript", "Expo", "Next.js", "HTML", "CSS"] },
      { name: "Mobile & UI", items: ["React Navigation", "Reanimated", "FlashList", "NativeWind", "Mapbox", "Leaflet", "Turf.js", "Notifee", "i18next", "NFC", "QR/barcode scanning"] },
      { name: "State & Data", items: ["TanStack Query", "Redux Toolkit", "React Context", "Apollo (GraphQL)", "REST APIs"] },
      { name: "Testing & Delivery", items: ["Jest", "CI/CD (GitHub, EAS)", "Expo deployment", "TestFlight", "App Store Connect", "Google Play Console", "Git"] },
      { name: "Backend (working knowledge)", items: ["PHP", "Node.js", "Python", "SQL", "PostgreSQL"] },
      { name: "Tools", items: ["Docker", "Linux", "Xcode", "Figma"] },
      { name: "Workflow", items: ["AI-assisted development for debugging, API-contract analysis and release documentation"] },
    ],
  },
  education: {
    title: "Education",
    school: "Technical University of Moldova (UTM)",
    degree: "Bachelor's degree, Mechatronics, Robotics and Automation Engineering",
    period: "Sep 2022 – Jul 2026",
    note: "Studied while working as a developer from the first year.",
    coursework: "Relevant coursework: Python, C/C++, SQL, databases.",
    projectLabel: "University project",
    project:
      "A vocal spectrum analysis system that tells users how to mix their voice against an uploaded reference track. React Native UI, Python signal-processing logic, ESP32 running a local server.",
  },
  languages: {
    title: "Languages",
    items: [
      { name: "Romanian", level: "Native" },
      { name: "English", level: "C1" },
      { name: "Russian", level: "Fluent" },
    ],
  },
  contact: {
    title: "Let's work together",
    text: "Open to remote React Native roles in the EU. Available 1 week after an offer.",
    email: "Email me",
    linkedin: "LinkedIn",
    downloadCv: "Download CV (PDF)",
    footer: "Designed like an iOS app on purpose: that is where I spend most of my working day. Built with Next.js, TypeScript and Tailwind CSS.",
  },
};
