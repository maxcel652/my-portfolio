import Hero from "@/app/components/Hero/Hero";
import About from "@/app/components/About/About";
import Skills from "@/app/components/Skills/Skills";
import Experience from "@/app/components/Experience/Experience";
import Projects from "@/app/components/Projects/Projects";
import Archives from "@/app/components/Archives/Archives";
import EducationAndAchievements from "@/app/components/EducationAndAchievements/EducationAndAchievements";
import Clients from "@/app/components/Clients/Clients";
import Testimonials from "@/app/components/Testimonials/Testimonials";
import Contact from "@/app/components/Contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Archives />
      <EducationAndAchievements />
      <Clients />
      <Testimonials />
      <Contact />
    </>
  );
}
