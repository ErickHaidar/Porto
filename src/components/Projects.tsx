"use client";

import { Figma, Smartphone, Store, Image as ImageIcon, X } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import ScrollReveal from "./animations/ScrollReveal";

const nutrifyImages = [
  "/nutrify/login.png",
  "/nutrify/home.png",
  "/nutrify/tracking.png",
  "/nutrify/riwayat.png",
  "/nutrify/komunitas.png",
  "/nutrify/profile.png",
];

export default function Projects() {
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    if (showGallery) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showGallery]);

  return (
    <section id="proyek" className="section-padding">
      <div className="section-container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            Proyek <span className="blue-gradient-text">Saya</span>
          </h2>
          <p className="section-subtitle">
            Proyek yang pernah saya kerjakan bersama tim.
          </p>
        </ScrollReveal>

        <div className="max-w-4xl">
          <ScrollReveal direction="up" delay={0.2}>
            <div className="group glass-card overflow-hidden hover:border-accent-coral/30 hover:shadow-[0_0_30px_rgba(249,112,102,0.15)] transition-all duration-300">
              <div className="bg-gradient-to-br from-accent-purple/20 via-navy-800 to-accent-coral/20 p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-coral/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                      <Smartphone size={28} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">Nutrify</h3>
                      <p className="text-accent-coral font-medium text-sm sm:text-base">
                        Aplikasi Tracking Kalori Harian
                      </p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setShowGallery(true)}
                    className="flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-white/10 hover:bg-accent-coral text-white text-sm font-medium rounded-xl border border-white/20 hover:border-accent-coral transition-all shrink-0"
                  >
                    <ImageIcon size={18} />
                    Lihat Desain UI
                  </button>
                </div>
                <p className="text-slate-400 text-sm mt-6 relative z-10 font-medium">
                  Proyek Tim Kuliah · 2024 — 2025
                </p>
              </div>

              <div className="p-8 md:p-12">
                <p className="text-slate-300 leading-relaxed mb-8 sm:text-lg">
                  Aplikasi mobile untuk melacak asupan kalori harian. Saya
                  berperan sebagai Lead UI/UX Designer yang bertanggung jawab atas
                  wireframing, user flow, dan desain antarmuka menggunakan Figma.
                  Turut berkontribusi dalam implementasi front-end, integrasi
                  backend, serta proses deployment ke Google Play Store.
                </p>

                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-accent-coral/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Figma size={24} className="text-accent-coral" />
                    </div>
                    <p className="font-medium text-white">
                      Lead UI/UX
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Wireframe & Prototype
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-accent-teal/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Smartphone size={24} className="text-accent-teal" />
                    </div>
                    <p className="font-medium text-white">
                      Front-End
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Implementasi & Integrasi
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Store size={24} className="text-emerald-400" />
                    </div>
                    <p className="font-medium text-white">
                      Published
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Google Play Store
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Figma", "Mobile App", "UI/UX Design", "Google Play Console", "Team Project"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-sm font-medium rounded-lg"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {showGallery && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-950/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col bg-navy-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
              <div>
                <h3 className="text-xl font-bold text-white">Desain UI Nutrify</h3>
                <p className="text-sm text-slate-400 mt-1">Screenshot Tampilan Aplikasi Mobile</p>
              </div>
              <button 
                onClick={() => setShowGallery(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {nutrifyImages.map((src, index) => (
                  <div key={index} className="relative aspect-[9/19] w-full rounded-2xl overflow-hidden border border-white/10 bg-navy-950 shadow-lg group">
                    <Image
                      src={src}
                      alt={`Nutrify UI Screen ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
