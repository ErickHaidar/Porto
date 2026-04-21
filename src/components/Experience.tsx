import { Briefcase, Calendar, Camera, Film } from "lucide-react";

export default function Experience() {
  return (
    <section id="pengalaman" className="section-padding bg-slate-50/50">
      <div className="section-container">
        <h2 className="section-title">
          Pengalaman <span className="blue-gradient-text">Kerja</span>
        </h2>
        <p className="section-subtitle">
          Pengalaman praktis yang membentuk profesionalisme saya.
        </p>

        <div className="max-w-3xl">
          <div className="relative pl-8 border-l-2 border-primary-200">
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary-500 rounded-full ring-4 ring-primary-100" />

            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Briefcase size={20} className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">
                    Kameraman & Video Editor
                  </h3>
                  <p className="text-primary-600 font-medium text-sm">
                    Dinas Kominfo Kabupaten Mojokerto
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                <Calendar size={14} />
                <span>2023 · 4 Bulan (Magang)</span>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-sky-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Camera size={16} className="text-sky-500" />
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Kameraman untuk liputan dan live streaming acara resmi Bupati
                    Mojokerto.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-violet-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Film size={16} className="text-violet-500" />
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Video editor untuk channel YouTube podcast &quot;WiKa TV
                    Mojokerto&quot;.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Briefcase size={16} className="text-emerald-500" />
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Mengelola alur produksi konten dari tahap pengambilan gambar
                    hingga penerbitan.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
