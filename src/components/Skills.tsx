import { motion } from "framer-motion";
import { Cpu, Wifi, Code, Monitor, Server, Database, Globe, Headphones, Users, Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Skills = () => {
  const { tr } = useLanguage();

  const skillCategories = [
    { title: tr("skill.hardware"), icon: Cpu, skills: ["Montagem de PCs", "Diagnóstico USB", "Câmeras IP", "Otimização", "Periféricos"], color: "from-blue-500 to-cyan-400" },
    { title: tr("skill.redes"), icon: Wifi, skills: ["Roteadores", "Repetidores", "Wi-Fi", "TCP/IP", "Conectividade"], color: "from-cyan-400 to-teal-400" },
    { title: tr("skill.programacao"), icon: Code, skills: ["Java", "Python", "POO", "Estruturas de dados", "Lógica"], color: "from-teal-400 to-emerald-400" },
    { title: tr("skill.web"), icon: Globe, skills: ["HTML", "CSS", "JavaScript", "Responsividade"], color: "from-emerald-400 to-blue-400" },
    { title: tr("skill.sistemas"), icon: Monitor, skills: ["SGHX", "MV", "TASY", "GLPI", "ERP"], color: "from-blue-400 to-indigo-400" },
    { title: tr("skill.banco"), icon: Database, skills: ["SQL", "Oracle", "Modelagem", "UML"], color: "from-indigo-400 to-blue-500" },
    { title: tr("skill.suporte"), icon: Headphones, skills: ["N1/N2", "Troubleshooting", "Suporte Remoto", "Tickets"], color: "from-violet-400 to-purple-400" },
    { title: tr("skill.soft"), icon: Users, skills: ["Trabalho em equipe", "Comunicação", "Resolução de problemas", "Proatividade"], color: "from-purple-400 to-pink-400" },
    { title: tr("skill.ferramentas"), icon: Wrench, skills: ["Pacote Office", "GLPI", "Git", "Windows Server"], color: "from-pink-400 to-rose-400" },
  ];

  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">{tr("skills.title")}</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold">{tr("skills.heading")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 group cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-6 h-6 text-background" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-3">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs font-mono rounded-full bg-secondary text-secondary-foreground">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8 glow-border">
          <div className="flex items-center gap-3 mb-4">
            <Server className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-display font-semibold">{tr("skills.setup")}</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {["Ryzen 5 5600G", "RTX 3060", "16GB RAM", "SSD NVMe 2TB", "2x Monitor 240Hz"].map((item) => (
              <span key={item} className="px-4 py-2 rounded-xl bg-primary/10 text-primary font-mono text-sm border border-primary/20">{item}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
