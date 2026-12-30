import { Ending } from "@/components/home/Ending";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { PageMotion } from "@/components/home/PageMotion";
import { Projects } from "@/components/home/Projects";
import { Skills } from "@/components/home/Skills";

export default function Home() {
  return (
    <>
      <a className="skip" href="#experience">
        Skip to content
      </a>
      <Hero />
      <main>
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Ending />
      <PageMotion />
    </>
  );
}
