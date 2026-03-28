"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const reasons = [
  {
    icon: "⏰",
    title: "Приезжаем точно ко времени",
    description:
      "Мы ценим ваше время. SMS-напоминание за 30 минут до приезда.",
  },
  {
    icon: "💰",
    title: "Фиксированная стоимость",
    description:
      "Цена согласовывается заранее и не меняется. Никаких скрытых платежей.",
  },
  {
    icon: "👑",
    title: "Премиальный сервис",
    description:
      "Профессиональное оборудование, качественная химия и внимание к деталям.",
  },
  {
    icon: "🛡️",
    title: "Бережно к мебели и технике",
    description:
      "Работаем аккуратно. Страхование имущества включено в каждый заказ.",
  },
  {
    icon: "💳",
    title: "Оплата онлайн",
    description:
      "Удобная оплата картой, переводом или наличными. Чек и договор.",
  },
  {
    icon: "✅",
    title: "Гарантия качества",
    description:
      "Не понравился результат? Бесплатно переделаем или вернём деньги.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-[#F8F9FA] py-14 lg:py-28" id="why-us">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/8 text-[#1E3A5F] text-sm font-medium mb-5">
            💎 Наши преимущества
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1E3A5F] mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Мы не просто убираем — мы создаём атмосферу чистоты и комфорта в
            вашем доме
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.1 + i * 0.08,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="group bg-white rounded-2xl p-5 sm:p-7 border border-[#E5E7EB] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#1E3A5F]/8 to-[#4A7C6F]/8 flex items-center justify-center text-xl sm:text-2xl mb-4 sm:mb-5 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="text-base font-bold text-[#1E3A5F] mb-3">
                {reason.title}
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
