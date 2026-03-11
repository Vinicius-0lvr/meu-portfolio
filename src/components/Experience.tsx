import { motion } from "framer-motion";
import { ExternalLink, Calendar, Building2 } from "lucide-react";
import logoActiveware from "@/assets/logo-activeware.png";
import logoSalux from "@/assets/logo-salux.png";
import logoLiberty from "@/assets/logo-liberty.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Experience = () => {
  const { tr } = useLanguage();

  const experiences = [
    {
      company: "Activeware",
      logo: logoActiveware,
      role: tr("exp.activeware.role"),
      period: "Mai. 2025 - Atual",
      duration: "9 meses",
      url: "https://activeware.com.br/",
      about: tr("exp.activeware.about"),
      description: tr("exp.activeware.desc"),
      tags: ["ERP", "Câmeras IP", "Redes", "N2"],
    },
    {
      company: "Salux",
      logo: logoSalux,
      role: tr("exp.salux.role"),
      period: "Jan. 2025 - Mai. 2025",
      duration: "4 meses",
      url: "https://salux.com.br/",
      about: tr("exp.salux.about"),
      description: tr("exp.salux.desc"),
      tags: ["Gestão Hospitalar", "N1", "GLPI", "Tickets"],
    },
    {
      company: "Liberty Health Tech",
      logo: logoLiberty,
      role: tr("exp.liberty.role"),
      period: "Jul. 2023 - Nov. 2024",
      duration: "1 ano e 4 meses",
      url: "https://www.libertyhealth.com.br/",
      about: tr("exp.liberty.about"),
      description: tr("exp.liberty.desc"),
      tags: ["SGHX", "Java", "N2", "Saúde"],
    },
    {
      company: "JC Eletrônica",
      logo: null,
      role: tr("exp.jc.role"),
      period: "Mai. 2016 - Fev. 2021",
      duration: "4 anos e 9 meses",
      url: null,
      about: tr("exp.jc.about"),
      description: tr("exp.jc.desc"),
      tags: ["Atendimento", "Eletrônica"],
    },
  ];

  return (
    <section id="experiencia" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">{tr("exp.title")}</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold">{tr("exp.heading")}</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 lg:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-8 lg:pl-20"
              >
                <div className="absolute left-0 lg:left-8 top-2 w-3 h-3 rounded-full bg-primary -translate-x-[5px] shadow-[0_0_10px_hsl(205_90%_55%/0.5)]" />

                <div className="glass rounded-2xl p-6 lg:p-8 hover:border-primary/30 transition-all duration-500 group">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      {exp.logo ? (
                        <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm border border-border/50 flex items-center justify-center shrink-0 overflow-hidden p-2">
                          <img src={exp.logo} alt={`Logo ${exp.company}`} className="w-full h-full object-contain" />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                          <Building2 className="w-6 h-6 text-primary" />
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-display font-semibold group-hover:text-primary transition-colors">
                            {exp.company}
                          </h3>
                          {exp.url && (
                            <a href={exp.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                        <p className="text-primary/80 font-medium">{exp.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm font-mono shrink-0">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                      <span className="text-primary/60">({exp.duration})</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground/70 text-sm italic mb-3 pl-0 lg:pl-[4.5rem]">{exp.about}</p>
                  <p className="text-muted-foreground leading-relaxed mb-4 pl-0 lg:pl-[4.5rem]">{exp.description}</p>

                  <div className="flex flex-wrap gap-2 pl-0 lg:pl-[4.5rem]">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary/80 border border-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
