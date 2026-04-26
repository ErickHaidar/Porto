import { Github, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "./animations/ScrollReveal";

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
    <section id="kontak" className="section-padding bg-navy-950/50">
      <div className="section-container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            Hubungi <span className="blue-gradient-text">Saya</span>
          </h2>
          <p className="section-subtitle">
            Tertarik untuk berkolaborasi atau punya kesempatan magang? Jangan ragu
            untuk menghubungi saya.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
          {contactItems.map((item, index) => {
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
              <ScrollReveal key={item.label} direction="up" delay={0.1 * index}>
                <Wrapper
                  {...wrapperProps}
                  className="group flex items-center gap-4 glass-card p-6 hover:border-accent-coral/40 hover:bg-white/10 transition-all cursor-pointer h-full"
                >
                  <div className="w-12 h-12 bg-accent-coral/10 rounded-xl flex items-center justify-center text-accent-coral group-hover:bg-accent-coral group-hover:text-white transition-colors flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-400 font-medium">
                      {item.label}
                    </p>
                    <p className="text-white font-medium truncate">
                      {item.value}
                    </p>
                  </div>
                </Wrapper>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
