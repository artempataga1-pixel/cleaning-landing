"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const navLinks = [
  { label: "Услуги", href: "#services" },
  { label: "Почему мы", href: "#why-us" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Как мы работаем", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111827] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 sm:py-16 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#4A7C6F] flex items-center justify-center text-xl">
                ✨
              </div>
              <span className="text-xl font-bold">CleanPro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Премиальный клининг квартир, домов и офисов. Чистота, которую
              видно с первого взгляда.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors text-sm font-bold"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors text-sm font-bold"
                aria-label="VK"
              >
                VK
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5">
              Навигация
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5">
              Услуги
            </h4>
            <ul className="space-y-3">
              {[
                "Поддерживающая уборка",
                "Генеральная уборка",
                "Уборка после ремонта",
                "Мойка окон",
                "Уборка офисов",
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollTo("#calculator")}
                    className="text-gray-400 text-sm hover:text-white transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5">
              Контакты
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+79001234567"
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4A7C6F] transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  +7 (900) 123-45-67
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@cleanpro.ru"
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4A7C6F] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  hello@cleanpro.ru
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  Москва и Московская область
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between py-6 gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CleanPro. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">
              Договор оферты
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
