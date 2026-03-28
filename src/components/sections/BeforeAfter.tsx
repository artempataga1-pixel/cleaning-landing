"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";

// ── Пары фото до/после ────────────────────────────────────────────────────
// "До" — тёмные/загруженные интерьеры + CSS filter (desaturate + тёмный оттенок)
// "После" — светлые современные чистые интерьеры
const pairs = [
  {
    title: "Гостиная — генеральная уборка",
    before: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
    after:  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Кухня — после ремонта",
    before: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=800&auto=format&fit=crop",
    after:  "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Ванная — глубокая чистка",
    before: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=800&auto=format&fit=crop",
    after:  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
  },
];

// ── Один слайдер ──────────────────────────────────────────────────────────
function SliderCard({ pair, delay }: { pair: typeof pairs[0]; delay: number }) {
  const [pos, setPos]         = useState(50);      // 0–100%
  const [dragging, setDragging] = useState(false);
  const containerRef            = useRef<HTMLDivElement>(null);
  const cardRef                 = useRef<HTMLDivElement>(null);
  const inView                  = useInView(cardRef, { once: true, margin: "-60px" });

  const clamp = (v: number) => Math.min(100, Math.max(0, v));

  const getPercent = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return 50;
    return clamp(((clientX - rect.left) / rect.width) * 100);
  }, []);

  // Mouse
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => setPos(getPercent(e.clientX));
    const onUp   = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    };
  }, [dragging, getPercent]);

  // Touch
  const onTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: TouchEvent) => {
      e.preventDefault();
      setPos(getPercent(e.touches[0].clientX));
    };
    const onEnd = () => setDragging(false);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend",  onEnd);
    return () => {
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend",  onEnd);
    };
  }, [dragging, getPercent]);

  // Click anywhere on container moves slider
  const onContainerClick = (e: React.MouseEvent) => {
    setPos(getPercent(e.clientX));
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7 }}
      className="bg-white rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      {/* Slider area */}
      <div
        ref={containerRef}
        onClick={onContainerClick}
        className="relative h-64 overflow-hidden select-none"
        style={{ cursor: dragging ? "grabbing" : "col-resize" }}
      >
        {/* BEFORE (base layer) */}
        <div className="absolute inset-0">
          <Image
            src={pair.before}
            alt="До"
            fill
            className="object-cover"
            sizes="400px"
            style={{ filter: "saturate(0.25) brightness(0.72) contrast(1.15)" }}
          />
          {/* Грязно-коричневый оттенок */}
          <div className="absolute inset-0 bg-amber-900/30 mix-blend-multiply" />
          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
            ДО
          </div>
        </div>

        {/* AFTER (clipped layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image src={pair.after} alt="После" fill className="object-cover" sizes="400px" />
          <div className="absolute top-3 left-3 bg-[#4A7C6F]/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
            ПОСЛЕ
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] pointer-events-none"
          style={{ left: `${pos}%` }}
        />

        {/* Handle */}
        <div
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
          style={{ left: `${pos}%` }}
        >
          <div
            className={`w-10 h-10 rounded-full bg-white shadow-xl border-2 border-[#1E3A5F]/20 flex items-center justify-center transition-transform duration-150 ${
              dragging ? "scale-110" : "hover:scale-105"
            }`}
            style={{ cursor: dragging ? "grabbing" : "grab" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 4L4 12L9 20" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 4L20 12L15 20" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Hint — исчезает после первого движения */}
        {pos === 50 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full pointer-events-none whitespace-nowrap">
            ← потяните, чтобы сравнить →
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="px-5 py-4">
        <h3 className="text-sm font-bold text-[#1E3A5F] text-center">{pair.title}</h3>
      </div>
    </motion.div>
  );
}

// ── Секция ────────────────────────────────────────────────────────────────
export default function BeforeAfter() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-[#F8F9FA] py-14 lg:py-28" id="before-after">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A7C6F]/10 text-[#4A7C6F] text-sm font-medium mb-5">
            📸 Результаты работы
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#1E3A5F] mb-4">
            До и после
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#6B7280] max-w-2xl mx-auto">
            Потяните слайдер, чтобы увидеть разницу — наша команда работает на результат
          </p>
        </motion.div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pairs.map((pair, i) => (
            <SliderCard key={i} pair={pair} delay={0.1 + i * 0.15} />
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            { value: "98%", label: "Клиентов довольны результатом",    icon: "😊" },
            { value: "3 ч", label: "Среднее время уборки 2-комнатной", icon: "⏱️" },
            { value: "0",   label: "Случаев повреждения имущества",    icon: "🛡️" },
          ].map((stat, i) => (
            <div key={i} className="text-center bg-white rounded-2xl p-6 border border-[#E5E7EB]">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-[#1E3A5F] mb-1">{stat.value}</div>
              <div className="text-sm text-[#6B7280]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
