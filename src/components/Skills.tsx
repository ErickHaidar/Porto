import {
  Figma,
  Code,
  GitBranch,
  Video,
  Users,
  Palette,
} from "lucide-react";
import { ReactNode } from "react";
import ScrollReveal from "./animations/ScrollReveal";

interface SkillCategory {
  icon: ReactNode;
  title: string;
  skills: string[];
  accent: string;
}

const skillCategories: SkillCategory[] = [
  {
    icon: <Figma size={22} />,
    title: "UI/UX Design",
    skills: ["Figma", "Wireframing", "Prototyping", "Design System", "User Flow"],
    accent: "bg-accent-coral/20 text-accent-coral",
  },
  {
    icon: <Code size={22} />,
    title: "Front-End",
    skills: ["HTML", "CSS", "JavaScript"],
    accent: "bg-accent-teal/20 text-accent-teal",
  },
  {
    icon: <GitBranch size={22} />,
    title: "Tools",
    skills: ["Git & GitHub", "VS Code", "Google Play Console", "Canva"],
    accent: "bg-accent-purple/20 text-accent-purple",
  },
  {
    icon: <Video size={22} />,
    title: "Multimedia",
    skills: [
      "Videography",
      "Live Streaming",
      "Video Editing",
      "Adobe Premiere",
      "CapCut",
    ],
    accent: "bg-accent-pink/20 text-accent-pink",
  },
  {
    icon: <Users size={22} />,
    title: "Soft Skills",
    skills: [
      "Team Collaboration",
      "Visual Communication",
      "Adaptability",
      "Problem Solving",
    ],
    accent: "bg-emerald-500/20 text-emerald-400",
  },
  {
    icon: <Palette size={22} />,
    title: "Design Thinking",
    skills: ["User Research", "Iterative Development", "Visual Design"],
    accent: "bg-amber-500/20 text-amber-400",
  },
];

export default function Skills() {
  return (
    <section id="keahlian" className="section-padding">
      <div className="section-container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            Keahlian <span className="blue-gradient-text">Saya</span>
          </h2>
          <p className="section-subtitle">
            Kombinasi skill teknis dan kreatif yang saya bangun selama perjalanan
            akademik dan profesional.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, index) => (
            <ScrollReveal key={cat.title} direction="up" delay={0.1 * index}>
              <div className="group glass-card p-7 hover:border-accent-coral/40 hover:bg-white/10 transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${cat.accent}`}
                  >
                    {cat.icon}
                  </div>
                  <h3 className="font-semibold text-white">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 text-slate-300 text-sm rounded-lg group-hover:border-white/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
