import type { CvContent } from "./types";
import { en } from "./en";

export const ro: CvContent = {
  meta: {
    title: "Nistrean Daniel · React Native Developer",
    description:
      "Dezvoltator React Native (iOS și Android, TypeScript) cu 4 ani de experiență, cu aplicații publicate în App Store și Google Play. Deschis la lucru remote în UE.",
  },
  nav: {
    profile: "Profil",
    experience: "Experiență",
    projects: "Aplicații",
    skills: "Competențe",
    education: "Studii",
    contact: "Contact",
  },
  profile: {
    role: "React Native Developer",
    focus: "Mobile (iOS și Android) · TypeScript",
    actions: { email: "email", linkedin: "LinkedIn", cv: "CV" },
    infoHeader: "Informații",
    rows: { location: "Locație", work: "Lucru", availability: "Disponibilitate", email: "Email", linkedin: "LinkedIn" },
    values: { location: "Chișinău, Moldova", work: "Deschis la remote (UE)", availability: "La 1 săpt. după ofertă" },
    glanceHeader: "Pe scurt",
    aboutHeader: "Despre",
  },
  stats: [
    { label: "Dezvoltare software", value: "4 ani" },
    { label: "React Native", value: "3+ ani" },
    { label: "Rescrierea unei aplicații, singur", value: "~4 luni" },
    { label: "Emiterea unei garanții (aplicația HVAC)", value: "20 min → 1 min" },
  ],
  about: {
    paragraphs: [
      "Dezvoltator React Native cu 4 ani de experiență în dezvoltare software (3+ în React Native), cu aplicații publicate în App Store și Google Play.",
      "Am rescris o aplicație de consum veche, făcută inițial pentru iOS, ca aplicație React Native cross-platform stabilă, finalizând-o ca singur dezvoltator mobile. Am construit de la zero o aplicație internă de operațiuni pentru o companie HVAC, care a înlocuit un fișier Excel comun cu sincronizare în timp real pentru mai mulți utilizatori, iar instalatorii emit acum o garanție în aproximativ 1 minut.",
      "Puncte forte: sincronizare offline-first, stare client/server (TanStack Query), TypeScript, testare automată și CI/CD.",
    ],
  },
  experience: {
    title: "Experiență",
    subtitle: "Unde am lucrat și ce am livrat.",
    stackLabel: "Tehnologii",
    showMore: "Încă {n}",
    showLess: "Mai puțin",
    jobs: [
      {
        company: "Lumera 8",
        color: en.experience.jobs[0].color,
        meta: "Normă întreagă · aug. 2025 – iun. 2026",
        summary:
          "Am rescris o aplicație de consum veche, făcută inițial pentru iOS, ca aplicație React Native cross-platform stabilă (iOS și Android), ca singur dezvoltator mobile.",
        roles: [
          {
            title: "Software Developer (React Native)",
            period: "aug. 2025 – iun. 2026",
            bullets: [
              {
                title: "Rescriere completă în aproximativ 4 luni",
                detail:
                  "Am început într-o echipă de doi și am terminat ca singur dezvoltator mobile; aplicația e publicată în App Store și Google Play, apoi am continuat cu funcționalități noi.",
              },
              {
                title: "Evidența scorurilor offline-first",
                detail: "Sincronizarea în fundal ține aplicația utilizabilă și cu conexiune instabilă.",
              },
              {
                title: "Fără bug-uri de date inconsistente",
                detail: "Am definit granițele dintre starea de client și cea de server cu TanStack Query, eliminând o categorie recurentă de bug-uri.",
              },
              {
                title: "Arhitectură structurată",
                detail: "Am înlocuit codul vechi și inconsecvent cu tipare consecvente, astfel încât funcționalitățile noi nu mai strică ce exista.",
              },
              {
                title: "Funcționalități complexe",
                detail: "Crearea și editarea jocurilor, gestionarea grupurilor, clasamente live, drag-and-drop și editarea scorurilor în timp real.",
              },
              {
                title: "Teste, CI/CD și lansări",
                detail:
                  "Teste automate (Jest), CI/CD cu GitHub și EAS; am gestionat lansările în App Store și în Google Play prin Play Console.",
              },
              {
                title: "Contracte API gândite pentru mobile",
                detail: "Am lucrat cu un dezvoltator backend la contracte API adaptate constrângerilor mobile.",
              },
            ],
            stack: en.experience.jobs[0].roles[0].stack,
          },
        ],
      },
      {
        company: "Encrono",
        color: en.experience.jobs[1].color,
        meta: "Contract, part-time, pe proiect · ian. 2025 – prezent",
        summary:
          "Am construit de la zero o aplicație internă de operațiuni pentru o companie HVAC, ca singur dezvoltator mobile, alături de un dezvoltator backend Django.",
        roles: [
          {
            title: "Mobile App Developer (React Native)",
            period: "ian. 2025 – prezent",
            bullets: [
              {
                title: "O garanție în 1 minut, nu în 20",
                detail:
                  "Am înlocuit un fișier Excel comun, completat de un singur instalator odată (aproximativ 20 de minute pe zi fiecare), cu un sistem de evidență a garanțiilor.",
              },
              {
                title: "Introducere simultană în timp real",
                detail: "Instalatorii lucrează în același timp și nu se mai așteaptă unul pe altul.",
              },
              {
                title: "Scanare QR și coduri de bare",
                detail: "Gândită pentru fiabilitate în condiții reale, nu doar pentru scenariul ideal.",
              },
              {
                title: "Panou de sarcini în stil Jira",
                detail: "Pentru gestionarea sarcinilor interne ale companiei.",
              },
              {
                title: "Strategia pentru stare și date",
                detail: "Am definit folosirea TanStack Query + Redux, ca aplicația să poată crește fără rescrieri.",
              },
              {
                title: "Standarde de UI și de cod",
                detail: "Am stabilit consecvența interfeței și standardele de cod folosite în toată aplicația.",
              },
            ],
            stack: en.experience.jobs[1].roles[0].stack,
          },
        ],
      },
      {
        company: "Tenerlab",
        color: en.experience.jobs[2].color,
        meta: "Normă întreagă · sep. 2022 – ian. 2025",
        summary: "Trei roluri, de la dezvoltator web junior la mobile și backend.",
        roles: [
          {
            title: "Backend Developer (PHP)",
            period: "sep. 2024 – ian. 2025",
            bullets: [
              {
                title: "Am înlocuit un strat de conversie în C++",
                detail:
                  "Am mutat un instrument de conversie a documentelor, fișierelor și imaginilor pe biblioteci Linux (LibreOffice, ImageMagick) și am rescris o parte din logica de procesare; PHP pe Linux, cu un framework intern.",
              },
            ],
            stack: en.experience.jobs[2].roles[0].stack,
          },
          {
            title: "Mobile App Developer (React Native)",
            period: "mar. 2023 – sep. 2024",
            bullets: [
              {
                title: "Aplicații iOS pentru un brand de lux global",
                detail: "Aplicații în producție folosite intern, inclusiv o funcționalitate care scanează etichete NFC și le citește datele.",
              },
              {
                title: "Actualizări React Native și SDK",
                detail: "Am ținut codul la zi cu noile versiuni iOS, înainte de deprecierile forțate.",
              },
              {
                title: "Procesul de lansare",
                detail: "De la build-uri TestFlight până la trimiterea în App Store.",
              },
              {
                title: "Lucru în echipă",
                detail: "Discuții de arhitectură, code review și rezolvarea incidentelor din producție.",
              },
            ],
            stack: en.experience.jobs[2].roles[1].stack,
          },
          {
            title: "Web Developer (React)",
            period: "sep. 2022 – mar. 2023",
            bullets: [
              {
                title: "Am început ca junior",
                detail: "Am construit funcționalități de interfață pentru aplicații web și dashboard-uri interne în React.",
              },
            ],
            stack: en.experience.jobs[2].roles[2].stack,
          },
        ],
      },
    ],
  },
  projects: {
    title: "Aplicații",
    subtitle: "Aplicații personale pe care le proiectez, construiesc și lansez singur. Acum în testare pe TestFlight.",
    previewLabel: "Previzualizare",
    featuresLabel: "Funcționalități",
    screenshotsSoon: "Capturi de ecran în curând",
    stackLabel: "Tehnologii",
    gallery: { close: "Închide", prev: "Captura anterioară", next: "Captura următoare", open: "Deschide captura" },
    items: [
      {
        ...en.projects.items[0],
        tagline: "Utilitățile casei, sub control.",
        status: "TestFlight",
        facts: [
          { label: "Platformă", value: "iOS", note: "iPhone" },
          { label: "Cont", value: "Nu", note: "datele pe telefon" },
          { label: "Citire", value: "OCR", note: "pe dispozitiv" },
          { label: "Piață", value: "MD", note: "MDL, tarife locale" },
        ],
        description:
          "O aplicație mobilă pentru evidența contoarelor casei (apă rece și caldă, gaz, curent electric și contoare personalizate). Fotografiezi contorul sau scrii indexul, iar aplicația calculează consumul și costul, îți amintește când să citești, arată unde se duc banii și estimează consumul de gaz în funcție de vreme.",
        highlights: [
          "OCR pe dispozitiv care propune indexul din poză; utilizatorul îl confirmă",
          "Estimarea gazului după vreme, calibrată pe citirile utilizatorului",
          "Analiza costurilor, comparații cu anul trecut și observații în limbaj simplu",
          "Remindere lunare locale pentru fiecare utilitate",
          "Offline și privat: fără cont, datele rămân pe telefon",
        ],
      },
      {
        ...en.projects.items[1],
        tagline: "Carnet de service pentru mașina ta.",
        status: "TestFlight",
        facts: [
          { label: "Platformă", value: "iOS", note: "UI nativ SwiftUI" },
          { label: "Teste", value: "85", note: "Jest" },
          { label: "Limbi", value: "4", note: "EN · RO · RU · UK" },
          { label: "Server", value: "Nu", note: "complet offline" },
        ],
        description:
          "O aplicație iOS pentru evidența unei mașini: istoricul de service, costurile și lucrurile de făcut. Complet offline, fără cont și fără server. Am preluat o versiune inițială în React Native, am rescris interfața cu componente native iOS, am restructurat arhitectura și am reparat bug-uri cu pierdere de date.",
        highlights: [
          "Interfață nativă iOS cu componente SwiftUI (@expo/ui): liste, formulare, meniuri, foi modale",
          "Istoric de service pe ani, cu căutare, filtre și totaluri pe valute",
          "Sarcini cu termen pe dată sau pe kilometraj, cu notificări locale",
          "Backup și restaurare completă (inclusiv poze și atașamente), validată la import",
          "SQLite cu migrări versionate, testate pe 4 versiuni vechi de schemă",
          "85 de teste automate, arhitectură pe funcționalități impusă prin ESLint",
        ],
      },
      {
        ...en.projects.items[2],
        name: "Analizor de spectru vocal",
        tagline: "Proiect universitar",
        facts: [
          { label: "UI", value: "RN", note: "React Native" },
          { label: "DSP", value: "Python", note: "procesarea semnalului" },
          { label: "Hardware", value: "ESP32", note: "server local" },
        ],
        description:
          "Un sistem de analiză a spectrului vocal care le spune utilizatorilor cum să-și mixeze vocea față de o piesă de referință încărcată.",
        highlights: [
          "Îți înregistrezi vocea în aplicație sau alegi un fișier vocal, alături de piesa instrumentală",
          "Compară benzile spectrale ale vocii și ale piesei (de la sub-low la air)",
          "Detectează probleme, de exemplu mediile „boxy” sau prezența slabă, și propune ajustări EQ concrete",
          "Interfață React Native, procesarea semnalului în Python, ESP32 cu server local",
        ],
      },
    ],
  },
  skills: {
    title: "Competențe",
    groups: [
      { ...en.skills.groups[0], name: "Bază" },
      { ...en.skills.groups[1], name: "Mobile și UI", items: en.skills.groups[1].items.map((s) => (s === "QR/barcode scanning" ? "Scanare QR/coduri de bare" : s)) },
      { ...en.skills.groups[2], name: "Stare și date" },
      { ...en.skills.groups[3], name: "Testare și livrare" },
      { ...en.skills.groups[4], name: "Backend (cunoștințe de lucru)" },
      { ...en.skills.groups[5], name: "Instrumente" },
      { name: "Mod de lucru", items: ["Dezvoltare asistată de AI pentru debugging, analiza contractelor API și documentația de lansare"] },
    ],
  },
  education: {
    title: "Studii",
    school: "Universitatea Tehnică a Moldovei (UTM)",
    degree: "Licență, Inginerie Mecatronică, Robotică și Automatizări",
    period: "sep. 2022 – iul. 2026",
    note: "Am studiat lucrând ca dezvoltator încă din primul an.",
    coursework: "Cursuri relevante: Python, C/C++, SQL, baze de date.",
    projectLabel: "Proiect universitar",
    project:
      "Un sistem de analiză a spectrului vocal care le spune utilizatorilor cum să-și mixeze vocea față de o piesă de referință încărcată. Interfață React Native, procesarea semnalului în Python, ESP32 cu server local.",
  },
  languages: {
    title: "Limbi",
    items: [
      { name: "Română", level: "Nativă" },
      { name: "Engleză", level: "C1" },
      { name: "Rusă", level: "Fluent" },
    ],
  },
  contact: {
    title: "Hai să lucrăm împreună",
    text: "Deschis la roluri remote de React Native în UE. Disponibil la 1 săptămână după ofertă.",
    email: "Scrie-mi",
    linkedin: "LinkedIn",
    downloadCv: "Descarcă CV (PDF)",
    footer: "Arată ca o aplicație iOS intenționat: acolo îmi petrec cea mai mare parte a zilei de lucru. Făcut cu Next.js, TypeScript și Tailwind CSS.",
  },
};
