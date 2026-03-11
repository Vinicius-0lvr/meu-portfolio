import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Download, Globe } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage, Lang } from "@/contexts/LanguageContext";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

const langLabels: Record<Lang, string> = { pt: "PT", en: "EN", es: "ES" };

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [generating, setGenerating] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, tr } = useLanguage();

  const navItems = [
    { label: tr("nav.inicio"), href: "#" },
    { label: tr("nav.experiencia"), href: "#experiencia" },
    { label: tr("nav.skills"), href: "#skills" },
    { label: tr("nav.formacao"), href: "#formacao" },
    { label: tr("nav.contato"), href: "#contato" },
  ];

  const exportPDF = useCallback(async () => {
    setGenerating(true);
    try {
      const el = document.getElementById("portfolio-content");
      if (!el) return;
      const canvas = await html2canvas(el, { scale: 2, useCORS: true, logging: false });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = (canvas.height * pdfW) / canvas.width;
      let position = 0;
      const pageH = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, "PNG", 0, position, pdfW, pdfH);
      let remaining = pdfH - pageH;
      while (remaining > 0) {
        position -= pageH;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfW, pdfH);
        remaining -= pageH;
      }
      pdf.save("Vinicius_Oliveira_Portfolio.pdf");
    } catch (e) {
      console.error("PDF generation error:", e);
    } finally {
      setGenerating(false);
    }
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <div className="max-w-5xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
        <a href="#" className="font-display font-bold text-lg text-gradient">V.O</a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="p-2 rounded-xl hover:bg-secondary transition-colors flex items-center gap-1 text-sm font-mono"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{langLabels[lang]}</span>
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute right-0 top-full mt-2 glass rounded-xl p-2 flex flex-col gap-1 min-w-[80px]"
                >
                  {(["pt", "en", "es"] as Lang[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
                    >
                      {langLabels[l]}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-secondary transition-colors"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* PDF */}
          <button
            onClick={exportPDF}
            disabled={generating}
            className="p-2 rounded-xl hover:bg-secondary transition-colors disabled:opacity-50"
            title={tr("pdf.download")}
          >
            <Download className={`w-4 h-4 ${generating ? "animate-pulse" : ""}`} />
          </button>

          {/* Mobile toggle */}
          <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 max-w-5xl mx-auto glass rounded-2xl p-4 flex flex-col gap-3"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium py-2"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
