import { GraduationCap, MapPin, User } from "lucide-react";
import ScrollReveal from "./animations/ScrollReveal";

export default function About() {
  return (
    <section id="tentang" className="section-padding bg-navy-950/50">
      <div className="section-container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            Tentang <span className="blue-gradient-text">Saya</span>
          </h2>
          <p className="section-subtitle">
            Mengenal lebih dekat latar belakang dan perjalanan saya.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent-coral/20 rounded-xl flex items-center justify-center">
                    <User size={20} className="text-accent-coral" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Profil</h3>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Mahasiswa aktif D3 Teknologi Informasi di Politeknik Elektronika
                  Negeri Surabaya (PENS) semester 4 dengan IPK 3.51/4.00. Memiliki
                  keahlian inti di bidang UI/UX Design menggunakan Figma, serta
                  pengalaman dalam pengembangan aplikasi mobile dari tahap desain
                  hingga deployment. Memiliki latar belakang multimedia dari
                  pendidikan kejuruan yang memperkuat kemampuan visual dan
                  kreativitas.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent-purple/20 rounded-xl flex items-center justify-center">
                    <MapPin size={20} className="text-accent-purple" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Lokasi
                  </h3>
                </div>
                <p className="text-slate-300">Mojokerto, Jawa Timur, Indonesia</p>
              </div>
            </ScrollReveal>
          </div>

          <div className="space-y-6">
            <ScrollReveal direction="left" delay={0.3}>
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-accent-teal/20 rounded-xl flex items-center justify-center">
                    <GraduationCap size={20} className="text-accent-teal" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Pendidikan
                  </h3>
                </div>

                <div className="space-y-6">
                  <div className="relative pl-6 border-l-2 border-accent-coral/30">
                    <div className="absolute -left-[7px] top-1 w-3 h-3 bg-accent-coral rounded-full shadow-[0_0_10px_rgba(249,112,102,0.5)]" />
                    <p className="text-sm font-semibold text-accent-coral">
                      2024 — Sekarang
                    </p>
                    <p className="font-semibold text-white mt-1">
                      D3 Teknologi Informasi
                    </p>
                    <p className="text-sm text-slate-400">
                      Politeknik Elektronika Negeri Surabaya
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      IPK: 3.51 / 4.00 · Semester 4
                    </p>
                  </div>

                  <div className="relative pl-6 border-l-2 border-white/10">
                    <div className="absolute -left-[7px] top-1 w-3 h-3 bg-slate-600 rounded-full" />
                    <p className="text-sm font-semibold text-slate-500">
                      2021 — 2024
                    </p>
                    <p className="font-semibold text-slate-300 mt-1">
                      Jurusan Multimedia
                    </p>
                    <p className="text-sm text-slate-400">
                      SMK Negeri 1 Pungging
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
