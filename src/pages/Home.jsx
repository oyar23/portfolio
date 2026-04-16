/**
 * Home — Atelier page. Hero + Skills strip + Featured projects grid.
 *
 * ⭐ All content comes from src/data/projects.js
 * ⚠️ Add featured: true to any project in projects.js to show it here
 */
import { Link } from "react-router-dom";
import { PROJECTS_DATA, SKILLS_DATA, PERSONAL_INFO } from "../data/projects";
import ProjectCard from "../components/ui/ProjectCard";
import SkillCard from "../components/ui/SkillCard";
import FadeInUp from "../components/animations/FadeInUp";
import { useLanguage } from "../context/LanguageContext";
import ProfilePhoto from "../data/img/Lautaro.jpg";

export default function Home() {
  const { t } = useLanguage();
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);

  return (
    <div className="animate-fade-in">
      {/* ===== HERO ===== */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          {/* Photo — shows ABOVE text on mobile, RIGHT on desktop */}
          <FadeInUp delay={0.3}>
            <div className="order-first md:order-last flex justify-center md:justify-end">
              <div className="relative w-48 h-48 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <img
                  src={ProfilePhoto}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full rounded-xl object-cover object-top"
                />
                {/* Stitched dashed-border overlay */}
                <div className="pointer-events-none absolute inset-2 rounded-lg border-2 border-dashed border-outline-variant" />
                {/* Corner stitch decorative elements */}
                <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-primary" />
                <span className="pointer-events-none absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary" />
                <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-3 h-3 rounded-full bg-primary" />
                <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary" />
              </div>
            </div>
          </FadeInUp>

          {/* Text column */}
          <div>
            <FadeInUp>
              <p className="section-label mb-4">{t("hero_label")}</p>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <h1 className="font-headline italic text-5xl md:text-6xl lg:text-7xl text-primary leading-tight whitespace-pre-line">
                {t("hero_title")}
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <div className="mt-6 pl-6 border-l-2 border-dashed border-outline-variant max-w-xl">
                <p className="text-on-surface-variant leading-relaxed">
                  {t("hero_subtitle")}
                </p>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/proyectos"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-white
                             font-mono text-sm uppercase tracking-widest border-2 border-dashed border-primary-container
                             transition-all duration-200 hover:brightness-110 hover:scale-105"
                >
                  <span className="material-symbols-outlined text-lg">work</span>
                  {t("hero_cta_projects")}
                </Link>
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-low text-on-surface
                             font-mono text-sm uppercase tracking-widest border-2 border-dashed border-outline-variant
                             transition-all duration-200 hover:border-primary hover:scale-105"
                >
                  <span className="material-symbols-outlined text-lg">mail</span>
                  {t("hero_cta_contact")}
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ===== SKILLS STRIP ===== */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <FadeInUp>
          <p className="section-label mb-4">{t("skills_section_title")}</p>
        </FadeInUp>
        <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin">
          {SKILLS_DATA.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-end justify-between mb-6">
          <FadeInUp>
            <p className="section-label mb-1">{t("projects_section_title")}</p>
            <h2 className="font-headline italic text-3xl text-primary">Featured Projects</h2>
          </FadeInUp>
          <FadeInUp delay={0.1}>
            <Link
              to="/proyectos"
              className="text-sm font-mono uppercase tracking-widest text-secondary hover:text-primary transition-colors flex items-center gap-1"
            >
              {t("projects_see_all")}
            </Link>
          </FadeInUp>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} variant="home" index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
