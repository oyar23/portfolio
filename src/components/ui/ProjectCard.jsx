/**
 * ProjectCard — Reusable card used in Home + Projects page.
 *
 * @param {object} project - Project object from PROJECTS_DATA
 * @param {"home"|"catalog"} variant - "home" = larger card, "catalog" = compact
 *
 * ⚠️ This card auto-renders for every project in PROJECTS_DATA — no changes needed here.
 * ⭐ Edit project data in src/data/projects.js
 */
import { Link } from "react-router-dom";
import FadeInUp from "../animations/FadeInUp";
import { useLanguage } from "../../context/LanguageContext";

export default function ProjectCard({ project, variant = "catalog", index = 0 }) {
  const { t } = useLanguage();
  const isHome = variant === "home";

  // ⭐ Demo/concept projects store their text as translation keys
  //    (titleKey/subtitleKey) instead of plain strings, so the
  //    language toggle covers them — see src/data/translations.js
  const title = project.titleKey ? t(project.titleKey) : project.title;
  const subtitle = project.subtitleKey ? t(project.subtitleKey) : project.subtitle;

  return (
    <FadeInUp delay={index * 0.1}>
      <Link
        to={`/proyectos/${project.id}`}
        className="group block rounded-lg border-2 border-dashed border-outline-variant
                   bg-surface-low overflow-hidden corner-stitch
                   transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
      >
        {/* Gradient placeholder */}
        <div
          className="stitched-inner relative overflow-hidden"
          style={{ height: isHome ? "200px" : "160px" }}
        >
          <div
            className="w-full h-full"
            style={{
              background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
            }}
          />
          <div className="stitch-overlay rounded-none" />
          <div className="absolute top-3 left-3">
            <span className="inline-block px-2 py-1 rounded text-xs font-mono uppercase tracking-widest bg-background/80 text-on-surface-variant backdrop-blur-sm">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="section-label mb-1">{project.date}</p>
          <h3 className="font-headline text-xl italic text-primary mb-1 group-hover:underline">
            {title}
          </h3>
          <p
            className={`text-sm text-on-surface-variant leading-relaxed ${
              isHome ? "" : "line-clamp-2"
            }`}
          >
            {subtitle}
          </p>
          <div className="mt-3 flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-secondary">
            {t("project_cta")}
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </div>
        </div>
      </Link>
    </FadeInUp>
  );
}
