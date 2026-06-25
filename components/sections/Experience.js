'use client';

import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Briefcase, Code2 } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const jobs = [
  {
    id: 'job1',
    icon: Code2,
  },
  {
    id: 'job2',
    icon: Briefcase,
  },
];

function TimelineItem({ job, index }) {
  const t = useTranslations('experience');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const Icon = job.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex gap-6 md:gap-8 pb-16 last:pb-0"
    >
      {/* Timeline Line & Dot */}
      <div className="flex flex-col items-center">
        <div className="timeline-dot z-10 flex-shrink-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-accent" />
        </div>
        {index < jobs.length - 1 && (
          <motion.div
            className="timeline-line flex-1 mt-2"
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 -mt-1">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-accent" />
          </div>
          <div>
            <span className="text-xs font-medium text-accent tracking-wider uppercase">
              {t(`${job.id}.period`)}
            </span>
          </div>
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary mt-3">
          {t(`${job.id}.title`)}
        </h3>
        <p className="text-accent-secondary font-medium text-sm mt-1">
          {t(`${job.id}.company`)}
        </p>
        <p className="text-text-secondary leading-relaxed mt-3 text-sm sm:text-base max-w-lg">
          {t(`${job.id}.description`)}
        </p>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const t = useTranslations('experience');
  const sectionRef = useRef(null);

  return (
    <section id="experience" className="section-padding overflow-hidden" ref={sectionRef}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <AnimatedSection>
            <p className="text-accent font-heading text-sm font-medium tracking-[0.25em] uppercase mb-4">
              {t('title')}
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary">
              {t('subtitle')}
            </h2>
          </AnimatedSection>
        </div>

        {/* Timeline */}
        <div className="relative">
          {jobs.map((job, i) => (
            <TimelineItem key={job.id} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
