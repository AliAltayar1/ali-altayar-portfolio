"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";
import HeroCanvas from "../ui/HeroCanvas";
import FloatingShapes from "../ui/FloatingShapes";
import GlowButton from "../ui/GlowButton";

export default function Hero() {
  const t = useTranslations("hero");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const handleScrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden mt-20"
    >
      {/* Animated Background */}
      <HeroCanvas />
      <FloatingShapes />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-primary z-[1]" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-5xl mx-auto mb-10"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-accent font-heading text-sm sm:text-base font-medium tracking-[0.3em] uppercase mb-6"
        >
          {t("greeting")}
          <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent mx-2">
            {t("name")}
          </span>
        </motion.p>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="font-heading font-bold leading-[1.05] tracking-tight mb-8"
        >
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[100px] text-text-primary">
            {t("title1")}
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[100px] text-text-primary">
            {t("title2")}
          </span>
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mt-2">
            <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
              {t("title3")}
            </span>
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-text-secondary text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {t("description")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton onClick={() => handleScrollTo("#projects")} size="md">
            {t("cta_projects")}
          </GlowButton>
          <motion.button
            onClick={() => handleScrollTo("#contact")}
            className="px-7 py-3 text-base font-heading font-medium text-text-primary
                       rounded-full border border-border-medium
                       hover:border-accent hover:text-accent
                       transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {t("cta_contact")}
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
