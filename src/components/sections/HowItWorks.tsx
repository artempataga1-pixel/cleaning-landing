"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    icon: "📝",
    title: "Оставляете заявку",
    description:
      "Заполните форму или позвоните нам. Это займёт не больше 2 минут.",
    color: "#1E3A5F",
  },
  {
    num: "02",
    icon: "📞",
    title: "Подтверждаем детали",
    description:
      "Менеджер перезвонит, уточнит объём работ и согласует удобное время.",
    color: "#4A7C6F",
  },
  {
    num: "03",
    icon: "🚗",
    title: "Приезжает команда",
    description:
      "В назначенное время прибывает специалист со всем необходимым оборудованием.",
    color: "#1E3A5F",
  },
  {
    num: "04",
    icon: "🌟",
    title: "Принимаете результат",
    description:
      "Проверяете качество уборки и подписываете акт приёмки. Оплата после работы.",
    color: "#4A7C6F",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-white py-14 lg:py-28" id="how-it-works">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/8 text-[#1E3A5F] text-sm font-medium mb-5">
            🗺️ Как мы работаем
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1E3A5F] mb-4">
            4 простых шага
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            От заявки до кристальной чистоты — всё просто и прозрачно
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-[60px] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#1E3A5F] via-[#4A7C6F] to-[#1E3A5F]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              className="h-full bg-gradient-to-r from-[#1E3A5F] via-[#4A7C6F] to-[#1E3A5F] origin-left"
            />
          </div>

          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Circle */}
                <div
                  className="relative z-10 w-[120px] h-[120px] rounded-full flex flex-col items-center justify-center shadow-xl mb-8"
                  style={{ backgroundColor: step.color }}
                >
                  <span className="text-3xl mb-1">{step.icon}</span>
                  <span className="text-white text-xs font-bold opacity-70">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1E3A5F] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1E3A5F] to-[#4A7C6F]" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
                className="relative pl-18"
              >
                {/* Circle */}
                <div
                  className="absolute left-0 w-14 h-14 rounded-full flex flex-col items-center justify-center shadow-lg"
                  style={{ backgroundColor: step.color }}
                >
                  <span className="text-2xl">{step.icon}</span>
                </div>

                <div className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E5E7EB]">
                  <span
                    className="text-xs font-bold uppercase tracking-wider mb-1 block"
                    style={{ color: step.color }}
                  >
                    Шаг {step.num}
                  </span>
                  <h3 className="text-base font-bold text-[#1E3A5F] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
