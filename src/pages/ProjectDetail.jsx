import Marketing from "./Marketing";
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
  const { t, language } = useLanguage();
  const { id } = useParams();
  const projectIndex = PROJECTS_DATA.findIndex((p) => p.id === id);
  const project = PROJECTS_DATA[projectIndex];

  if (id === "marketing-analytics") return <Marketing />;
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

  // ⭐ Demo/concept projects store their text as translation keys
  //    (titleKey/subtitleKey/objectiveKey/...) instead of plain strings,
  //    so the language toggle covers them — see src/data/translations.js
  const localizedTitle = (p) => (p?.titleKey ? t(p.titleKey) : p?.title);
  const title = localizedTitle(project);
  const subtitle = project.subtitleKey ? t(project.subtitleKey) : project.subtitle;
  const description = project.objectiveKey ? t(project.objectiveKey) : project.description;
  const githubLabel = project.githubIsProfile ? t("project_github_profile") : t("project_repo");

  const linksBlock = (project.liveUrl || project.githubUrl) && (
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
            {githubLabel}
          </a>
        )}
      </div>
    </FadeInUp>
  );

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
            <span className="text-primary">{title}</span>
          </div>
        </FadeInUp>
      </div>

      {/* ===== HERO GRADIENT BANNER ===== */}
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <FadeInUp delay={0.1}>
          <div
            className="rounded-xl overflow-hidden relative min-h-80 md:min-h-64 stitched-inner"
            style={{
              background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
            }}
          >
            <div className="stitch-overlay rounded-xl" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 bg-gradient-to-t from-black/40 to-transparent">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="px-2 py-1 rounded text-xs font-mono uppercase tracking-widest bg-white/20 text-white backdrop-blur-sm">
                  {project.isDemo && "Demo · "}{project.category}
                </span>
                {project.date && (
                  <span className="px-2 py-1 rounded text-xs font-mono uppercase tracking-widest bg-white/20 text-white backdrop-blur-sm">
                    {project.date}
                  </span>
                )}
              </div>
              <h1 className="font-headline italic text-3xl md:text-5xl text-white">
                {title}
              </h1>
              <p className="text-white/80 mt-1 text-sm md:text-base">{subtitle}</p>
            </div>
          </div>
        </FadeInUp>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {id==="ecommerce" && <section className="my-8 grid gap-4 md:grid-cols-3">
          {[language==="es"?"5.878":"5,878","41","21 %"].map((v,i)=><div key={v} className="p-6 rounded-lg bg-surface-low"><strong className="text-3xl">{v}</strong><p>{(language==="es"?["Clientes","Países","Retención media al mes siguiente"]:["Customers","Countries","Average next-month retention"])[i]}</p></div>)}
          <p className="md:col-span-3">{language==="es"?"Agrupé las compras por cohorte. En promedio, el 21 % de los clientes volvió al mes siguiente. Propuse reforzar la comunicación poscompra.":"On average, 21% of customers returned the following month. I recommended improving follow-up messages."}</p>
        </section>}
        {/* ===== DESCRIPTION / OBJECTIVE ===== */}
        <FadeInUp delay={0.2}>
          <div className="mt-8 pl-6 border-l-2 border-dashed border-outline-variant max-w-3xl">
            <p className="text-on-surface-variant leading-relaxed">{description}</p>
          </div>
        </FadeInUp>

        {/* ===== PROJECT LINKS ===== */}
        {/* Demo/concept projects (isDemo) move this to the end, after the tech stack,
            following the Objective → Question → Deliverables → Stack → GitHub order. */}
        {!project.isDemo && linksBlock}

        {/* ===== KEY QUESTION (demo/concept projects) ===== */}
        {project.questionKey && (
          <FadeInUp delay={0.24}>
            <div className="mt-6 max-w-3xl rounded-lg border-2 border-dashed border-outline-variant bg-surface-low p-5 corner-stitch">
              <p className="section-label mb-2">{t("key_question_title")}</p>
              <p className="text-xl md:text-2xl font-headline italic text-primary">
                {t(project.questionKey)}
              </p>
            </div>
          </FadeInUp>
        )}

        {/* ===== DELIVERABLES (demo/concept projects) ===== */}
        {project.deliverablesKey && (
          <FadeInUp delay={0.26}>
            <section className="mt-10">
              <p className="section-label mb-4">{t("deliverables_title")}</p>
              <ul className="space-y-3">
                {t(project.deliverablesKey).map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-lg mt-0.5">
                      radio_button_unchecked
                    </span>
                    <span className="text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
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

        {/* ===== PROJECT LINKS (demo/concept projects — shown last, after Stack) ===== */}
        {project.isDemo && linksBlock}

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
              {localizedTitle(prevProject)}
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link
              to={`/proyectos/${nextProject.id}`}
              className="flex items-center gap-2 text-sm font-mono text-on-surface-variant hover:text-primary transition-colors"
            >
              {localizedTitle(nextProject)}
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
