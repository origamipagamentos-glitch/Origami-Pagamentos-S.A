import { About } from "@/components/About";
import { Cards } from "@/components/Cards";
import { Contact } from "@/components/Contact";
import { Founder } from "@/components/Founder";
import { Hero } from "@/components/Hero";
import { Interop } from "@/components/Interop";
import { MobileCta } from "@/components/MobileCta";
import { Nav } from "@/components/Nav";
import { Payments } from "@/components/Payments";
import { Sprite } from "@/components/Sprite";

export default function Home() {
  return (
    <>
      <Sprite />
      <Nav />
      <main id="topo">
        <Hero />
        <Payments />
        <Interop />
        <Cards />
        <About />
        <Founder />
        <Contact />
      </main>
      <MobileCta />
    </>
  );
}
