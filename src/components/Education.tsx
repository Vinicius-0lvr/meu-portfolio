import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, Languages, ExternalLink, X } from "lucide-react";
import { useState } from "react";
import logoFiap from "@/assets/logo-fiap.png";
import certOracle from "@/assets/cert-oracle.png";
import certRedes from "@/assets/cert-redes.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Education = () => {
  const [viewingCert, setViewingCert] = useState<string | null>(null);
  const { tr } = useLanguage();

  const education = [
    {
      institution: "FIAP",
      logo: logoFiap,
      course: tr("edu.fiap.course"),
      period: "Fev. 2025 - Atual",
      type: tr("edu.fiap.type"),
      url: "https://www.fiap.com.br/",
      about: tr("edu.fiap.about"),
    },
    {
      institution: "Zenaide Vilalva de Araújo",
      logo: null,
      course: tr("edu.medio.course"),
      period: "Fev. 2017 - Dez. 2019",
      type: tr("edu.medio.type"),
      url: null,
      about: null,
    },
  ];

  const courses = [
    { name: "Banco de Dados Oracle", institution: "FIAP", year: "2025", hours: "60h", cert: certOracle },
    { name: "Redes de Computadores", institution: "FIAP", year: "2025", hours: "60h", cert: certRedes },
    { name: "SQL", institution: "FIAP", year: "2025", hours: null, cert: null },
    { name: "Java - Básico", institution: "Fundação Bradesco", year: "2023", hours: null, cert: null },
    { name: "Python - Básico", institution: "Fundação Bradesco", year: "2023", hours: null, cert: null },
    { name: "CNA Master in English", institution: "CNA", year: "2020", hours: null, cert: null },
    { name: "Pacote Office", institution: "INEP Osasco", year: "2017", hours: null, cert: null },
  ];

  return (
    <section id="formacao" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">{tr("edu.title")}</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold">{tr("edu.heading")}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {education.map((edu, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                {edu.logo ? (
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm border border-border/50 flex items-center justify-center shrink-0 overflow-hidden p-2">
                    <img src={edu.logo} alt={`Logo ${edu.institution}`} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-primary/70 uppercase tracking-wider">{edu.type}</span>
                    {edu.url && (
                      <a href={edu.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <h3 className="text-lg font-display font-semibold">{edu.institution}</h3>
                </div>
              </div>
              <h4 className="text-sm font-medium mb-1">{edu.course}</h4>
              {edu.about && <p className="text-muted-foreground/70 text-xs italic mb-2">{edu.about}</p>}
              <p className="text-muted-foreground/60 text-xs font-mono">{edu.period}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6 mb-12 flex items-center gap-4">
          <Languages className="w-6 h-6 text-primary shrink-0" />
          <div>
            <h3 className="font-display font-semibold">{tr("edu.advEnglish")}</h3>
            <p className="text-muted-foreground text-sm">B2 First Certificate • CNA Master in English</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-display font-semibold">{tr("edu.courses")}</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => course.cert && setViewingCert(course.cert)}
                className={`glass rounded-xl p-4 hover:border-primary/30 transition-all duration-300 ${course.cert ? "cursor-pointer" : "cursor-default"}`}
              >
                <p className="font-medium text-sm mb-1">{course.name}</p>
                <p className="text-muted-foreground text-xs">{course.institution}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-primary/60 text-xs font-mono">{course.year}</p>
                  {course.hours && <span className="text-primary/40 text-xs font-mono">• {course.hours}</span>}
                  {course.cert && (
                    <span className="ml-auto text-[10px] font-mono text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
                      {tr("edu.viewCert")}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {viewingCert && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setViewingCert(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setViewingCert(null)} className="absolute -top-4 -right-4 z-10 p-2 rounded-full bg-background border border-border hover:border-primary/50 transition-colors">
                <X className="w-5 h-5" />
              </button>
              <img src={viewingCert} alt="Certificado" className="w-full rounded-2xl shadow-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Education;
