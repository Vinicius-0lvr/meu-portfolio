import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "pt" | "en" | "es";

type Translations = Record<string, Record<Lang, string>>;

export const t: Translations = {
  // Navbar
  "nav.inicio": { pt: "Início", en: "Home", es: "Inicio" },
  "nav.experiencia": { pt: "Experiência", en: "Experience", es: "Experiencia" },
  "nav.skills": { pt: "Skills", en: "Skills", es: "Habilidades" },
  "nav.formacao": { pt: "Formação", en: "Education", es: "Formación" },
  "nav.contato": { pt: "Contato", en: "Contact", es: "Contacto" },

  // Hero
  "hero.role": { pt: "Analista de Suporte Pleno", en: "Mid-Level Support Analyst", es: "Analista de Soporte Pleno" },
  "hero.desc": {
    pt: "Suporte técnico N1/N2, entusiasta de desenvolvimento de software e redes. Cursando Análise e Desenvolvimento de Sistemas na FIAP.",
    en: "N1/N2 Technical Support, software development and networking enthusiast. Studying Systems Analysis and Development at FIAP.",
    es: "Soporte técnico N1/N2, entusiasta del desarrollo de software y redes. Cursando Análisis y Desarrollo de Sistemas en FIAP.",
  },

  // Experience
  "exp.title": { pt: "Trajetória", en: "Career Path", es: "Trayectoria" },
  "exp.heading": { pt: "Experiência Profissional", en: "Professional Experience", es: "Experiencia Profesional" },

  // Skills
  "skills.title": { pt: "Habilidades", en: "Skills", es: "Habilidades" },
  "skills.heading": { pt: "Conhecimentos Técnicos", en: "Technical Knowledge", es: "Conocimientos Técnicos" },
  "skills.setup": { pt: "Meu Setup", en: "My Setup", es: "Mi Setup" },

  // Education
  "edu.title": { pt: "Formação", en: "Education", es: "Formación" },
  "edu.heading": { pt: "Educação & Certificados", en: "Education & Certificates", es: "Educación & Certificados" },
  "edu.courses": { pt: "Cursos & Certificações", en: "Courses & Certifications", es: "Cursos & Certificaciones" },
  "edu.viewCert": { pt: "Ver certificado", en: "View certificate", es: "Ver certificado" },
  "edu.advEnglish": { pt: "Inglês Avançado", en: "Advanced English", es: "Inglés Avanzado" },

  // Contact
  "contact.title": { pt: "Contato", en: "Contact", es: "Contacto" },
  "contact.heading": { pt: "Vamos conversar?", en: "Let's talk?", es: "¿Hablamos?" },
  "contact.desc": {
    pt: "Estou aberto a novas oportunidades e desafios na área de tecnologia.",
    en: "I'm open to new opportunities and challenges in the technology field.",
    es: "Estoy abierto a nuevas oportunidades y desafíos en el área de tecnología.",
  },
  "contact.email": { pt: "E-mail", en: "Email", es: "Correo" },
  "contact.phone": { pt: "Telefone", en: "Phone", es: "Teléfono" },
  "contact.callOrWhatsapp": { pt: "Ligar ou WhatsApp?", en: "Call or WhatsApp?", es: "¿Llamar o WhatsApp?" },
  "contact.call": { pt: "Ligar", en: "Call", es: "Llamar" },
  "contact.whatsapp": { pt: "WhatsApp", en: "WhatsApp", es: "WhatsApp" },

  // Footer
  "footer.rights": { pt: "Todos os direitos reservados.", en: "All rights reserved.", es: "Todos los derechos reservados." },

  // PDF
  "pdf.download": { pt: "Baixar PDF", en: "Download PDF", es: "Descargar PDF" },
  "pdf.generating": { pt: "Gerando...", en: "Generating...", es: "Generando..." },

  // Skills categories
  "skill.hardware": { pt: "Hardware", en: "Hardware", es: "Hardware" },
  "skill.redes": { pt: "Redes", en: "Networking", es: "Redes" },
  "skill.programacao": { pt: "Programação", en: "Programming", es: "Programación" },
  "skill.web": { pt: "Web", en: "Web", es: "Web" },
  "skill.sistemas": { pt: "Sistemas", en: "Systems", es: "Sistemas" },
  "skill.banco": { pt: "Banco de Dados", en: "Databases", es: "Bases de Datos" },
  "skill.suporte": { pt: "Suporte Técnico", en: "Tech Support", es: "Soporte Técnico" },
  "skill.soft": { pt: "Soft Skills", en: "Soft Skills", es: "Soft Skills" },
  "skill.ferramentas": { pt: "Ferramentas", en: "Tools", es: "Herramientas" },

  // Experience descriptions
  "exp.activeware.role": { pt: "Analista de Suporte Pleno", en: "Mid-Level Support Analyst", es: "Analista de Soporte Pleno" },
  "exp.activeware.about": {
    pt: "Empresa brasileira de tecnologia em diagnóstico por imagem odontológico desde 1998. Desenvolve câmeras intraorais e software para consultórios.",
    en: "Brazilian dental imaging technology company since 1998. Develops intraoral cameras and software for dental offices.",
    es: "Empresa brasileña de tecnología en diagnóstico por imagen odontológico desde 1998. Desarrolla cámaras intraorales y software para consultorios.",
  },
  "exp.activeware.desc": {
    pt: "Recebimento e teste de câmeras intraorais, configuração de câmeras na rede do cliente, suporte técnico avançado ao software ERP e atividades de sustentação.",
    en: "Receiving and testing intraoral cameras, configuring cameras on client networks, advanced ERP software technical support and sustaining activities.",
    es: "Recepción y prueba de cámaras intraorales, configuración de cámaras en la red del cliente, soporte técnico avanzado al software ERP y actividades de sustentación.",
  },
  "exp.salux.role": { pt: "Analista de Suporte a Sistemas", en: "Systems Support Analyst", es: "Analista de Soporte a Sistemas" },
  "exp.salux.about": {
    pt: "Health tech especializada em transformação digital na saúde com IA, gestão hospitalar inteligente e automação de processos clínicos.",
    en: "Health tech specialized in digital transformation in healthcare with AI, intelligent hospital management and clinical process automation.",
    es: "Health tech especializada en transformación digital en salud con IA, gestión hospitalaria inteligente y automatización de procesos clínicos.",
  },
  "exp.salux.desc": {
    pt: "Atendimento N1 com software de gestão hospitalar, acompanhamento de tickets, resolução de bugs e suporte técnico aos usuários. Escala 12x36.",
    en: "N1 support with hospital management software, ticket tracking, bug resolution and technical support. 12x36 shifts.",
    es: "Atención N1 con software de gestión hospitalaria, seguimiento de tickets, resolución de bugs y soporte técnico a usuarios. Escala 12x36.",
  },
  "exp.liberty.role": { pt: "Analista de Suporte a Sistemas", en: "Systems Support Analyst", es: "Analista de Soporte a Sistemas" },
  "exp.liberty.about": {
    pt: "Empresa de tecnologia e experiência para transformar a saúde do Brasil, com soluções inteligentes de atendimento e gestão no setor de saúde.",
    en: "Technology and experience company transforming healthcare in Brazil, with intelligent service and management solutions in the health sector.",
    es: "Empresa de tecnología y experiencia para transformar la salud de Brasil, con soluciones inteligentes de atención y gestión en el sector salud.",
  },
  "exp.liberty.desc": {
    pt: "Analista N2 de Suporte ao software SGHX. Suporte técnico eficiente com conhecimentos em Java para soluções personalizadas.",
    en: "N2 Support Analyst for SGHX software. Efficient technical support with Java knowledge for custom solutions.",
    es: "Analista N2 de Soporte al software SGHX. Soporte técnico eficiente con conocimientos en Java para soluciones personalizadas.",
  },
  "exp.jc.role": { pt: "Atendente", en: "Customer Service", es: "Atención al cliente" },
  "exp.jc.about": {
    pt: "Assistência técnica especializada em eletrônicos e equipamentos.",
    en: "Specialized technical assistance for electronics and equipment.",
    es: "Asistencia técnica especializada en electrónicos y equipos.",
  },
  "exp.jc.desc": {
    pt: "Atendimento ao público e cadastramento de aparelhos e documentos.",
    en: "Customer service and equipment/document registration.",
    es: "Atención al público y registro de aparatos y documentos.",
  },

  // Education items
  "edu.fiap.course": { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development", es: "Análisis y Desarrollo de Sistemas" },
  "edu.fiap.type": { pt: "Graduação", en: "Bachelor's Degree", es: "Grado" },
  "edu.fiap.about": {
    pt: "Centro universitário referência em tecnologia, inovação e negócios no Brasil, com graduações, MBAs e pós-graduações.",
    en: "Reference university center in technology, innovation and business in Brazil, with degrees, MBAs and postgraduate programs.",
    es: "Centro universitario referencia en tecnología, innovación y negocios en Brasil, con grados, MBAs y posgrados.",
  },
  "edu.medio.course": { pt: "Ensino Médio", en: "High School", es: "Bachillerato" },
  "edu.medio.type": { pt: "Ensino Médio", en: "High School", es: "Bachillerato" },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  tr: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "pt",
  setLang: () => {},
  tr: (key) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("pt");
  const tr = (key: string) => t[key]?.[lang] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
