import { Download, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
export function Hero() {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Tejas Chitti Resume Portfolio.pdf";
    link.download = "Tejas_Chitti_Resume.pdf";
    link.click();
  };
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };
  return <section id="top" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-16">
        <motion.div
    className="flex-1"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
          <div className="mb-6">
            <motion.h1
    className="mb-4 inline-block"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.2, duration: 0.6 }}
    style={{ fontSize: "3.4rem", fontWeight: 800, lineHeight: 1.15 }}
  >
              <span className="text-foreground">Hi, I'm </span>
              <span className="text-accent">Tejas Chitti</span>
            </motion.h1>
          </div>

          <motion.p
    className="text-foreground-muted mb-8"
    style={{ fontSize: "1.25rem", lineHeight: 1.6 }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.4, duration: 0.6 }}
  >
            CS Student & ML Engineer building intelligent solutions with Python, LLMs, and computer vision — seeking roles in Data Science, ML Engineering, and Software Development
          </motion.p>

          <motion.div
    className="flex flex-wrap gap-4"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6, duration: 0.6 }}
  >
            <Button
    onClick={handleDownloadResume}
    className="bg-accent text-accent-foreground hover:bg-accent/90 px-6 py-6"
    style={{ fontSize: "1.125rem" }}
  >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <Button
    onClick={() => scrollToSection("contact")}
    variant="outline"
    className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-6 py-6"
    style={{ fontSize: "1.125rem" }}
  >
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
    className="hidden md:flex flex-none w-64 h-64 rounded-full border border-border bg-card items-center justify-center text-center px-6"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.3, duration: 0.6 }}
  >
          <span className="text-foreground-faint text-xs uppercase tracking-wide">
            Photo coming soon
          </span>
        </motion.div>
      </div>
    </section>;
}
