import { Briefcase, Calendar, Camera, Film } from "lucide-react";
import ScrollReveal from "./animations/ScrollReveal";

export default function Experience() {
  return (
    <section id="pengalaman" className="section-padding bg-navy-950/50">
      <div className="section-container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            Pengalaman <span className="blue-gradient-text">Magang</span>
          </h2>
          <p className="section-subtitle">
            Pengalaman praktis yang membentuk profesionalisme saya.
          </p>
        </ScrollReveal>

        <div className="max-w-3xl">
          <ScrollReveal direction="up" delay={0.2}>
            <div className="relative pl-8 border-l-2 border-accent-purple/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-accent-purple rounded-full ring-4 ring-accent-purple/20 shadow-[0_0_15px_rgba(168,85,247,0.6)]" />

              <div className="glass-card p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-accent-purple/20 rounded-xl flex items-center justify-center">
                    <Briefcase size={20} className="text-accent-purple" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg">
                      Kameraman & Video Editor
                    </h3>
                    <p className="text-accent-purple font-medium text-sm">
                      Dinas Kominfo Kabupaten Mojokerto
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                  <Calendar size={14} />
                  <span>2023 · 5 Bulan (Magang)</span>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent-teal/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Camera size={16} className="text-accent-teal" />
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Kameraman untuk liputan dan live streaming acara resmi Bupati
                      Mojokerto.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent-pink/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Film size={16} className="text-accent-pink" />
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Video editor untuk channel YouTube podcast &quot;WiKa TV
                      Mojokerto&quot;.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent-coral/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Briefcase size={16} className="text-accent-coral" />
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      Mengelola alur produksi konten dari tahap pengambilan gambar
                      hingga penerbitan.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
