import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { portfolioData } from "@/data/portfolio";
import { Code, Wrench, Layers } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    skills: portfolioData.skills.languages,
  },
  {
    title: "Frameworks & Libraries",
    icon: Layers,
    skills: portfolioData.skills.frameworks,
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: portfolioData.skills.tools,
  },
];

export function SkillsSection() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="skills" className="relative">
      <div className="section-divider" />
      
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Technical Skills
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            End-to-end engineering toolkit across ML, full-stack, and production infrastructure.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
              className="glass-card p-6"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <category.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: categoryIndex * 0.15 + skillIndex * 0.03,
                    }}
                    className="skill-pill text-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
