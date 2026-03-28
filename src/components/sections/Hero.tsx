'use client';

import ScrollExpandMedia from '@/components/blocks/scroll-expansion-hero';
import { Calculator, Phone, ChevronRight, Star, Shield, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const CLEANING_IMAGES = [
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1280&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=1280&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563453392212-326f5e854473?q=80&w=1280&auto=format&fit=crop',
];

const BG_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop';

const trust = [
  { icon: Shield, label: 'Гарантия результата' },
  { icon: Clock,  label: 'Выезд за 2 часа'     },
  { icon: Star,   label: 'Фиксированная цена'   },
];

const HeroContent = () => {
  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className='max-w-3xl mx-auto text-center px-4'>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className='inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1E3A5F]/7 border border-[#1E3A5F]/12 text-[#1E3A5F] text-sm font-medium mb-8'
      >
        <Star className='w-3.5 h-3.5 fill-[#4A7C6F] text-[#4A7C6F]' />
        <span className='tracking-wide'>Рейтинг 4.9 · 500+ довольных клиентов</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className='text-base sm:text-xl text-[#6B7280] leading-relaxed mb-8 max-w-xl mx-auto'
      >
        Чистота, которую видно с первого взгляда.{' '}
        <strong className='text-[#1E3A5F]'>Рассчитайте стоимость за 30 секунд</strong>{' '}
        и забронируйте удобное время.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className='flex flex-col sm:flex-row gap-4 justify-center mb-12'
      >
        <button
          onClick={scrollToCalculator}
          className='group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#1E3A5F] text-white rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#162d4a] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-[#1E3A5F]/20'
        >
          <Calculator className='w-5 h-5' />
          Рассчитать стоимость
          <ChevronRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
        </button>
        <a
          href='tel:+79001234567'
          className='inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white/80 backdrop-blur-sm text-[#1E3A5F] rounded-2xl font-semibold text-sm sm:text-base border border-[#E5E7EB] hover:border-[#1E3A5F]/30 hover:shadow-md active:scale-[0.98] transition-all duration-200'
        >
          <Phone className='w-5 h-5 text-[#4A7C6F]' />
          Позвонить
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-[#6B7280]'
      >
        {trust.map(({ icon: Icon, label }) => (
          <div key={label} className='flex items-center gap-2'>
            <Icon className='w-4 h-4 text-[#4A7C6F]' />
            <span>{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function Hero() {
  return (
    <ScrollExpandMedia
      mediaSrcs={CLEANING_IMAGES}
      bgImageSrc={BG_IMAGE}
      title='Премиальный Клининг'
      subtitle='Чисто. Быстро. Надёжно.'
      scrollToExpand='прокрутите, чтобы узнать больше ↓'
    >
      <HeroContent />
    </ScrollExpandMedia>
  );
}
