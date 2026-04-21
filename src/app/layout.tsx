import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Erick Haidar Rahmat | UI/UX Designer & Front-End Developer",
  description:
    "Portofolio Erick Haidar Rahmat — Mahasiswa D3 Teknologi Informasi PENS dengan keahlian UI/UX Design dan Front-End Development.",
  keywords: [
    "Erick Haidar Rahmat",
    "UI/UX Designer",
    "Front-End Developer",
    "Portfolio",
    "PENS",
  ],
  openGraph: {
    title: "Erick Haidar Rahmat | UI/UX Designer & Front-End Developer",
    description:
      "Portofolio Erick Haidar Rahmat — UI/UX Designer & Front-End Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
