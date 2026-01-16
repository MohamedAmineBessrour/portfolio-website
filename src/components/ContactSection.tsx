import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useAnimations";
import { portfolioData } from "@/data/portfolio";
import { Mail, Github, Linkedin, ArrowRight, Download } from "lucide-react";

export function ContactSection() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contact" className="relative">
      <div className="section-divider" />
      
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Let's Connect
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            I'm always open to discussing new opportunities, interesting projects, or just having a great conversation.
          </p>

          {/* Primary CTA */}
          <motion.a
            href={`mailto:${portfolioData.personal.email}`}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="group mb-8 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-glow transition-all hover:scale-105 hover:shadow-[0_0_60px_hsl(211_100%_50%/0.3)]"
          >
            <Mail className="h-5 w-5" />
            Get In Touch
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </motion.a>

          {/* Secondary links */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={portfolioData.personal.resumePath}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/10"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </motion.a>

            <motion.a
              href={portfolioData.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/10"
            >
              <Github className="h-4 w-4" />
              GitHub
            </motion.a>

            <motion.a
              href={portfolioData.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/10"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </motion.a>
          </div>

          {/* Email display */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-8 text-sm text-muted-foreground"
          >
            Or email me directly at{" "}
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="link-underline font-medium text-primary"
            >
              {portfolioData.personal.email}
            </a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
