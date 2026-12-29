import { fetchPortfolio } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { VisitTracker } from "@/components/VisitTracker";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data } = await fetchPortfolio();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <VisitTracker />
      <Navbar name={data.profile.fullName} />
      <main id="main-content">
        <Hero profile={data.profile} />
        <About profile={data.profile} />
        <Experience experiences={data.experiences} />
        <Projects projects={data.projects} />
        <Skills skills={data.skills} />
        <Education educations={data.educations} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </div>
  );
}
