"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Услуги", href: "services" },
  { label: "Почему мы", href: "why-us" },
  { label: "Калькулятор", href: "calculator" },
  { label: "Как мы работаем", href: "how-it-works" },
  { label: "FAQ", href: "faq" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-[#E5E7EB]"
          : "bg-white/80 backdrop-blur-md border-b border-white/40"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#4A7C6F] flex items-center justify-center text-white text-lg shadow-md">
              ✨
            </div>
            <span className="text-xl font-bold text-[#1E3A5F]">CleanPro</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-[#6B7280] hover:text-[#1E3A5F] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-[#4A7C6F] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+79001234567"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A5F] hover:text-[#4A7C6F] transition-colors"
            >
              <Phone className="w-4 h-4" />
              +7 (900) 123-45-67
            </a>
            <button
              onClick={() => scrollTo("calculator")}
              className="px-5 py-2.5 bg-[#1E3A5F] text-white rounded-xl text-sm font-semibold hover:bg-[#162d4a] transition-colors shadow-sm"
            >
              Рассчитать цену
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[#F8F9FA] text-[#1E3A5F] hover:bg-[#E5E7EB] transition-colors"
            aria-label="Меню"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#E5E7EB] shadow-xl"
          >
            <div className="container mx-auto px-4 py-6 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 text-sm font-medium text-[#1E3A5F] hover:bg-[#F8F9FA] rounded-xl transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:+79001234567"
                  className="flex items-center justify-center gap-2 py-3 px-4 border border-[#E5E7EB] rounded-xl text-sm font-medium text-[#1E3A5F] hover:bg-[#F8F9FA] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Позвонить
                </a>
                <button
                  onClick={() => scrollTo("calculator")}
                  className="py-3 px-4 bg-[#1E3A5F] text-white rounded-xl text-sm font-semibold hover:bg-[#162d4a] transition-colors"
                >
                  Рассчитать стоимость
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
