import {
  Figma,
  Code,
  GitBranch,
  Video,
  Users,
  Palette,
} from "lucide-react";
import { ReactNode } from "react";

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
    accent: "bg-primary-100 text-primary-600",
  },
  {
    icon: <Code size={22} />,
    title: "Front-End",
    skills: ["HTML", "CSS", "JavaScript"],
    accent: "bg-sky-100 text-sky-600",
  },
  {
    icon: <GitBranch size={22} />,
    title: "Tools",
    skills: ["Git & GitHub", "VS Code", "Google Play Console", "Canva"],
    accent: "bg-indigo-100 text-indigo-600",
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
    accent: "bg-violet-100 text-violet-600",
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
    accent: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: <Palette size={22} />,
    title: "Design Thinking",
    skills: ["User Research", "Iterative Development", "Visual Design"],
    accent: "bg-amber-100 text-amber-600",
  },
];

export default function Skills() {
  return (
    <section id="keahlian" className="section-padding">
      <div className="section-container">
        <h2 className="section-title">
          Keahlian <span className="blue-gradient-text">Saya</span>
        </h2>
        <p className="section-subtitle">
          Kombinasi skill teknis dan kreatif yang saya bangun selama perjalanan
          akademik dan profesional.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="group bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-md hover:border-primary-100 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${cat.accent}`}
                >
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-slate-900">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-slate-50 text-slate-600 text-sm rounded-lg group-hover:bg-primary-50 group-hover:text-primary-700 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
