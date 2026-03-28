"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, MessageCircle, Send, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [formState, setFormState] = useState({ name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; phone?: string } = {};
    if (!formState.name.trim() || formState.name.trim().length < 2) {
      newErrors.name = "Введите ваше имя";
    }
    if (!formState.phone.trim() || formState.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Введите корректный номер телефона";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="final-cta"
      className="relative bg-gradient-to-br from-[#1E3A5F] via-[#1a3355] to-[#162d4a] py-14 lg:py-28 overflow-hidden"
    >
      {/* Background decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/3 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#4A7C6F]/15 blur-3xl" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="cta-pattern"
              x="0"
              y="0"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-8 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
              🚀 Начните прямо сейчас
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Рассчитайте стоимость и{" "}
              <span className="text-[#6EC4B8]">забронируйте уборку</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-blue-200 max-w-2xl mx-auto">
              Оставьте заявку — менеджер перезвонит в течение 10 минут и ответит
              на все вопросы
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white/8 backdrop-blur-sm rounded-3xl p-5 sm:p-8 border border-white/15"
                >
                  <h3 className="text-white font-bold text-xl mb-6">
                    Получить расчёт
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-blue-200 text-sm font-medium mb-2">
                        Ваше имя
                      </label>
                      <input
                        type="text"
                        placeholder="Например, Анна"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, name: e.target.value }))
                        }
                        className={`w-full px-4 py-3.5 bg-white/10 border rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#4A7C6F] transition-all ${
                          errors.name
                            ? "border-red-400 focus:ring-red-400"
                            : "border-white/20 focus:border-[#4A7C6F]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-blue-200 text-sm font-medium mb-2">
                        Телефон
                      </label>
                      <input
                        type="tel"
                        placeholder="+7 (900) 123-45-67"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((p) => ({
                            ...p,
                            phone: e.target.value,
                          }))
                        }
                        className={`w-full px-4 py-3.5 bg-white/10 border rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#4A7C6F] transition-all ${
                          errors.phone
                            ? "border-red-400 focus:ring-red-400"
                            : "border-white/20 focus:border-[#4A7C6F]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1.5">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#4A7C6F] text-white rounded-xl font-bold text-base hover:bg-[#3d6b5f] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#4A7C6F]/30"
                  >
                    Получить расчёт
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <p className="text-center text-blue-300/50 text-xs mt-3">
                    Перезвоним в течение 10 минут · Без спама
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-white/8 backdrop-blur-sm rounded-3xl p-5 sm:p-8 border border-white/15 text-center"
                >
                  <div className="text-6xl mb-5">🎉</div>
                  <h3 className="text-white font-bold text-xl mb-3">
                    Заявка принята!
                  </h3>
                  <p className="text-blue-200 text-sm">
                    Менеджер перезвонит на номер{" "}
                    <strong className="text-white">{formState.phone}</strong> в
                    течение 10 минут
                  </p>
                </motion.div>
              )}
            </motion.div>

            {/* Contacts */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-white font-bold text-base sm:text-xl mb-4 sm:mb-5">
                  Или напишите нам напрямую
                </h3>
              </div>

              <a
                href="https://wa.me/79001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-[#25D366]/15 border border-[#25D366]/30 rounded-2xl hover:bg-[#25D366]/25 transition-all duration-200 group"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#25D366] flex items-center justify-center shadow-lg flex-shrink-0">
                  <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-base">WhatsApp</p>
                  <p className="text-green-300 text-sm">
                    +7 (900) 123-45-67
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-green-400 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://t.me/cleanpro_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-[#0088CC]/15 border border-[#0088CC]/30 rounded-2xl hover:bg-[#0088CC]/25 transition-all duration-200 group"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#0088CC] flex items-center justify-center shadow-lg flex-shrink-0">
                  <Send className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-base">Telegram</p>
                  <p className="text-sky-300 text-sm">@cleanpro_bot</p>
                </div>
                <ArrowRight className="w-5 h-5 text-sky-400 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="tel:+79001234567"
                className="flex items-center gap-3 p-4 bg-white/8 border border-white/15 rounded-2xl hover:bg-white/12 transition-all duration-200 group"
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#4A7C6F] flex items-center justify-center shadow-lg flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-base">Позвонить</p>
                  <p className="text-blue-200 text-sm">+7 (900) 123-45-67</p>
                </div>
                <ArrowRight className="w-5 h-5 text-blue-300 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Working hours */}
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-blue-300 text-sm font-medium mb-2">
                  🕐 Режим работы
                </p>
                <p className="text-white text-sm">
                  Пн – Вс: с 8:00 до 22:00
                </p>
                <p className="text-blue-200/60 text-xs mt-1">
                  Принимаем заявки круглосуточно
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
