/**
 * ProjectDetail — Individual project page with KPI dashboard.
 * Reads project id from URL params and renders the full project view.
 *
 * ⭐ To add charts: add objects to the charts array in projects.js for this project
 * ⭐ All data comes from PROJECTS_DATA in src/data/projects.js
 */
import { useParams, Link } from "react-router-dom";
import { PROJECTS_DATA } from "../data/projects";
import KpiCard from "../components/ui/KpiCard";
import ChartRenderer from "../components/ui/ChartRenderer";
import FadeInUp from "../components/animations/FadeInUp";
import { useLanguage } from "../context/LanguageContext";

export default function ProjectDetail() {
  const { t } = useLanguage();
  const { id } = useParams();
  const projectIndex = PROJECTS_DATA.findIndex((p) => p.id === id);
  const project = PROJECTS_DATA[projectIndex];

  if (!project) {
    return (
      <div className="animate-fade-in max-w-6xl mx-auto px-4 py-20 text-center">
        <span className="material-symbols-outlined text-6xl text-outline-variant">
          error_outline
        </span>
        <h1 className="font-headline italic text-3xl text-primary mt-4">—</h1>
        <Link
          to="/proyectos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-white
                     font-mono text-sm uppercase tracking-widest transition-all hover:brightness-110 mt-6"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          {t("back_button")}
        </Link>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? PROJECTS_DATA[projectIndex - 1] : null;
  const nextProject = projectIndex < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[projectIndex + 1] : null;

  return (
    <div className="animate-fade-in">
      {/* ===== BACK + BREADCRUMB ===== */}
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <FadeInUp>
          <div className="flex items-center gap-2 text-sm font-mono text-on-surface-variant">
            <Link
              to="/proyectos"
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              {t("nav_projects")}
            </Link>
            <span>/</span>
            <span className="text-primary">{project.title}</span>
          </div>
        </FadeInUp>
      </div>

      {/* ===== HERO GRADIENT BANNER ===== */}
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <FadeInUp delay={0.1}>
          <div
            className="rounded-xl overflow-hidden relative h-48 md:h-64 stitched-inner"
            style={{
              background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
            }}
          >
            <div className="stitch-overlay rounded-xl" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 bg-gradient-to-t from-black/40 to-transparent">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="px-2 py-1 rounded text-xs font-mono uppercase tracking-widest bg-white/20 text-white backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="px-2 py-1 rounded text-xs font-mono uppercase tracking-widest bg-white/20 text-white backdrop-blur-sm">
                  {project.date}
                </span>
              </div>
              <h1 className="font-headline italic text-3xl md:text-5xl text-white">
                {project.title}
              </h1>
              <p className="text-white/80 mt-1 text-sm md:text-base">{project.subtitle}</p>
            </div>
          </div>
        </FadeInUp>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {/* ===== DESCRIPTION ===== */}
        <FadeInUp delay={0.2}>
          <div className="mt-8 pl-6 border-l-2 border-dashed border-outline-variant max-w-3xl">
            <p className="text-on-surface-variant leading-relaxed">{project.description}</p>
          </div>
        </FadeInUp>

        {/* ===== PROJECT LINKS ===== */}
        {(project.liveUrl || project.githubUrl) && (
          <FadeInUp delay={0.22}>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-white
                             font-mono text-xs uppercase tracking-widest border border-dashed border-primary-container
                             transition-all duration-200 hover:brightness-110 hover:scale-105"
                >
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                  {t("project_live_demo")}
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-low text-on-surface
                             font-mono text-xs uppercase tracking-widest border border-dashed border-outline-variant
                             transition-all duration-200 hover:border-primary hover:scale-105"
                >
                  <span className="material-symbols-outlined text-sm">code</span>
                  {t("project_repo")}
                </a>
              )}
            </div>
          </FadeInUp>
        )}

        {/* ===== KPI CARDS ===== */}
        {project.kpis?.length > 0 && (
          <section className="mt-10">
            <p className="section-label mb-4">{t("kpi_section_title")}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.kpis.map((kpi, i) => (
                <KpiCard key={kpi.label} {...kpi} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* ===== CHARTS DASHBOARD ===== */}
        {/* ⭐ To add charts: add objects to the charts array in projects.js for this project */}
        {project.charts?.length > 0 && (
          <section className="mt-10">
            <p className="section-label mb-4">{t("charts_section_title")}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.charts.map((chart, i) => (
                <ChartRenderer key={chart.title} chart={chart} index={i} />
              ))}
            </div>
          </section>
        )}
        {/* GALERIA DE IMAGENES */}
        {project.gallery?.length > 0 && (
          <FadeInUp delay={0.25}>
            <section className="mt-10">
              <p className="section-label mb-4 uppercase text-sm font-bold tracking-widest text-secondary">
                Vistas del Proyecto
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((imgUrl, index) => (
                  <div 
                    key={index} 
                    className="rounded-xl overflow-hidden border border-outline-variant shadow-lg bg-surface-container-low group aspect-video w-full"
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.title} - Vista ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </section>
          </FadeInUp>
        )}

        {/* ===== TECH STACK ===== */}
        {project.techStack?.length > 0 && (
          <FadeInUp delay={0.3}>
            <section className="mt-10">
              <p className="section-label mb-4">{t("tech_stack_title")}</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-widest
                               bg-secondary-container text-on-secondary-container border-2 border-dashed border-outline-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </FadeInUp>
        )}

        {/* ===== ACHIEVEMENTS ===== */}
        {project.achievements?.length > 0 && (
          <FadeInUp delay={0.4}>
            <section className="mt-10">
              <p className="section-label mb-4">{t("achievements_title")}</p>
              <ul className="space-y-3">
                {project.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-lg mt-0.5">
                      check_circle
                    </span>
                    <span className="text-on-surface-variant">{achievement}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeInUp>
        )}

        {/* ===== BOTTOM NAV ===== */}
        <div className="mt-16 pb-8 flex items-center justify-between border-t-2 border-dashed border-outline-variant pt-6">
          {prevProject ? (
            <Link
              to={`/proyectos/${prevProject.id}`}
              className="flex items-center gap-2 text-sm font-mono text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              {prevProject.title}
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link
              to={`/proyectos/${nextProject.id}`}
              className="flex items-center gap-2 text-sm font-mono text-on-surface-variant hover:text-primary transition-colors"
            >
              {nextProject.title}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}
