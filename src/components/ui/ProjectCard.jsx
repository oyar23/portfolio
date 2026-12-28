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
  const { t, language } = useLanguage();
  const isHome = variant === "home";

  // ⭐ Demo/concept projects store their text as translation keys
  //    (titleKey/subtitleKey) instead of plain strings, so the
  //    language toggle covers them — see src/data/translations.js
  const title = project.titleKey ? t(project.titleKey) : project.title;
  const subtitle = project.subtitleKey ? t(project.subtitleKey) : project.subtitle;

  const es = language==="es";
  const covers = {

    ecommerce: ["21 %", es?"RETENCIÓN AL MES SIGUIENTE":"NEXT-MONTH RETENTION"]
  };
  const cover = covers[project.id];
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
          style={{ height: isHome ? "188px" : "170px" }}
        >
          <div
            className="w-full h-full"
            style={{
              background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
            }}
          />
          <div className="stitch-overlay rounded-none" />
          {project.id==="marketing-analytics" && <img src="/marketing/powerbi-1.png" className="absolute inset-0 w-full h-full object-cover object-center" alt="" />}
          {project.gallery?.[0] && <img src={project.gallery[0]} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />}
          {cover && <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white gap-4">
            <div><strong className="text-4xl lg:text-5xl">{cover[0]}</strong><div className="font-mono text-xs mt-2">{cover[1]}</div></div>
            <div className="grid grid-cols-10 gap-0.5 min-w-[78px] w-2/5" aria-hidden="true">{Array.from({length:100},(_,i)=><span key={i} className="rounded-full" style={{height:6, width:6, background:i<21?"#ffdc99":"#ffffff40"}}/>)}</div>
          </div>}
          <div className={project.id==="marketing-analytics"?"absolute bottom-2 right-2":"absolute top-3 left-3"}>
            <span className="inline-block px-2 py-1 rounded text-xs font-mono uppercase tracking-widest bg-background text-on-surface-variant backdrop-blur-sm">
              {project.isDemo && "DEMO · "}{project.category}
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
