
import Reveal from "@/components/Reveal";
import VideoHero from "@/components/VideoHero";
import Story from "@/components/Story";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Bridge from "@/components/Bridge";
import Software from "@/components/Software";
import Websites from "@/components/Websites";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Reveal />
      <VideoHero />
      <Story />
      <About />
      <Skills />
      <Bridge />
      <Software />
      <Websites />
      <Experience />
      <Contact />
    </main>
  );
}
