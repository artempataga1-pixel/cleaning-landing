"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const metrics = [
  {
    icon: "⭐",
    value: "4.9",
    label: "Средний рейтинг",
    sub: "по отзывам клиентов",
  },
  {
    icon: "🏠",
    value: "500+",
    label: "Уборок выполнено",
    sub: "за последний год",
  },
  {
    icon: "👤",
    value: "100%",
    label: "Проверенные специалисты",
    sub: "паспорт и договор",
  },
  {
    icon: "🌿",
    value: "Эко",
    label: "Безопасные средства",
    sub: "гипоаллергенные",
  },
];

export default function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="bg-[#F8F9FA] py-10 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group bg-white rounded-2xl p-4 sm:p-6 text-center shadow-sm border border-[#E5E7EB] hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{metric.icon}</div>
              <div className="text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-1">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#1E3A5F] mb-1">
                {metric.label}
              </div>
              <div className="text-xs text-[#6B7280] hidden sm:block">{metric.sub}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
