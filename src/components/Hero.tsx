import { ArrowDown, Github, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -right-32 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-20 -left-32 w-80 h-80 bg-primary-50 rounded-full blur-3xl opacity-80" />
      </div>

      <div className="section-container w-full pt-24 pb-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 text-sm font-medium rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            Terbuka untuk kesempatan magang
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6 animate-slide-up">
            Halo, saya{" "}
            <span className="blue-gradient-text">Erick Haidar</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed mb-10 max-w-2xl animate-slide-up">
            <span className="text-slate-700 font-medium">
              UI/UX Designer
            </span>{" "}
            &{" "}
            <span className="text-slate-700 font-medium">
              Front-End Developer
            </span>{" "}
            — Mahasiswa D3 Teknologi Informasi di PENS, berfokus pada
            perancangan antarmuka yang intuitif dan pengembangan aplikasi.
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-slide-up">
            <a
              href="#proyek"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-200 transition-all"
            >
              Lihat Proyek Saya
              <ArrowDown size={18} />
            </a>

            <a
              href="https://github.com/ErickHaidar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-slate-200 text-slate-700 font-medium rounded-xl hover:border-primary-300 hover:text-primary-600 transition-all"
            >
              <Github size={18} />
              GitHub
            </a>

            <a
              href="mailto:ericksekolah123@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-slate-200 text-slate-700 font-medium rounded-xl hover:border-primary-300 hover:text-primary-600 transition-all"
            >
              <Mail size={18} />
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
