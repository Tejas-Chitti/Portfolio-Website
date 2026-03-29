import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };
  const navItems = [
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "About", id: "about" },
    { label: "Resume", id: "resume" },
    { label: "Contact", id: "contact" }
  ];
  return <>
      <motion.nav
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.3 }}
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-lg border-b border-[#00ffea]/20" : "bg-transparent"}`}
  >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className="text-white hover:text-[#00ffea] transition-colors"
    style={{ fontSize: "1.25rem", fontWeight: 700 }}
  >
              TC
            </button>

            {
    /* Desktop Navigation */
  }
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => <button
    key={item.id}
    onClick={() => scrollToSection(item.id)}
    className="text-gray-300 hover:text-[#00ffea] transition-colors"
  >
                  {item.label}
                </button>)}
            </div>

            {
    /* Mobile Menu Button */
  }
            <button
    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
    className="md:hidden text-[#00ffea]"
  >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {
    /* Mobile Menu */
  }
      <AnimatePresence>
        {isMobileMenuOpen && <motion.div
    initial={{ opacity: 0, x: "100%" }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: "100%" }}
    transition={{ duration: 0.3 }}
    className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg md:hidden"
  >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item, index) => <motion.button
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    onClick={() => scrollToSection(item.id)}
    className="text-white hover:text-[#00ffea] transition-colors"
    style={{ fontSize: "1.5rem", fontWeight: 600 }}
  >
                  {item.label}
                </motion.button>)}
            </div>
          </motion.div>}
      </AnimatePresence>
    </>;
}
