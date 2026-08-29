import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation, useNavigate } from "react-router";
export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      setIsMobileMenuOpen(false);
      return;
    }
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };
  const goHome = () => {
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"}`}
  >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
    onClick={goHome}
    className="text-foreground hover:text-accent transition-colors tracking-wide"
    style={{ fontSize: "1.1rem", fontWeight: 700 }}
  >
              TEJAS CHITTI
            </button>

            {
    /* Desktop Navigation */
  }
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => <button
    key={item.id}
    onClick={() => scrollToSection(item.id)}
    className="text-foreground-muted hover:text-accent transition-colors"
  >
                  {item.label}
                </button>)}
            </div>

            {
    /* Mobile Menu Button */
  }
            <button
    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
    className="md:hidden text-accent"
    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
    aria-expanded={isMobileMenuOpen}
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
    className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg md:hidden"
  >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item, index) => <motion.button
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    onClick={() => scrollToSection(item.id)}
    className="text-foreground hover:text-accent transition-colors"
    style={{ fontSize: "1.5rem", fontWeight: 600 }}
  >
                  {item.label}
                </motion.button>)}
            </div>
          </motion.div>}
      </AnimatePresence>
    </>;
}
