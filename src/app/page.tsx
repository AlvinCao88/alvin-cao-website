import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Hobbies from "@/components/Hobbies";
import Opinions from "@/components/Opinions";
import Photos from "@/components/Photos";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <Hobbies />
      <Experience />
      <Skills />
      <Projects />
      <Photos />
      <Opinions />
    </main>
  );
}
