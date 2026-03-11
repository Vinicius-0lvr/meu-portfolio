import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Linkedin, Github, MapPin, ArrowUpRight, MessageCircle, PhoneCall, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const [showPhoneOptions, setShowPhoneOptions] = useState(false);
  const { tr } = useLanguage();

  const contactItems = [
    { icon: Mail, label: tr("contact.email"), value: "vini20108@hotmail.com", href: "mailto:vini20108@hotmail.com" },
    { icon: Phone, label: tr("contact.phone"), value: "(11) 98159-5679", href: "phone-options" },
    { icon: Linkedin, label: "LinkedIn", value: "Vinicius Oliveira", href: "https://www.linkedin.com/in/vinicius-oliveira-101137252/" },
    { icon: Github, label: "GitHub", value: "Vinicius-0lvr", href: "https://github.com/Vinicius-0lvr" },
  ];

  return (
    <section id="contato" className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">{tr("contact.title")}</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">{tr("contact.heading")}</h2>
          <p className="text-muted-foreground max-w-md mx-auto">{tr("contact.desc")}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          {contactItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {item.href === "phone-options" ? (
                <motion.button
                  whileHover={{ y: -3 }}
                  onClick={() => setShowPhoneOptions(true)}
                  className="w-full glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/30 transition-all duration-300 group text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground font-mono uppercase">{item.label}</p>
                    <p className="text-sm font-medium truncate">{item.value}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </motion.button>
              ) : (
                <motion.a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/30 transition-all duration-300 group text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-foreground font-mono uppercase">{item.label}</p>
                    <p className="text-sm font-medium truncate">{item.value}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </motion.a>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <MapPin className="w-4 h-4" />
          <span>São Paulo, SP - Brasil</span>
        </motion.div>
      </div>

      {/* Phone Options Modal */}
      <AnimatePresence>
        {showPhoneOptions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowPhoneOptions(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="glass rounded-2xl p-6 max-w-sm w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowPhoneOptions(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="font-display font-semibold text-lg mb-1">{tr("contact.callOrWhatsapp")}</h3>
              <p className="text-muted-foreground text-sm mb-6">(11) 98159-5679</p>

              <div className="flex gap-3">
                <a
                  href="tel:+5511981595679"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-medium transition-colors border border-primary/20"
                >
                  <PhoneCall className="w-5 h-5" />
                  {tr("contact.call")}
                </a>
                <a
                  href="https://wa.me/5511981595679"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-medium transition-colors border border-emerald-500/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  {tr("contact.whatsapp")}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
