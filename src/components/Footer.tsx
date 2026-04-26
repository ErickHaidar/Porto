export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-navy-950">
      <div className="section-container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#beranda"
          className="text-lg font-bold tracking-tight"
        >
          <span className="text-accent-coral">Erick</span>
          <span className="text-white">.</span>
        </a>

        <p className="text-sm text-slate-400">
          © {currentYear} Erick Haidar Rahmat. Dibuat dengan Next.js &
          Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
