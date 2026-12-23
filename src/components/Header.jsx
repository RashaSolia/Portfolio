import { useEffect, useState } from "react";
import { IconSun, IconMoon, IconMenu, IconClose } from "./icons";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage can be blocked; the theme still applies for this visit */
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const next = theme === "dark" ? "light" : "dark";

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Rasha Solia, back to top">
          <span className="mark" aria-hidden="true">
            <span>RS</span>
          </span>
          <span>Rasha Solia</span>
        </a>

        <div className="header-right">
          <nav className="nav" aria-label="Sections">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={() => setTheme(next)}
            aria-label={`Switch to ${next} theme`}
            aria-pressed={theme === "dark"}
          >
            <span className="sun">
              <IconSun />
            </span>
            <span className="moon">
              <IconMoon />
            </span>
          </button>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-panel" id="mobile-nav">
          <nav aria-label="Sections">
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
