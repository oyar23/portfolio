/**
 * Navbar — Top navigation with dark mode + language toggles.
 *
 * @param {function} toggleDark - Callback to toggle dark mode
 * @param {boolean} isDark - Current dark mode state
 *
 * ⚠️ Nav links match the routes defined in App.jsx
 */
import { NavLink } from "react-router-dom";
import { PERSONAL_INFO } from "../../data/projects";
import { useLanguage } from "../../context/LanguageContext";

export default function Navbar({ toggleDark, isDark }) {
  const { t, language, toggleLanguage } = useLanguage();

  const links = [
    { to: "/", label: t("nav_home") },
    { to: "/proyectos", label: t("nav_projects") },
    { to: "/about", label: t("nav_about") },
    { to: "/contacto", label: t("nav_contact") },
  ];

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b-2 border-dashed border-outline-variant"
      style={{ backgroundColor: "color-mix(in srgb, var(--background) 85%, transparent)" }}
    >
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="material-symbols-outlined text-primary text-2xl">query_stats</span>
          <span className="font-headline italic text-lg text-primary hidden sm:inline">
            Lautaro Oyarzun
          </span>
        </NavLink>

        {/* Center links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `text-sm font-mono uppercase tracking-widest transition-all duration-200 pb-1 border-b-2 ${
                  isActive
                    ? "text-primary border-primary font-semibold"
                    : "text-on-surface-variant border-transparent hover:text-primary hover:border-primary/30"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right — dark mode + language + LinkedIn (identical button style) */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="w-9 h-9 flex items-center justify-center rounded-lg
                       border border-dashed border-[var(--outline-variant)] bg-transparent
                       hover:bg-[var(--surface-container)] transition-all duration-200"
          >
            <span className="material-symbols-outlined text-primary text-xl leading-none">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <button
            onClick={toggleLanguage}
            title="Switch language / Cambiar idioma"
            aria-label="Switch language / Cambiar idioma"
            className="w-9 h-9 flex items-center justify-center rounded-lg
                       border border-dashed border-[var(--outline-variant)] bg-transparent
                       hover:bg-[var(--surface-container)] transition-all duration-200"
          >
            <span
              className="text-primary text-xs font-bold uppercase tracking-widest leading-none"
              style={{ fontFamily: '"DM Mono", monospace' }}
            >
              {language === "en" ? "ES" : "EN"}
            </span>
          </button>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 flex items-center justify-center rounded-lg
                       border border-dashed border-[var(--outline-variant)] bg-transparent
                       hover:bg-[var(--surface-container)] transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="var(--primary)" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </nav>
    </header>
  );
}
