"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Сколько длится уборка?",
    answer:
      "Время зависит от площади и типа уборки. Поддерживающая уборка квартиры 50 м² занимает около 2–3 часов, генеральная — 3–5 часов, после ремонта — от 5 часов. Точное время вы увидите в нашем калькуляторе при расчёте стоимости.",
  },
  {
    question: "Что входит в стоимость?",
    answer:
      "Стоимость включает работу специалистов, все профессиональные чистящие средства, расходные материалы (тряпки, губки, пакеты для мусора) и использование профессионального оборудования. Никаких скрытых доплат — вы платите ровно столько, сколько согласовали.",
  },
  {
    question: "Можно ли заказать уборку в день обращения?",
    answer:
      "Да, мы работаем со срочными заявками. При заказе уборки «Сегодня» применяется надбавка 20%. Позвоните нам или оставьте заявку онлайн — менеджер подберёт ближайшее свободное время, обычно в течение 2–4 часов.",
  },
  {
    question: "Вы используете свои моющие средства?",
    answer:
      "Да, наши специалисты всегда приезжают со своими профессиональными экологически чистыми средствами. Они гипоаллергенны, безопасны для детей и животных. Если у вас особые предпочтения по средствам — просто сообщите нам при заказе.",
  },
  {
    question: "Кто приезжает на уборку?",
    answer:
      "Только проверенные специалисты. Каждый сотрудник проходит личное собеседование, проверку документов и обучение. Мы заключаем официальный договор, специалисты застрахованы. Вы всегда знаете, кто придёт — мы присылаем имя и фото мастера заранее.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8F9FA] py-14 lg:py-28" id="faq">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A5F]/8 text-[#1E3A5F] text-sm font-medium mb-5">
            ❓ Частые вопросы
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1E3A5F] mb-4">
            Отвечаем на вопросы
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Не нашли ответ? Позвоните нам — ответим на любой вопрос
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
              className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left group"
              >
                <span
                  className={`text-base font-semibold transition-colors ${
                    openIndex === i ? "text-[#4A7C6F]" : "text-[#1E3A5F]"
                  }`}
                >
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`ml-4 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    openIndex === i
                      ? "bg-[#4A7C6F] text-white"
                      : "bg-[#F8F9FA] text-[#6B7280] group-hover:bg-[#1E3A5F]/10"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                      <div className="h-px bg-[#E5E7EB] mb-5" />
                      <p className="text-[#6B7280] text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
