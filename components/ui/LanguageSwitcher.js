'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en';
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <motion.button
      onClick={switchLocale}
      className="flex items-center gap-1.5 px-3 py-2 rounded-full
                 border border-border-subtle hover:border-accent/40
                 bg-bg-secondary/50 hover:bg-bg-secondary
                 text-sm font-medium text-text-secondary hover:text-text-primary
                 transition-colors duration-300 cursor-pointer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${locale === 'en' ? 'Arabic' : 'English'}`}
    >
      <Globe className="w-4 h-4" />
      <span>{locale === 'en' ? 'عربي' : 'EN'}</span>
    </motion.button>
  );
}
