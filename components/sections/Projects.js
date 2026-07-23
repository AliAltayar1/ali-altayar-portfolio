"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import ImageSlider from "../ui/ImageSlider";

const projects = [
  {
    id: 19,
    titleEn: "SaaS Menu — Multi-Tenant QR Ordering Platform",
    titleAr: "منصة المنيو — نظام مطاعم متعدد المستأجرين وباركود QR",
    descEn:
      "A comprehensive multi-tenant B2B SaaS platform for restaurants and cafes built with Next.js 16 and React 19. Enables business owners to digitize their menus with dynamic custom branding, custom primary color themes, logo uploads, and automated table-specific QR code generation. Features a mobile-optimized customer ordering experience supporting item variants, required option groups, dietary badges, calorie indicators, and one-click WhatsApp order dispatching. Built RTL-first with full Arabic and English bilingual support (i18next). Includes a powerful Admin Dashboard with real-time kitchen order management, live status updates (Received, Preparing, Ready, Completed), and interactive sales analytics visualizers powered by Recharts.",
    descAr:
      "منصة ساس (SaaS) متكاملة ومتعددة المستأجرين للمطاعم والمقاهي مبنية بـ Next.js 16 وReact 19. تمكّن أصحاب الأعمال من رقمنة قوائم الطعام بهوية بصرية مخصصة، وشعار، وألوان عامة مخصصة لكل مطعم، مع توليد آلي لرموز QR الخاصة بالطاولات. توفر تجربة طلب سلسة عبر الجوال تدعم خيارات الأطباق وتنوع الإضافات والشارات الغذائية وتتبع السعرات الحرارية، مع إمكانية إرسال الطلبات مباشرة عبر الواتساب. مبنية بدعم RTL عربي كامل ولغتين (i18next). تضم المنصة لوحة تحكم إدارية متقدمة لإدارة طلبات المطبخ فورياً (تم الاستلام، قيد التحضير، جاهز، مكتمل) وتصورات بيانية تفاعلية للمبيعات مدعومة بـ Recharts.",
    tagEn: "Full-Stack • Multi-Tenant SaaS",
    tagAr: "تطبيق متكامل • ساس متعدد المستأجرين",
    subtitleEn: "Full-Stack Next.js 16 Application",
    subtitleAr: "تطبيق متكامل بـ Next.js 16",
    category: "fullstack",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "Supabase",
      "i18next",
      "Recharts",
      "Shadcn UI",
    ],
    images: ["/menusaas2.png", "/menusaas.png"],
    liveUrl: "https://menuora.me/",
    color: "#F97316",
    type: "web",
  },

  {
    id: 8,
    titleEn: "Khair Jalees — Library Management System",
    titleAr: "خير جليس — نظام إدارة المكتبة",
    descEn:
      "A comprehensive full-stack Library Management System built with Next.js 15 and React 19. Covers the complete book borrowing lifecycle — browsing, borrowing, favoriting, reservations and waitlists for unavailable titles, return requests, and a 5-star rating system. Features a personalized recommendation engine that suggests books based on each user's reading history, and an AI-powered literary chatbot (Gemini 2.5 Flash) that fetches the live library catalog on every request and recommends only books actually in stock. The platform includes a dedicated Admin Dashboard with 9 management modules spanning books, users, borrows, reservations, categories, authors, activity logs, and data export. Built RTL-first with full Arabic support, Framer Motion animations, and Recharts data visualizations.",
    descAr:
      "نظام متكامل لإدارة المكتبات مبني بـ Next.js 15 وReact 19، يغطي دورة حياة استعارة الكتب بالكامل — من التصفح والاستعارة والتفضيل، إلى قوائم الانتظار والحجز للكتب غير المتاحة، وطلبات الإرجاع، ونظام التقييم بخمس نجوم. يتضمن محرك توصيات مخصص يقترح الكتب بناءً على سجل القراءة لكل مستخدم، وروبوت دردشة أدبي مدعوم بالذكاء الاصطناعي (Gemini 2.5 Flash) يجلب فهرس المكتبة الحي مع كل طلب ويوصي فقط بالكتب المتوفرة فعليًا. تضم المنصة لوحة إدارة متخصصة تحتوي على 9 وحدات لإدارة الكتب والمستخدمين والاستعارات والحجوزات والتصنيفات والمؤلفين وسجلات النشاط وتصدير البيانات. مبني بدعم RTL عربي كامل مع رسوم Framer Motion وتصورات Recharts البيانية.",
    tagEn: "Full-Stack • AI-Powered",
    tagAr: "تطبيق متكامل • ذكاء اصطناعي",
    subtitleEn: "Full-Stack Next.js 15 Application",
    subtitleAr: "تطبيق متكامل بـ Next.js 15",
    category: "fullstack",
    stack: [
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Python",
      "Django",
      "Framer Motion",
      "Recharts",
      "Gemini AI",
    ],
    images: ["/lib.png", "/lib2.png"],
    liveUrl: null,
    color: "#F59E0B",
    type: "web",
  },
  {
    id: 3,
    titleEn: "Arabic Accounting & Inventory System",
    titleAr: "نظام المحاسبة وإدارة المخزون",
    descEn:
      "A streamlined accounting and inventory management system purpose-built for small to medium businesses. Handles sales, purchases, stock tracking, and core financial management through a clean Arabic-first interface designed for non-technical users — reducing the learning curve and boosting operational efficiency.",
    descAr:
      "نظام محاسبة وإدارة مخزون مبسّط مصمم خصيصًا للشركات الصغيرة إلى المتوسطة. يتولى إدارة المبيعات والمشتريات وتتبع المخزون والعمليات المالية الأساسية من خلال واجهة عربية أولى سهلة الاستخدام للمستخدمين غير التقنيين — مما يقلل منحنى التعلم ويرفع الكفاءة التشغيلية.",
    tagEn: "Dashboard • Accounting",
    tagAr: "لوحة تحكم • محاسبة",
    subtitleEn: "Business Management Dashboard",
    subtitleAr: "لوحة إدارة الأعمال",
    category: "dashboard",
    stack: ["Next.js", "Tailwind CSS", "Radix UI", "Supabase"],
    images: ["/accounting.png", "/accounting2.png"],
    liveUrl: "https://arabic-accounting-system.vercel.app/",
    color: "#00F5FF",
    type: "web",
  },
  {
    id: 2,
    titleEn: "The Hook — Restaurant Menu",
    titleAr: "ذا هوك — قائمة المطعم",
    descEn:
      "A full-featured Arabic-first restaurant menu web application built with Next.js. Supports a shopping cart system, dual-currency pricing (new & old Syrian Pound), live order bill summary, immersive image carousels, pinch-to-zoom dish photography, size variants, customer item notes, and smart category-based filtering — delivering a seamless digital dining experience.",
    descAr:
      "تطبيق ويب متكامل لقائمة مطعم باللغة العربية أولًا، مبني بـ Next.js. يدعم سلة التسوق، والتسعير بعملتين (الليرة السورية الجديدة والقديمة)، وملخص الفاتورة الفوري، وعرض الصور بشكل تفاعلي مع إمكانية التكبير، وخيارات الأحجام، وملاحظات العملاء، والتصفية الذكية حسب الفئات — لتجربة طعام رقمية سلسة.",
    tagEn: "Web App • Restaurant",
    tagAr: "تطبيق ويب • مطعم",
    subtitleEn: "Arabic-First Digital Menu",
    subtitleAr: "قائمة رقمية بالعربية أولاً",
    category: "web",
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "react-zoom-pan-pinch"],
    images: ["/menu.png", "/menu2.png"],
    liveUrl: "https://thehook-menu-five.vercel.app/",
    color: "#FF6B35",
    type: "web",
  },
  {
    id: 5,
    titleEn: "Elite Auto Garage",
    titleAr: "مرآب السيارات الاحترافي",
    descEn:
      "A polished portfolio website for a professional car garage, showcasing the full range of automotive services, transparent pricing packages, and an elegant visual identity. Built to attract and convert customers through a modern, high-performance web presence.",
    descAr:
      "موقع ويب احترافي لمرآب سيارات، يعرض الخدمات الشاملة وباقات الأسعار الشفافة والهوية البصرية المميزة. مصمم لاستقطاب العملاء وتحويلهم من خلال حضور رقمي عصري وعالي الأداء.",
    tagEn: "Portfolio • Business",
    tagAr: "بورتفوليو • أعمال",
    subtitleEn: "Professional Portfolio Website",
    subtitleAr: "موقع بورتفوليو احترافي",
    category: "web",
    stack: ["Next.js", "Tailwind CSS"],
    images: ["/carage.png", "/carage2.png"],
    liveUrl: null,
    color: "#FF4ECD",
    type: "web",
  },
  {
    id: 6,
    titleEn: "Brew & Bean Coffee Shop",
    titleAr: "مقهى برو آند بين",
    descEn:
      "A visually rich portfolio website for a specialty coffee shop, featuring the brand story, signature menu highlights, ambiance showcase, and contact details — all within a warm, inviting design that reflects the café's unique character and draws in coffee enthusiasts.",
    descAr:
      "موقع ويب بصري غني لمقهى متخصص، يتضمن قصة العلامة التجارية وأبرز عروض القائمة وعرض الأجواء ومعلومات التواصل — كل ذلك في تصميم دافئ وجذاب يعكس طابع المقهى الفريد ويستقطب عشاق القهوة.",
    tagEn: "Portfolio • Branding",
    tagAr: "بورتفوليو • علامة تجارية",
    subtitleEn: "Specialty Coffee Portfolio",
    subtitleAr: "بورتفوليو مقهى متخصص",
    category: "web",
    stack: ["Next.js", "Tailwind CSS"],
    images: ["/coffeshop.png"],
    liveUrl: "https://coffee-shop-portfolio-nine.vercel.app/",
    color: "#C8843E",
    type: "web",
  },
  {
    id: 7,
    titleEn: "VocabTracker",
    titleAr: "متتبع المفردات",
    descEn:
      "A focused English vocabulary learning and tracking web application. Users can add, categorize, and review vocabulary entries with built-in spaced repetition and quick-recap sessions — making it effortless to expand and retain an ever-growing English lexicon.",
    descAr:
      "تطبيق ويب متخصص لتعلم وتتبع المفردات الإنجليزية. يتيح للمستخدمين إضافة المفردات وتصنيفها ومراجعتها عبر جلسات المراجعة السريعة والتكرار المتباعد — مما يجعل توسيع الرصيد اللغوي والاحتفاظ به أمرًا سهلًا وفعالًا.",
    tagEn: "Web App • Education",
    tagAr: "تطبيق ويب • تعليم",
    subtitleEn: "English Vocabulary Learning App",
    subtitleAr: "تطبيق تعلم المفردات الإنجليزية",
    category: "web",
    stack: ["Next.js", "Tailwind CSS"],
    images: ["/vocab-tracker (1).png", "/vocab-tracker (2).png"],
    liveUrl: "https://vocabulary-tracker-taupe.vercel.app/",
    color: "#34D399",
    type: "web",
  },
  {
    id: 9,
    titleEn: "Online Plant Shop",
    titleAr: "متجر النباتات الإلكتروني",
    descEn:
      "An interactive e-commerce plant shop built with React, featuring a secure authentication system, dark/light mode toggle, and multilingual support (Arabic & English). The application delivers a seamless shopping experience with product browsing, cart management, and a polished UI — combining modern front-end practices with an accessible, user-friendly design.",
    descAr:
      "متجر نباتات إلكتروني تفاعلي مبني بـ React، يتميز بنظام مصادقة آمن وتبديل بين الوضع الداكن والفاتح ودعم متعدد اللغات (العربية والإنجليزية). يقدم التطبيق تجربة تسوق سلسة مع تصفح المنتجات وإدارة سلة الشراء وواجهة مستخدم أنيقة — يجمع بين أفضل ممارسات تطوير الواجهات الأمامية وتصميم سهل الوصول ومريح.",
    tagEn: "E-Commerce • React",
    tagAr: "تجارة إلكترونية • React",
    subtitleEn: "Interactive E-Commerce Experience",
    subtitleAr: "تجربة تجارة إلكترونية تفاعلية",
    category: "web",
    stack: ["React", "CSS"],
    images: ["/p1.png"],
    liveUrl: "https://alialtayar1.github.io/task-three/",
    color: "#22C55E",
    type: "web",
  },
  {
    id: 10,
    titleEn: "Dashboard Template",
    titleAr: "قالب لوحة التحكم",
    descEn:
      "A comprehensive multi-page dashboard template crafted with HTML, pure CSS, and Bootstrap 5. Features a clean, professional layout with responsive data tables, sidebar navigation, analytics cards, and chart-ready sections — designed to serve as a production-ready starting point for admin panels and data management interfaces.",
    descAr:
      "قالب لوحة تحكم متعدد الصفحات مصمم بـ HTML وCSS خالص وBootstrap 5. يتميز بتخطيط نظيف واحترافي مع جداول بيانات متجاوبة وقائمة تنقل جانبية وبطاقات تحليلية وأقسام جاهزة للرسوم البيانية — مصمم ليكون نقطة انطلاق جاهزة للإنتاج للوحات الإدارة وواجهات إدارة البيانات.",
    tagEn: "Template • Dashboard",
    tagAr: "قالب • لوحة تحكم",
    subtitleEn: "Multi-Page Admin Panel",
    subtitleAr: "لوحة إدارة متعددة الصفحات",
    category: "template",
    stack: ["HTML", "CSS", "Bootstrap 5"],
    images: ["/p4.png"],
    liveUrl: "https://alialtayar1.github.io/Template-Four/",
    color: "#7C3AED",
    type: "web",
  },
  {
    id: 11,
    titleEn: "Prayers Time",
    titleAr: "مواقيت الصلاة",
    descEn:
      "A real-time Islamic prayer times web application built with React and pure CSS. Features intelligent location-based filtering by country and city, live display of the current and next prayer, and a dynamic countdown timer showing the remaining time until the next prayer — providing an accurate, always-up-to-date spiritual companion.",
    descAr:
      "تطبيق ويب لمواقيت الصلاة الإسلامية يعمل بالوقت الفعلي، مبني بـ React وCSS خالص. يتميز بتصفية ذكية حسب الموقع بالدولة والمدينة، وعرض مباشر للصلاة الحالية والتالية، ومؤقت عد تنازلي ديناميكي يوضح الوقت المتبقي للصلاة القادمة — يوفر رفيقًا روحيًا دقيقًا ومحدّثًا دائمًا.",
    tagEn: "Web App • Utility",
    tagAr: "تطبيق ويب • أدوات",
    subtitleEn: "Real-Time Prayer Companion",
    subtitleAr: "رفيق مواقيت الصلاة الفوري",
    category: "web",
    stack: ["React", "CSS"],
    images: ["/p2.png"],
    liveUrl: "https://alialtayar1.github.io/Prayers-Time/",
    color: "#0EA5E9",
    type: "web",
  },
  {
    id: 12,
    titleEn: "Animated Portfolio Template",
    titleAr: "قالب بورتفوليو متحرك",
    descEn:
      "A meticulously crafted HTML and CSS template showcasing beautiful, fluid animations and smooth transitions throughout. Features a clean, minimal layout with responsive design, attention-grabbing hover effects, and scroll-triggered animations — demonstrating strong command of core web technologies and advanced CSS animation techniques.",
    descAr:
      "قالب HTML وCSS مصمم بعناية فائقة يعرض رسومًا متحركة سلسة وانتقالات ناعمة في جميع أنحاء الصفحة. يتميز بتخطيط نظيف وبسيط مع تصميم متجاوب وتأثيرات تمرير جذابة ورسوم متحركة مع التمرير — يعكس إتقانًا قويًا لتقنيات الويب الأساسية وتقنيات CSS المتقدمة.",
    tagEn: "Template • Animation",
    tagAr: "قالب • رسوم متحركة",
    subtitleEn: "Pure CSS Showcase",
    subtitleAr: "عرض CSS خالص",
    category: "template",
    stack: ["HTML", "CSS"],
    images: ["/p3.png"],
    liveUrl: "https://alialtayar1.github.io/Template-Three/",
    color: "#F43F5E",
    type: "web",
  },
];

