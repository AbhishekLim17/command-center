import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedSystems from "@/components/FeaturedSystems";
import InProgress from "@/components/InProgress";
import Principles from "@/components/Principles";
import TechArsenal from "@/components/TechArsenal";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <FeaturedSystems />
      <InProgress />
      <Principles />
      <TechArsenal />
      <Timeline />
      <Contact />
    </main>
  );
}
