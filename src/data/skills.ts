import type { IconType } from "react-icons";
import { FaAws, FaDatabase, FaJava, FaLayerGroup, FaSyncAlt } from "react-icons/fa";
import {
  SiApachemaven, SiC, SiConfluence, SiDocker, SiExpress, SiGit, SiGithubactions, SiGnubash,
  SiJavascript, SiJenkins, SiJira, SiMongodb, SiNextdotjs, SiNginx, SiNodedotjs, SiPostgresql,
  SiPython, SiReact, SiTypescript,
} from "react-icons/si";

export type SkillPath = {
  group: string;
  color: "accent" | "primary" | "ember";
  items: { name: string; icon: IconType }[];
};

export const skills: SkillPath[] = [
  {
    group: "Languages",
    color: "accent",
    items: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "C", icon: SiC },
      { name: "Bash", icon: SiGnubash },
      { name: "SQL", icon: FaDatabase },
    ],
  },
  {
    group: "Frameworks & databases",
    color: "primary",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "BullMQ", icon: FaLayerGroup },
      { name: "React & React Native", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    group: "Tools & practices",
    color: "ember",
    items: [
      { name: "Git", icon: SiGit },
      { name: "Jira", icon: SiJira },
      { name: "Confluence", icon: SiConfluence },
      { name: "Agile Scrum", icon: FaSyncAlt },
      { name: "Maven", icon: SiApachemaven },
      { name: "Docker", icon: SiDocker },
      { name: "Jenkins", icon: SiJenkins },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "AWS S3", icon: FaAws },
      { name: "Nginx", icon: SiNginx },
    ],
  },
];
