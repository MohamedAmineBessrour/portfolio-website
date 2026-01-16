import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative">
      <div className="section-divider" />
      
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            About Me
          </h2>
          
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm a{" "}
            <span className="font-medium text-foreground">
              {portfolioData.personal.headline}
            </span>{" "}
            at the{" "}
            <span className="font-medium text-foreground">
              {portfolioData.education.institution}
            </span>{" "}
            with a{" "}
            <span className="text-gradient font-semibold">
              {portfolioData.education.gpa} GPA
            </span>
            . I build software that delivers measurable impact, from{" "}
            <span className="font-medium text-foreground">deep learning pipelines</span>{" "}
            cutting healthcare planning time by{" "}
            <span className="font-medium text-foreground">90%</span>{" "}
            to{" "}
            <span className="font-medium text-foreground">automation frameworks</span>{" "}
            scaling across{" "}
            <span className="font-medium text-foreground">10+ device families</span>. My interests lie in designing{" "}
            reliable, scalable systems
            at the intersection of{" "}
            <span className="font-medium text-foreground">
              machine learning, backend engineering, and infrastructure automation
            </span>.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {portfolioData.education.coursework.map((course, i) => (
              <motion.span
                key={course}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="skill-pill"
              >
                {course}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