function ProjectCard({ project, index }) {
  const t = useTranslations("projects");
  const locale = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isAr = locale === "ar";
  const title = isAr ? project.titleAr : project.titleEn;
  const subtitle = isAr ? project.subtitleAr : project.subtitleEn;
  const description = isAr ? project.descAr : project.descEn;
  const tag = isAr ? project.tagAr : project.tagEn;
  const direction = index % 2 === 0 ? "left" : "right";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: direction === "left" ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="relative group"
    >
      <div
        className="glow-card rounded-2xl bg-bg-card/80 backdrop-blur-sm border border-border-subtle
                      overflow-hidden transition-all duration-500
                      hover:shadow-2xl hover:shadow-accent/10
                      hover:border-accent/30 hover:-translate-y-2"
      >
        {/* Accent color bar */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, ${project.color}, transparent)`,
          }}
        />

        {/* Image */}
        <div className="p-3 pb-0">
          <ImageSlider images={project.images} alt={title} />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Tag */}
          <span
            className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase
                         text-accent bg-accent/10 rounded-full mb-4"
          >
            {tag}
          </span>

          {/* Title */}
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mb-1">
            {title}
          </h3>
          <p className="text-accent-secondary font-medium text-sm mb-4">
            {subtitle}
          </p>

          {/* Description */}
          <p className="text-text-secondary leading-relaxed mb-6 text-sm sm:text-base">
            {description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs rounded-lg border border-border-subtle
                         text-text-muted bg-bg-secondary/50"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium
                          text-white bg-accent rounded-full hover:brightness-110
                          transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <ExternalLink className="w-4 h-4" />
                {t("view_live")}
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <AnimatedSection>
            <p className="text-accent font-heading text-sm font-medium tracking-[0.25em] uppercase mb-4">
              {t("title")}
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary max-w-xl">
              {t("subtitle")}
            </h2>
          </AnimatedSection>
        </div>

        {/* Asymmetric Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
