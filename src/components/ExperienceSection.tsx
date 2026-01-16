import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { portfolioData } from "@/data/portfolio";
import { Briefcase, MapPin, Calendar } from "lucide-react";

export function ExperienceSection() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="experience" className="relative">
      <div className="section-divider" />
      
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Experience
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Building scalable systems across healthcare AI and infrastructure automation.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-primary/50 to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <ExperienceItem
                key={exp.id}
                experience={exp}
                index={index}
                isVisible={isVisible}
                isEven={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExperienceItemProps {
  experience: (typeof portfolioData.experience)[0];
  index: number;
  isVisible: boolean;
  isEven: boolean;
}

function renderQuotedLinkText(text: string, href?: string) {
  if (!href) return text;

  const first = text.indexOf('"');
  const second = text.indexOf('"', first + 1);

  if (first === -1 || second === -1) return text;

  const before = text.slice(0, first);
  const quoted = text.slice(first + 1, second);
  const after = text.slice(second + 1);

  return (
    <>
      {before}
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-4 hover:text-foreground"
      >
        {quoted}
      </a>
      {after}
    </>
  );
}


function ExperienceItem({ experience, index, isVisible, isEven }: ExperienceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative flex flex-col md:flex-row ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline dot */}
      <div className="absolute left-8 top-0 hidden md:left-1/2 md:block">
        <motion.div
          initial={{ scale: 0 }}
          animate={isVisible ? { scale: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.3, type: "spring" }}
          className="flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background"
        >
          <span className="h-2 w-2 rounded-full bg-primary" />
        </motion.div>
      </div>

      {/* Content */}
      <div className={`w-full md:w-1/2 ${isEven ? "md:pr-12" : "md:pl-12"}`}>
        <div className="glass-card p-6">
          {/* Header */}
          <div className="mb-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {experience.type}
              </span>
            </div>
            
            <h3 className="text-xl font-semibold text-foreground">
              {experience.title}
            </h3>
            
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-primary" />
                {experience.company}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-primary" />
                {experience.period}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {experience.location}
              </span>
            </div>
          </div>

          {/* Bullets */}
          <ul className="space-y-3">
            {experience.bullets.map((bullet, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span>{renderQuotedLinkText(bullet, experience.articleUrl)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
