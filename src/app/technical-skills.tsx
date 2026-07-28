import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithubactions,
  SiGrafana,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

type SkillItem = {
  name: string;
  Icon: IconType;
};

const skillGroups: { title: string; skills: SkillItem[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Vue.js", Icon: SiVuedotjs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "React Native", Icon: TbBrandReactNative },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "Redux", Icon: SiRedux },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "NestJS", Icon: SiNestjs },
      { name: "Express.js", Icon: SiExpress },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "Python", Icon: SiPython },
      { name: "Firebase", Icon: SiFirebase },
      { name: "Prisma", Icon: SiPrisma },
      { name: "REST APIs", Icon: SiNodedotjs },
    ],
  },
  {
    title: "Others",
    skills: [
      { name: "MongoDB", Icon: SiMongodb },
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "Docker", Icon: SiDocker },
      { name: "AWS", Icon: FaAws },
      { name: "Git", Icon: SiGit },
      { name: "GitHub Actions", Icon: SiGithubactions },
      { name: "Terraform", Icon: SiTerraform },
      { name: "Grafana", Icon: SiGrafana },
    ],
  },
];

export default function TechnicalSkills() {
  return (
    <section id="skills" className="technical-skills" aria-labelledby="skills-heading">
      <div className="technical-skills-inner section-shell">
        <header className="technical-skills-header">
          <h2 id="skills-heading">
            Technical <span>Skills</span>
          </h2>
          <p>
            I work with modern technologies and frameworks to build robust,
            scalable applications.
          </p>
        </header>

        <div className="technical-skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-column" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-cards">
                {group.skills.map((skill) => {
                  const Icon = skill.Icon;
                  return (
                    <div className="skill-card" key={skill.name}>
                      <Icon className="skill-icon" aria-hidden />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
