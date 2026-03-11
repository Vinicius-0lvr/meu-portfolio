import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { tr } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div id="portfolio-content">
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </div>
      <footer className="py-8 text-center text-muted-foreground text-sm font-mono border-t border-border/50">
        © 2026 Vinicius Oliveira. {tr("footer.rights")}
      </footer>
    </div>
  );
};

export default Index;
