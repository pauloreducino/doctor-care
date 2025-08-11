// app/page.tsx
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
// Importe outros componentes que você criar, como Serviços, Sobre, etc.

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AboutSection />
      <ContactSection />
    </>
  );
}
