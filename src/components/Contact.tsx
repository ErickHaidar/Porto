import { Github, Mail, MapPin, Phone } from "lucide-react";

const contactItems = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "ericksekolah123@gmail.com",
    href: "mailto:ericksekolah123@gmail.com",
  },
  {
    icon: <Phone size={20} />,
    label: "Telepon",
    value: "085852441549",
    href: "tel:+6285852441549",
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/ErickHaidar",
    href: "https://github.com/ErickHaidar",
  },
  {
    icon: <MapPin size={20} />,
    label: "Lokasi",
    value: "Mojokerto, Jawa Timur",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="kontak" className="section-padding bg-slate-50/50">
      <div className="section-container">
        <h2 className="section-title">
          Hubungi <span className="blue-gradient-text">Saya</span>
        </h2>
        <p className="section-subtitle">
          Tertarik untuk berkolaborasi atau punya kesempatan magang? Jangan ragu
          untuk menghubungi saya.
        </p>

        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
          {contactItems.map((item) => {
            const Wrapper = item.href ? "a" : "div";
            const wrapperProps = item.href
              ? {
                  href: item.href,
                  target: item.href.startsWith("http") ? "_blank" : undefined,
                  rel: item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined,
                }
              : {};

            return (
              <Wrapper
                key={item.label}
                {...wrapperProps}
                className="group flex items-center gap-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-primary-100 transition-all"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors flex-shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-slate-400 font-medium">
                    {item.label}
                  </p>
                  <p className="text-slate-900 font-medium truncate">
                    {item.value}
                  </p>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
