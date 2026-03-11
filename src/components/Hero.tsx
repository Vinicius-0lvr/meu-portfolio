import { motion } from "framer-motion";
import viniciusImg from "@/assets/vinicius.png";
import { Github, Linkedin, Mail, Phone, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { tr } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-primary/30 animate-pulse-glow">
            <img src={viniciusImg} alt="Vinicius Oliveira" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-20 h-20 rounded-full bg-primary/20 blur-xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center lg:text-left"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">{tr("hero.role")}</p>
          <h1 className="text-5xl lg:text-7xl font-display font-bold mb-4">
            Vinicius<br />
            <span className="text-gradient">Oliveira</span>
          </h1>
          <p className="text-muted-foreground max-w-lg text-lg leading-relaxed mb-8">{tr("hero.desc")}</p>

          <div className="flex items-center gap-4 justify-center lg:justify-start">
            <a href="https://www.linkedin.com/in/vinicius-oliveira-101137252/" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110">
              <Linkedin className="w-5 h-5 text-primary" />
            </a>
            <a href="https://github.com/Vinicius-0lvr" target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110">
              <Github className="w-5 h-5 text-primary" />
            </a>
            <a href="mailto:vini20108@hotmail.com"
              className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110">
              <Mail className="w-5 h-5 text-primary" />
            </a>
            <a href="tel:+5511981595679"
              className="p-3 rounded-xl glass hover:border-primary/50 transition-all duration-300 hover:scale-110">
              <Phone className="w-5 h-5 text-primary" />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default Hero;
