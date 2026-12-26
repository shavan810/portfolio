
import { motion } from "framer-motion";
import { Github, Linkedin, MessageCircle } from "lucide-react";
import { site } from "../data/site";

export const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
  >
    {children}
  </motion.div>
);

export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
    <Reveal>
      <h2 className="mb-10 text-3xl font-bold md:text-4xl">{title}</h2>
    </Reveal>
    {children}
  </section>
);

export const Ext = ({ href, label, children }) =>
  href ? (
    <a
      className="btn"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  ) : (
    <span
      className="btn cursor-not-allowed opacity-50"
      title={`${label}: link not added yet`}
      aria-label={`${label}, link not added yet`}
    >
      {children}
    </span>
  );

export const Socials = () => (
  <div className="flex gap-3">
    <Ext href={site.github} label="GitHub">
      <Github size={18} />
    </Ext>

    <Ext href={site.linkedin} label="LinkedIn">
      <Linkedin size={18} />
    </Ext>

    <Ext href={site.whatsapp} label="WhatsApp">
      <MessageCircle size={18} />
    </Ext>
  </div>
);
