import { GraduationCap, MapPin, User } from "lucide-react";

export default function About() {
  return (
    <section id="tentang" className="section-padding bg-slate-50/50">
      <div className="section-container">
        <h2 className="section-title">
          Tentang <span className="blue-gradient-text">Saya</span>
        </h2>
        <p className="section-subtitle">
          Mengenal lebih dekat latar belakang dan perjalanan saya.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <User size={20} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">Profil</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Mahasiswa aktif D3 Teknologi Informasi di Politeknik Elektronika
                Negeri Surabaya (PENS) semester 4 dengan IPK 3.51/4.00. Memiliki
                keahlian inti di bidang UI/UX Design menggunakan Figma, serta
                pengalaman dalam pengembangan aplikasi mobile dari tahap desain
                hingga deployment. Memiliki latar belakang multimedia dari
                pendidikan kejuruan yang memperkuat kemampuan visual dan
                kreativitas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <MapPin size={20} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Lokasi
                </h3>
              </div>
              <p className="text-slate-600">Mojokerto, Jawa Timur, Indonesia</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                  <GraduationCap size={20} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Pendidikan
                </h3>
              </div>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-primary-200">
                  <div className="absolute -left-[7px] top-1 w-3 h-3 bg-primary-500 rounded-full" />
                  <p className="text-sm font-semibold text-primary-600">
                    2024 — Sekarang
                  </p>
                  <p className="font-semibold text-slate-900 mt-1">
                    D3 Teknologi Informasi
                  </p>
                  <p className="text-sm text-slate-500">
                    Politeknik Elektronika Negeri Surabaya
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    IPK: 3.51 / 4.00 · Semester 4
                  </p>
                </div>

                <div className="relative pl-6 border-l-2 border-slate-200">
                  <div className="absolute -left-[7px] top-1 w-3 h-3 bg-slate-300 rounded-full" />
                  <p className="text-sm font-semibold text-slate-400">
                    2021 — 2024
                  </p>
                  <p className="font-semibold text-slate-900 mt-1">
                    Jurusan Multimedia
                  </p>
                  <p className="text-sm text-slate-500">
                    SMK Negeri 1 Pungging
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
