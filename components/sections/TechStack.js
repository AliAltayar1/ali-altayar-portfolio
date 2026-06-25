'use client';

import { useTranslations } from 'next-intl';
import AnimatedSection from '../ui/AnimatedSection';
import Marquee from '../ui/Marquee';

const techCategories = [
  {
    id: 'frontend',
    direction: 'left',
    speed: 35,
    items: [
      'React.js', 'Next.js', 'TypeScript', 'JavaScript',
      'Tailwind CSS', 'Redux', 'HTML5', 'CSS3',
      'Bootstrap', 'Framer Motion', 'Responsive Design',
      'UI/UX Design', 'Web Performance',
    ],
  },
  {
    id: 'backend',
    direction: 'right',
    speed: 40,
    items: [
      'Node.js', 'REST APIs', 'Supabase', 'MongoDB',
      'OOP', 'Full-Stack Development', 'Authentication',
      'Database Design', 'Server-Side Rendering',
    ],
  },
  {
    id: 'cloud',
    direction: 'left',
    speed: 38,
    items: [
      'AWS EC2', 'AWS Auto Scaling', 'AWS Load Balancing',
      'Amazon S3', 'VPS Hosting', 'Vercel', 'PM2',
      'Cloud Infrastructure', 'Cloud Computing', 'Linux', 'Pop!_OS',
    ],
  },
  {
    id: 'tools',
    direction: 'right',
    speed: 42,
    items: [
      'Git', 'GitHub', 'Jest', 'Vercel v0',
      'Agentic AI', 'AI Agents', 'RAG', 'Prompt Engineering',
      'OpenAI Ecosystem', 'Anthropic Claude', 'Google Gemini',
      'Microsoft Copilot',
    ],
  },
];

function TechBadge({ name }) {
  return (
    <div
      className="flex-shrink-0 px-5 py-2.5 rounded-full
                 border border-border-subtle
                 bg-bg-card/50 backdrop-blur-sm
                 text-sm font-medium text-text-secondary
                 hover:border-accent/40 hover:text-accent
                 hover:shadow-[0_0_20px_var(--accent-glow)]
                 transition-all duration-300 cursor-default
                 whitespace-nowrap select-none"
    >
      {name}
    </div>
  );
}

export default function TechStack() {
  const t = useTranslations('stack');

  return (
    <section id="stack" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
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

      <div className="flex flex-col gap-8">
        {techCategories.map((cat, index) => (
          <AnimatedSection key={cat.id} delay={(index + 1) * 0.15}>
            <div className="flex flex-col gap-3">
              {/* Category Label */}
              <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                <span className="inline-flex items-center gap-2 text-xs font-heading font-semibold tracking-[0.2em] uppercase text-text-muted">
                  <span className="w-5 h-px bg-accent/50" />
                  {t(`cat_${cat.id}`)}
                </span>
              </div>

              {/* Marquee Row */}
              <Marquee direction={cat.direction} speed={cat.speed}>
                {cat.items.map((item) => (
                  <TechBadge key={item} name={item} />
                ))}
              </Marquee>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
