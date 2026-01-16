import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { portfolioData, codeRepresentation } from "@/data/portfolio";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Transform values for the morph effect
  const codeOpacity = useTransform(smoothProgress, [0, 0.3, 0.5], [1, 0.5, 0]);
  const codeScale = useTransform(smoothProgress, [0, 0.5], [1, 0.9]);
  const codeY = useTransform(smoothProgress, [0, 0.5], [0, -50]);
  
  const heroOpacity = useTransform(smoothProgress, [0.2, 0.5], [0, 1]);
  const heroY = useTransform(smoothProgress, [0.2, 0.5], [60, 0]);
  const heroScale = useTransform(smoothProgress, [0.2, 0.5], [0.95, 1]);

  useEffect(() => {
    setPrefersReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  if (prefersReducedMotion) {
    return <StaticHero />;
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-[200vh]"
      id="hero"
    >
      {/* Sticky container */}
      <div className="sticky top-0 flex min-h-screen items-center justify-center overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/4 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute right-1/4 top-1/2 h-[400px] w-[600px] rounded-full bg-secondary/5 blur-[100px]" />
        </div>

        {/* Code Editor - Transforms into content */}
        <motion.div
          style={{ opacity: codeOpacity, scale: codeScale, y: codeY }}
          className="absolute inset-x-6 top-1/2 mx-auto max-w-3xl -translate-y-1/2"
        >
          <CodeEditor />
        </motion.div>

        {/* Hero Content - Emerges from code */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
          className="relative z-10 px-6 text-center"
        >
          <HeroContent />
        </motion.div>

        {/* Scroll indicator - Inside sticky container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CodeEditor() {
  const lines = codeRepresentation.split("\n");
  
  return (
    <div className="code-editor overflow-hidden">
      {/* Editor header */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-destructive/60" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
          <span className="h-3 w-3 rounded-full bg-green-500/60" />
        </div>
        <span className="ml-4 text-xs text-muted-foreground">developer.ts</span>
      </div>
      
      {/* Code content */}
      <div className="p-4 md:p-6">
        <pre className="text-xs leading-relaxed md:text-sm">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex"
            >
              <span className="mr-4 w-6 select-none text-right text-muted-foreground/50">
                {i + 1}
              </span>
              <code>
                <SyntaxHighlightedLine line={line} />
              </code>
            </motion.div>
          ))}
        </pre>
      </div>
    </div>
  );
}

function SyntaxHighlightedLine({ line }: { line: string }) {
  // Simple syntax highlighting with proper escaping
  let highlighted = line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  
  highlighted = highlighted
    .replace(/(const|let|var)/g, '<span class="code-keyword">$1</span>')
    .replace(/(&quot;.*?&quot;|".*?")/g, '<span class="code-string">$1</span>')
    .replace(/(\w+):/g, '<span class="code-property">$1</span>:')
    .replace(/([{}[\],])/g, '<span class="code-bracket">$1</span>');

  return <span dangerouslySetInnerHTML={{ __html: highlighted }} />;
}

function HeroContent() {
  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        <span className="text-sm font-medium text-primary">Open to opportunities</span>
      </motion.div>

      <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
        {portfolioData.personal.name}
      </h1>

      <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
        <span className="text-gradient font-semibold">
          {portfolioData.education.degree.replace("BASc,", "")}
        </span>{" "}
        @ {portfolioData.education.institution} (’26)
      </p>


      {/* Social links */}
      <div className="mt-6 flex items-center gap-4">
        <a
          href={portfolioData.personal.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-muted/30 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
          aria-label="GitHub"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href={portfolioData.personal.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-muted/30 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a
          href={`mailto:${portfolioData.personal.email}`}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-muted/30 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
          aria-label="Email"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

function StaticHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6" id="hero">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>
      <div className="relative z-10 text-center">
        <HeroContent />
      </div>
    </section>
  );
}
