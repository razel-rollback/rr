import { useState } from "react";

const topSkills = [
  { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
  { name: "ASP.NET", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg" },
  { name: "AI", icon: "https://img.icons8.com/?size=100&id=37410&format=png&color=7D7D7D" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
];

const moreTechnologies = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
];

const SkillCard = ({ skill, small = false }: { skill: { name: string; icon: string }; small?: boolean }) => (
  <div className={`skill-card flex flex-col items-center gap-2 ${small ? 'p-3 rounded-lg' : 'p-4 rounded-xl'} border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:-translate-y-0.5`}>
    <img src={skill.icon} alt={skill.name} className={`${small ? 'w-12 h-12' : 'w-16 h-16'} object-contain`} />
    <span className={`font-mono font-medium text-foreground text-center ${small ? 'text-sm' : ''}`}>
      {skill.name}
    </span>
  </div>
);

const SkillsSection = () => {
  const [showMoreTechnologies, setShowMoreTechnologies] = useState(false);

  return (
    <section id="skills" className="section-panel py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <p className="font-mono text-primary text-sm mb-4">
            {"// Skills"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
            What I Work With<span className="text-primary">_</span>
          </h2>
        </div>

        {/* Top skills */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
          {topSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <SkillCard skill={skill} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowMoreTechnologies((current) => !current)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2 font-mono text-sm text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
            aria-expanded={showMoreTechnologies}
            aria-controls="more-technologies"
          >
            {showMoreTechnologies ? "View Less Technologies" : "View More Technologies"}
          </button>
        </div>

        <div
          id="more-technologies"
          className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-6 overflow-y-auto overflow-x-hidden pr-2 transition-all duration-500 ease-out section-scroll ${showMoreTechnologies ? 'mt-10 max-h-[23rem] opacity-100' : 'mt-0 max-h-0 opacity-0 pointer-events-none'}`}
        >
          {moreTechnologies.map((skill, index) => (
            <div
              key={skill.name}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <SkillCard skill={skill} small />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
