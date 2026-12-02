import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/content";
import { Nav } from "@/components/Nav";
import { Profile } from "@/components/Profile";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact, Education, Skills } from "@/components/Skills";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);

  return (
    <>
      <Nav locale={locale} nav={t.nav} />
      <main className="pt-12 pb-[calc(110px+env(safe-area-inset-bottom))] lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[760px] px-4">
          <Profile t={t.profile} stats={t.stats} about={t.about} />
          <Experience t={t.experience} />
          <Projects t={t.projects} />
          <Skills t={t.skills} />
          <Education t={t.education} langs={t.languages} />
          <Contact t={t.contact} />
        </div>
      </main>
    </>
  );
}
