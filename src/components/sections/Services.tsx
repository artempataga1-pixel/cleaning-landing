"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    icon: "🧹",
    title: "Поддерживающая уборка",
    description:
      "Регулярная уборка для поддержания порядка. Пылесос, мытьё полов, протирка поверхностей, санузлы.",
    price: "от 150 ₽/м²",
    accent: "#4A7C6F",
    bg: "from-[#4A7C6F]/8 to-[#4A7C6F]/3",
  },
  {
    icon: "✨",
    title: "Генеральная уборка",
    description:
      "Глубокая уборка всего помещения. Плинтусы, шкафы внутри, техника, окна, труднодоступные места.",
    price: "от 250 ₽/м²",
    accent: "#1E3A5F",
    bg: "from-[#1E3A5F]/8 to-[#1E3A5F]/3",
  },
  {
    icon: "🔨",
    title: "После ремонта",
    description:
      "Удаление строительной пыли, краски, шпаклёвки. Мытьё всех поверхностей, окон, сантехники.",
    price: "от 350 ₽/м²",
    accent: "#B45309",
    bg: "from-amber-50 to-orange-50",
  },
  {
    icon: "🪟",
    title: "Мойка окон",
    description:
      "Профессиональная мойка окон снаружи и внутри. Рамы, подоконники, стёкла без разводов.",
    price: "от 200 ₽/окно",
    accent: "#0369A1",
    bg: "from-sky-50 to-blue-50",
  },
  {
    icon: "🏢",
    title: "Уборка офисов",
    description:
      "Ежедневная или разовая уборка офисных помещений. Рабочие места, переговорные, кухня, санузлы.",
    price: "от 120 ₽/м²",
    accent: "#7C3AED",
    bg: "from-violet-50 to-purple-50",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToCalculator = () => {
    const el = document.getElementById("calculator");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-white py-14 lg:py-28" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A7C6F]/10 text-[#4A7C6F] text-sm font-medium mb-5">
            🧽 Наши услуги
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1E3A5F] mb-4">
            Уборка любой сложности
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto">
            От поддерживающей уборки до послеремонтной — выберите подходящий
            тип и рассчитайте стоимость онлайн
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.1 + i * 0.1,
                duration: 0.6,
                ease: "easeOut",
              }}
              className={`group relative bg-gradient-to-br ${service.bg} rounded-2xl p-5 sm:p-7 border border-[#E5E7EB] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden`}
              onClick={scrollToCalculator}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${service.accent}15 0%, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div className="text-3xl mb-3 sm:mb-5">{service.icon}</div>
                <h3 className="text-lg font-bold text-[#1E3A5F] mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed mb-5">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-base font-bold"
                    style={{ color: service.accent }}
                  >
                    {service.price}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7280] group-hover:text-[#1E3A5F] transition-colors">
                    Рассчитать
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center"
        >
          <button
            onClick={scrollToCalculator}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1E3A5F] text-white rounded-2xl font-semibold hover:bg-[#162d4a] transition-colors shadow-lg shadow-[#1E3A5F]/20"
          >
            Рассчитать стоимость онлайн
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
