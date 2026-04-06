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
  return <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl w-full">
        <motion.div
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
    style={{ fontSize: "4rem", fontWeight: 700, lineHeight: 1.2 }}
  >
              <span className="text-white">Hi, I'm </span>
              <span
    className="bg-gradient-to-r from-[#00ffea] to-[#00ccbe] bg-clip-text"
    style={{ WebkitTextFillColor: "transparent" }}
  >
                Tejas Chitti
              </span>
            </motion.h1>
          </div>

          <motion.p
    className="text-gray-300 mb-8"
    style={{ fontSize: "1.5rem", lineHeight: 1.6 }}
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
    className="bg-[#00ffea] text-black hover:bg-[#00ccbe] px-6 py-6"
    style={{ fontSize: "1.125rem" }}
  >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <Button
    onClick={() => scrollToSection("contact")}
    variant="outline"
    className="border-[#00ffea] text-[#00ffea] hover:bg-[#00ffea] hover:text-black px-6 py-6"
    style={{ fontSize: "1.125rem" }}
  >
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>;
}
