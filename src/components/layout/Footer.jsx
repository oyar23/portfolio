/**
 * Footer — Site footer with social links and copyright.
 *
 * ⭐ Update links in PERSONAL_INFO in src/data/projects.js
 */
import { PERSONAL_INFO } from "../../data/projects";

export default function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-outline-variant mt-20 pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">query_stats</span>
          <span className="font-headline italic text-sm text-primary">Lautaro Oyarzún<nav></nav></span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors text-sm font-mono"
          >
            GitHub
          </a>
          <span className="text-outline-variant">|</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-primary transition-colors text-sm font-mono"
          >
            LinkedIn
          </a>
          <span className="text-outline-variant">|</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-on-surface-variant hover:text-primary transition-colors text-sm font-mono"
          >
            Email
          </a>
        </div>

        <p className="text-xs text-on-surface-variant font-mono">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>
      </div>
    </footer>
  );
}
