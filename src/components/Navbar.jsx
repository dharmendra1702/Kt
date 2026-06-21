import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "../data/content";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
      let current = "home";
      LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) current = id;
      });
      setActive(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go(id) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/80 backdrop-blur-md border-b border-copper/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button onClick={() => go("home")} className="flex items-center gap-2 group">
          <span className="font-mono text-[11px] px-1.5 py-0.5 border border-copper/40 text-copper rounded">
            {profile.initial}
          </span>
          <span className="font-display font-semibold tracking-tight text-silk text-sm sm:text-base">
            {profile.name}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1 font-mono text-[12px] tracking-wide">
          {LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="relative px-3.5 py-2 text-silkdim hover:text-silk transition-colors"
            >
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-3 right-3 bottom-1 h-[1.5px] bg-gradient-to-r from-copper to-signal"
                />
              )}
              <span className={active === id ? "text-silk" : ""}>{label.toUpperCase()}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-silk p-2 -mr-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-void/95 backdrop-blur-md border-b border-copper/10"
          >
            <nav className="flex flex-col px-5 py-3 font-mono text-sm">
              {LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className={`text-left py-3 border-b border-white/5 last:border-none ${
                    active === id ? "text-signal" : "text-silkdim"
                  }`}
                >
                  {label.toUpperCase()}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
