"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Check, Clock, Zap, ChevronDown } from "lucide-react";

// ──────────────── types ────────────────
type ObjectType = "apartment" | "house" | "office";
type CleanType = "support" | "general" | "repair";

interface Extra {
  id: string;
  label: string;
  price: number;
  icon: string;
}

// ──────────────── constants ────────────────
const objectTypes: { id: ObjectType; label: string; icon: string }[] = [
  { id: "apartment", label: "Квартира", icon: "🏠" },
  { id: "house", label: "Дом", icon: "🏡" },
  { id: "office", label: "Офис", icon: "🏢" },
];

const cleanTypes: { id: CleanType; label: string; icon: string; desc: string }[] = [
  {
    id: "support",
    label: "Поддерживающая",
    icon: "🧹",
    desc: "Регулярная уборка",
  },
  {
    id: "general",
    label: "Генеральная",
    icon: "✨",
    desc: "Глубокая чистка",
  },
  {
    id: "repair",
    label: "После ремонта",
    icon: "🔨",
    desc: "Строительная пыль",
  },
];

const extras: Extra[] = [
  { id: "windows",   label: "Мытьё окон (2-створч.)",  price: 600,  icon: "🪟" },
  { id: "ironing",   label: "Глажка",                   price: 500,  icon: "👔" },
  { id: "fridge",    label: "Чистка холодильника",      price: 500,  icon: "🧊" },
  { id: "oven",      label: "Чистка духовки",           price: 500,  icon: "🍳" },
  { id: "furniture", label: "Химчистка мебели",         price: 2000, icon: "🛋️" },
];

// Реальные тарифы Екатеринбурга: руб./м² + минимальная стоимость
const rates: Record<ObjectType, Record<CleanType, { perSqm: number; min: number }>> = {
  apartment: {
    support: { perSqm: 70,  min: 2100 },
    general: { perSqm: 90,  min: 4100 },
    repair:  { perSqm: 120, min: 4900 },
  },
  house: {
    support: { perSqm: 95,  min: 5500 },
    general: { perSqm: 115, min: 7500 },
    repair:  { perSqm: 140, min: 8500 },
  },
  office: {
    support: { perSqm: 75,  min: 2350 },
    general: { perSqm: 95,  min: 5500 },
    repair:  { perSqm: 115, min: 7000 },
  },
};

const timeRanges = (area: number): string => {
  if (area <= 40) return "1,5–2 ч";
  if (area <= 70) return "2–3 ч";
  if (area <= 100) return "3–4 ч";
  if (area <= 150) return "4–5 ч";
  return "5–7 ч";
};

const timeMultiplier: Record<CleanType, number> = {
  support: 1,
  general: 1.5,
  repair: 2,
};

// ──────────────── included items ────────────────
const includedItems: Record<CleanType, string[]> = {
  support: [
    "Пылесос всех комнат",
    "Мытьё полов",
    "Протирка поверхностей",
    "Уборка санузлов",
    "Вынос мусора",
  ],
  general: [
    "Всё из поддерживающей",
    "Плинтусы и карнизы",
    "Внутри шкафов",
    "Бытовая техника снаружи",
    "Окна внутри",
    "Труднодоступные места",
  ],
  repair: [
    "Удаление строительной пыли",
    "Очистка краски и шпаклёвки",
    "Мытьё всех поверхностей",
    "Полная очистка сантехники",
    "Окна и рамы",
    "Финальная полировка",
  ],
};

