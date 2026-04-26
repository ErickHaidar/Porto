import { ArrowDown, Github, Mail } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent-coral/10 rounded-full blur-3xl" />
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
              Erick{" "}
              <span className="blue-gradient-text">Haidar</span>
            </h1>

            <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed mb-4 max-w-xl animate-slide-up">
              <span className="text-white font-semibold">ABOUT ME</span>
            </p>
            <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed mb-10 max-w-xl animate-slide-up">
              <span className="text-slate-200 font-medium">
                UI/UX Designer
              </span>{" "}
              &{" "}
              <span className="text-slate-200 font-medium">
                Front-End Developer
              </span>{" "}
              — Mahasiswa D3 Teknik Informatika di Politeknik Elektronika Negeri Surabaya, berfokus pada
              perancangan antarmuka yang intuitif dan pengembangan aplikasi.
            </p>

            <div className="flex flex-wrap items-center gap-4 animate-slide-up">
              <a
                href="#proyek"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent-coral text-white font-medium rounded-xl hover:bg-accent-coral/90 hover:shadow-lg hover:shadow-accent-coral/25 transition-all"
              >
                Lihat Proyek Saya
                <ArrowDown size={18} />
              </a>

              <a
                href="https://github.com/ErickHaidar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 text-slate-300 font-medium rounded-xl hover:border-accent-coral/50 hover:text-accent-coral transition-all"
              >
                <Github size={18} />
                GitHub
              </a>

              <a
                href="mailto:ericksekolah123@gmail.com"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 text-slate-300 font-medium rounded-xl hover:border-accent-coral/50 hover:text-accent-coral transition-all"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent-coral/30 via-accent-pink/20 to-accent-purple/30 rounded-full blur-xl animate-float" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl shadow-accent-coral/10">
                <Image
                  src="/profile.png"
                  alt="Erick Haidar Rahmat"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
