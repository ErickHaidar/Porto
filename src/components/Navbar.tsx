"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/80 backdrop-blur-lg shadow-lg shadow-navy-950/20 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        <a
          href="#beranda"
          className="text-xl font-bold tracking-tight"
        >
          <span className="text-accent-coral">Erick</span>
          <span className="text-white">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-accent-coral rounded-lg transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#kontak"
          className="hidden md:inline-flex items-center px-5 py-2.5 bg-accent-coral text-white text-sm font-medium rounded-xl hover:bg-accent-coral/90 hover:shadow-lg hover:shadow-accent-coral/20 transition-all"
        >
          Hubungi Saya
        </a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-accent-coral transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden absolute top-[calc(100%+0.5rem)] left-4 right-4 bg-navy-900/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-navy-950/50 rounded-2xl p-6 z-40 animate-fade-in">
          <ul className="flex flex-col items-center gap-3">
            {navLinks.map((link) => (
              <li key={link.href} className="w-full">
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center py-2.5 text-base font-medium text-slate-300 hover:text-accent-coral hover:bg-white/5 rounded-xl transition-all"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="w-full mt-2">
              <a
                href="#kontak"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3 bg-accent-coral text-white font-medium rounded-xl hover:bg-accent-coral/90 transition-all"
              >
                Hubungi Saya
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
