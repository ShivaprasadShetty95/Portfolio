import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiDotnet,
  SiGit,
  SiPostgresql,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { TbBrandCSharp, TbBrandVscode, TbBrandVisualStudio } from "react-icons/tb";

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "ASP.NET", icon: SiDotnet, color: "#512BD4" },
      { name: "C#", icon: TbBrandCSharp, color: "#68217A" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "VS Code", icon: TbBrandVscode, color: "#007ACC" },
      { name: "Visual Studio", icon: TbBrandVisualStudio, color: "#5C2D91" },
    ],
  },
];