// ──────────────── component ────────────────
export default function Calculator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [objectType, setObjectType] = useState<ObjectType>("apartment");
  const [area, setArea] = useState(60);
  const [areaInput, setAreaInput] = useState("60");
  const [cleanType, setCleanType] = useState<CleanType>("support");
  const [selectedExtras, setSelectedExtras] = useState<Set<string>>(new Set());
  const [urgent, setUrgent] = useState(false);

  // Производные значения — вычисляются при каждом рендере, не нужен useEffect
  const { perSqm, min } = rates[objectType][cleanType];
  const base = Math.max(min, perSqm * area);
  const extrasTotal = extras
    .filter((e) => selectedExtras.has(e.id))
    .reduce((sum, e) => sum + e.price, 0);
  const price = Math.round(urgent ? (base + extrasTotal) * 1.2 : base + extrasTotal);

  const baseTime = timeRanges(area);
  const mult = timeMultiplier[cleanType];
  const timeEstimate = (() => {
    if (mult === 1) return baseTime;
    const rangeMap: Record<string, [number, number]> = {
      "1,5–2 ч": [1.5, 2],
      "2–3 ч":   [2, 3],
      "3–4 ч":   [3, 4],
      "4–5 ч":   [4, 5],
      "5–7 ч":   [5, 7],
    };
    const range = rangeMap[baseTime];
    if (!range) return baseTime;
    const [lo, hi] = range.map((v) => Math.round(v * mult * 10) / 10);
    return `${lo}–${hi} ч`;
  })();

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAreaInput = (val: string) => {
    setAreaInput(val);
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 20 && num <= 300) {
      setArea(num);
    }
  };

  const handleAreaBlur = () => {
    const num = parseInt(areaInput, 10);
    if (isNaN(num) || num < 20) {
      setArea(20);
      setAreaInput("20");
    } else if (num > 300) {
      setArea(300);
      setAreaInput("300");
    } else {
      setArea(num);
      setAreaInput(String(num));
    }
  };

  return (
    <section
      id="calculator"
      className="bg-white py-14 lg:py-28 relative overflow-hidden"
    >
      {/* Background decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#4A7C6F]/5 blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#1E3A5F]/5 blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A7C6F]/10 text-[#4A7C6F] text-sm font-medium mb-5">
            🧮 Калькулятор стоимости
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1E3A5F] mb-4">
            Рассчитайте точную стоимость
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Настройте параметры — цена обновляется{" "}
            <strong className="text-[#4A7C6F]">мгновенно</strong>
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_380px] gap-8 lg:items-start">
            {/* ── Left: inputs ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="space-y-8"
            >
              {/* Object type */}
              <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-[#E5E7EB]">
                <h3 className="text-sm font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">
                  Тип объекта
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {objectTypes.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setObjectType(o.id)}
                      className={`relative py-4 px-3 rounded-xl text-center transition-all duration-200 ${
                        objectType === o.id
                          ? "bg-[#1E3A5F] text-white shadow-lg shadow-[#1E3A5F]/20"
                          : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#1E3A5F]/30 hover:shadow-sm"
                      }`}
                    >
                      <span className="block text-2xl mb-1">{o.icon}</span>
                      <span className="text-xs font-semibold">{o.label}</span>
                      {objectType === o.id && (
                        <motion.span
                          layoutId="object-indicator"
                          className="absolute inset-0 rounded-xl bg-[#1E3A5F] -z-10"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Area */}
              <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-[#1E3A5F] uppercase tracking-wider">
                    Площадь
                  </h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={areaInput}
                      onChange={(e) => handleAreaInput(e.target.value)}
                      onBlur={handleAreaBlur}
                      min={20}
                      max={300}
                      className="w-20 py-2 px-3 text-center text-[#1E3A5F] font-bold bg-white border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:border-[#1E3A5F] transition-colors"
                    />
                    <span className="text-[#6B7280] text-sm font-medium">м²</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={20}
                  max={300}
                  value={area}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setArea(v);
                    setAreaInput(String(v));
                  }}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #1E3A5F 0%, #1E3A5F ${
                      ((area - 20) / 280) * 100
                    }%, #E5E7EB ${((area - 20) / 280) * 100}%, #E5E7EB 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-[#6B7280] mt-2">
                  <span>20 м²</span>
                  <span>150 м²</span>
                  <span>300 м²</span>
                </div>
              </div>

              {/* Clean type */}
              <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-[#E5E7EB]">
                <h3 className="text-sm font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">
                  Тип уборки
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cleanTypes.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCleanType(c.id)}
                      className={`py-4 px-4 rounded-xl text-left transition-all duration-200 ${
                        cleanType === c.id
                          ? "bg-[#1E3A5F] text-white shadow-lg shadow-[#1E3A5F]/20"
                          : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#1E3A5F]/30 hover:shadow-sm"
                      }`}
                    >
                      <span className="block text-xl mb-2">{c.icon}</span>
                      <span className="block text-xs font-bold mb-0.5">
                        {c.label}
                      </span>
                      <span
                        className={`block text-xs ${
                          cleanType === c.id
                            ? "text-blue-200"
                            : "text-[#9CA3AF]"
                        }`}
                      >
                        {c.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra services */}
              <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-[#E5E7EB]">
                <h3 className="text-sm font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">
                  Дополнительные услуги
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {extras.map((extra) => {
                    const selected = selectedExtras.has(extra.id);
                    return (
                      <button
                        key={extra.id}
                        onClick={() => toggleExtra(extra.id)}
                        className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-200 ${
                          selected
                            ? "bg-[#4A7C6F]/10 border border-[#4A7C6F] text-[#4A7C6F]"
                            : "bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#4A7C6F]/40"
                        }`}
                      >
                        <span className="text-lg">{extra.icon}</span>
                        <span className="flex-1 text-xs font-semibold text-left">
                          {extra.label}
                        </span>
                        <span className="text-xs font-bold">
                          +{extra.price} ₽
                        </span>
                        <div
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                            selected
                              ? "bg-[#4A7C6F] border-[#4A7C6F]"
                              : "border-[#E5E7EB]"
                          }`}
                        >
                          {selected && (
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Urgency */}
              <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-[#E5E7EB]">
                <h3 className="text-sm font-bold text-[#1E3A5F] uppercase tracking-wider mb-4">
                  Срочность
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setUrgent(false)}
                    className={`py-4 px-4 rounded-xl text-center transition-all duration-200 ${
                      !urgent
                        ? "bg-[#1E3A5F] text-white shadow-lg shadow-[#1E3A5F]/20"
                        : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#1E3A5F]/30"
                    }`}
                  >
                    <span className="block text-xl mb-1">📅</span>
                    <span className="block text-xs font-bold">Стандарт</span>
                    <span
                      className={`block text-xs mt-0.5 ${!urgent ? "text-blue-200" : "text-[#9CA3AF]"}`}
                    >
                      1–2 дня
                    </span>
                  </button>
                  <button
                    onClick={() => setUrgent(true)}
                    className={`py-4 px-4 rounded-xl text-center transition-all duration-200 ${
                      urgent
                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20"
                        : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-amber-400/50"
                    }`}
                  >
                    <span className="block text-xl mb-1">⚡</span>
                    <span className="block text-xs font-bold">Сегодня</span>
                    <span
                      className={`block text-xs mt-0.5 ${urgent ? "text-amber-100" : "text-[#9CA3AF]"}`}
                    >
                      +20%
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* ── Right: result ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="lg:sticky lg:top-8"
            >
              <div className="bg-gradient-to-br from-[#1E3A5F] to-[#162d4a] rounded-3xl overflow-hidden shadow-2xl shadow-[#1E3A5F]/30">
                {/* Price header */}
                <div className="p-5 sm:p-8 border-b border-white/10">
                  <p className="text-blue-300 text-sm mb-3 font-medium">
                    Итоговая стоимость
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={price}
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-4xl sm:text-5xl font-bold text-white mb-2"
                    >
                      {price.toLocaleString("ru-RU")} ₽
                    </motion.div>
                  </AnimatePresence>
                  {urgent && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-xs font-semibold"
                    >
                      <Zap className="w-3 h-3" />
                      Включена наценка за срочность +20%
                    </motion.div>
                  )}
                </div>

                {/* Time estimate */}
                <div className="px-5 sm:px-8 py-4 sm:py-5 border-b border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-300" />
                  </div>
                  <div>
                    <p className="text-blue-300 text-xs mb-0.5">Примерное время</p>
                    <p className="text-white font-bold">{timeEstimate}</p>
                  </div>
                </div>

                {/* Included */}
                <div className="px-5 sm:px-8 py-5 sm:py-6">
                  <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4">
                    Что включено
                  </p>
                  <ul className="space-y-2.5">
                    {includedItems[cleanType].map((item, i) => (
                      <motion.li
                        key={`${cleanType}-${i}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-2.5 text-sm text-white/80"
                      >
                        <Check className="w-4 h-4 text-[#4A7C6F] flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                    {selectedExtras.size > 0 && (
                      <>
                        {extras
                          .filter((e) => selectedExtras.has(e.id))
                          .map((e) => (
                            <motion.li
                              key={`extra-${e.id}`}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="flex items-center gap-2.5 text-sm text-amber-300"
                            >
                              <span className="text-base">{e.icon}</span>
                              {e.label} (+{e.price.toLocaleString("ru-RU")} ₽)
                            </motion.li>
                          ))}
                      </>
                    )}
                  </ul>
                </div>

                {/* CTA */}
                <div className="px-5 sm:px-8 pb-5 sm:pb-8">
                  <a
                    href="#final-cta"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("final-cta")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="block w-full py-4 bg-[#4A7C6F] text-white text-center font-bold rounded-2xl hover:bg-[#3d6b5f] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-[#4A7C6F]/30"
                  >
                    Забронировать уборку →
                  </a>
                  <p className="text-center text-blue-300/60 text-xs mt-3">
                    Без предоплаты · Договор до начала работ
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
