export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="section-container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#beranda"
          className="text-lg font-bold text-primary-600 tracking-tight"
        >
          Erick<span className="text-slate-900">.</span>
        </a>

        <p className="text-sm text-slate-400">
          © {currentYear} Erick Haidar Rahmat. Dibuat dengan Next.js &
          Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
