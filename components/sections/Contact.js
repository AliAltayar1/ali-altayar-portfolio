"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Mail,
  ArrowUpRight,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "../ui/AnimatedSection";
import GlowButton from "../ui/GlowButton";

const LinkedInIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GitHubIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const socialLinks = [
  {
    id: "email",
    icon: Mail,
    href: "mailto:ali.altayar.developer@gmail.com",
  },
  {
    id: "linkedin",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/ali-altayar1",
  },
  {
    id: "github",
    icon: GitHubIcon,
    href: "https://github.com/AliAltayar1",
  },
];

export default function Contact() {
  const t = useTranslations("contact");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          subject:
            formData.subject || `Portfolio Contact from ${formData.name}`,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const inputClasses = (field) => `
    w-full px-5 py-3.5 rounded-xl
    bg-bg-secondary/50 text-text-primary
    border transition-all duration-300 outline-none
    placeholder:text-text-muted font-body text-sm
    ${
      focused === field
        ? "border-accent/60 shadow-[0_0_20px_rgba(226,125,96,0.15)]"
        : "border-border-subtle hover:border-border-medium"
    }
  `;

  return (
    <section id="contact" className="section-padding overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <AnimatedSection>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary leading-tight">
              {t("title")}{" "}
              <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                {t("title_accent")}
              </span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-text-secondary text-base sm:text-lg mt-6 mb-14 max-w-lg mx-auto leading-relaxed">
              {t("subtitle")}
            </p>
          </AnimatedSection>
        </div>

        {/* Form + Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact Form */}
          <AnimatedSection delay={0.25} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-text-secondary mb-2 tracking-wide uppercase"
                  >
                    {t("form_name")}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    placeholder={t("form_name_placeholder")}
                    className={inputClasses("name")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-text-secondary mb-2 tracking-wide uppercase"
                  >
                    {t("form_email")}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    placeholder={t("form_email_placeholder")}
                    className={inputClasses("email")}
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-text-secondary mb-2 tracking-wide uppercase"
                >
                  {t("form_subject")}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused(null)}
                  placeholder={t("form_subject_placeholder")}
                  className={inputClasses("subject")}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-text-secondary mb-2 tracking-wide uppercase"
                >
                  {t("form_message")}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  placeholder={t("form_message_placeholder")}
                  className={`${inputClasses("message")} resize-none`}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <motion.button
                  type="submit"
                  disabled={status === "sending" || status === "success"}
                  className={`
                    relative inline-flex items-center justify-center gap-2.5
                    w-full sm:w-auto px-10 py-4 text-lg
                    font-heading font-semibold tracking-wide
                    text-white rounded-full
                    transition-all duration-300 cursor-pointer
                    disabled:opacity-60 disabled:cursor-not-allowed
                    ${
                      status === "success"
                        ? "bg-emerald-500"
                        : status === "error"
                          ? "bg-red-500/80"
                          : "bg-accent animate-pulse-glow hover:brightness-110"
                    }
                  `}
                  whileHover={status === "idle" ? { scale: 1.03 } : {}}
                  whileTap={status === "idle" ? { scale: 0.97 } : {}}
                >
                  <AnimatePresence mode="wait">
                    {status === "sending" && (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {t("form_sending")}
                      </motion.span>
                    )}
                    {status === "success" && (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="inline-flex items-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        {t("form_success")}
                      </motion.span>
                    )}
                    {status === "error" && (
                      <motion.span
                        key="error"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="inline-flex items-center gap-2"
                      >
                        <AlertCircle className="w-5 h-5" />
                        {t("form_error")}
                      </motion.span>
                    )}
                    {status === "idle" && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Send className="w-5 h-5" />
                        {t("form_submit")}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </form>
          </AnimatedSection>

          {/* Right Side — Info Card */}
          <AnimatedSection
            delay={0.4}
            direction="left"
            className="lg:col-span-2"
          >
            <div className="glass rounded-2xl p-8 h-full flex flex-col justify-between gap-8">
              {/* Direct CTA */}
              <div>
                <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">
                  {t("info_title")}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {t("info_description")}
                </p>
              </div>

              {/* Quick Email Link */}
              <div>
                <GlowButton
                  href="mailto:ali.altayar.developer@gmail.com"
                  size="md"
                  className="w-full"
                >
                  {t("cta")}
                  <ArrowUpRight className="w-5 h-5 ml-2" />
                </GlowButton>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <p className="text-xs font-medium text-text-muted uppercase tracking-widest">
                  {t("social_title")}
                </p>
                <div className="flex flex-col gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-text-muted hover:text-accent
                                 transition-colors duration-300"
                        aria-label={t(link.id)}
                      >
                        <span
                          className="w-9 h-9 rounded-full border border-border-subtle
                                       flex items-center justify-center
                                       group-hover:border-accent/40 group-hover:bg-accent/5
                                       transition-all duration-300"
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-medium">
                          {t(link.id)}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
