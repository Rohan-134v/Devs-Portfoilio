import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const items = [
  { label: "Home",       target: "home" },
  { label: "About",      target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Education", target: "education" },
  { label: "Skills",     target: "skills" },
  { label: "Projects",   target: "projects" },
  { label: "Contact",    target: "contact" },
];

export default function Navbar() {
  const navigate   = useNavigate();
  const location   = useLocation();
  const isHome     = location.pathname === "/";
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith("/project/")) setActive("projects");
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) return;
    setActive("home");

    const onScroll = () => {
      const mid = window.innerHeight / 2;
      let current = "home";
      for (const { target: id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < mid) current = id;
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  function handleClick(target: string) {
    setActive(target);
    setMenuOpen(false);
    if (isHome) {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/", { state: { scrollTo: target } });
    }
  }

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4">
      <nav className="relative mx-auto mt-2 flex h-14 max-w-6xl items-center justify-between rounded-full border border-hairline bg-paper/90 px-4 shadow-sm backdrop-blur-md md:mt-0 md:h-16 md:justify-center md:rounded-none md:border-0 md:bg-transparent md:px-0 md:shadow-none md:backdrop-blur-none">
        <button
          type="button"
          onClick={() => handleClick("home")}
          className="inline-flex items-baseline gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-mint-dark md:hidden"
          aria-label="Rohan, go to home"
        >
          <span className="font-display text-base font-semibold tracking-tight text-ink">Rohan</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Portfolio</span>
        </button>

        <div className="hidden md:block">
          <ul className="flex items-center gap-0.5 bg-paper/85 border border-hairline rounded-full px-2 py-1.5 backdrop-blur-md shadow-sm">
            {items.map((item) => (
              <li key={item.target}>
                <button
                  onClick={() => handleClick(item.target)}
                  aria-current={active === item.target ? "location" : undefined}
                  className="relative px-3 py-2 rounded-full text-[13px] font-sans transition-colors duration-200"
                >
                  {active === item.target && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative z-10 transition-colors duration-200 ${
                    active === item.target ? "text-paper font-medium" : "text-muted hover:text-ink"
                  }`}>
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:hidden">
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-hairline bg-paper/90 text-ink shadow-sm backdrop-blur-md"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

          <ul
            id="mobile-navigation"
            className={`absolute inset-x-0 top-[4.25rem] w-full rounded-2xl border border-hairline bg-white p-2 shadow-lg ${
              menuOpen ? "block" : "hidden"
            }`}
          >
            {items.map((item) => (
              <li key={item.target}>
                <button
                  onClick={() => handleClick(item.target)}
                  aria-current={active === item.target ? "location" : undefined}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                    active === item.target
                      ? "bg-ink text-paper"
                      : "text-muted hover:bg-mint-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
