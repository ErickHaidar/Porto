import { ExternalLink, Figma, Smartphone, Store } from "lucide-react";

export default function Projects() {
  return (
    <section id="proyek" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">
          Proyek <span className="blue-gradient-text">Saya</span>
        </h2>
        <p className="section-subtitle">
          Proyek yang pernah saya kerjakan bersama tim.
        </p>

        <div className="max-w-4xl">
          <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-primary-100 transition-all duration-300 overflow-hidden">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-8 md:p-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                  <Smartphone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Nutrify</h3>
                  <p className="text-primary-100 text-sm">
                    Aplikasi Tracking Kalori Harian
                  </p>
                </div>
              </div>
              <p className="text-primary-100 text-sm">
                Proyek Tim Kuliah · 2024 — 2025
              </p>
            </div>

            <div className="p-8 md:p-12">
              <p className="text-slate-600 leading-relaxed mb-8">
                Aplikasi mobile untuk melacak asupan kalori harian. Saya
                berperan sebagai Lead UI/UX Designer yang bertanggung jawab atas
                wireframing, user flow, dan desain antarmuka menggunakan Figma.
                Turut berkontribusi dalam implementasi front-end, integrasi
                backend, serta proses deployment ke Google Play Store.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-slate-50 rounded-xl p-5 text-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Figma size={20} className="text-primary-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-900">
                    Lead UI/UX Designer
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Wireframe & Prototype
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 text-center">
                  <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Smartphone size={20} className="text-sky-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-900">
                    Front-End Dev
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Implementasi & Integrasi
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 text-center">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Store size={20} className="text-emerald-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-900">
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
                      className="px-3 py-1.5 bg-primary-50 text-primary-700 text-sm font-medium rounded-lg"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
