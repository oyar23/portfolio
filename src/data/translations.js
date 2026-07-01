export const translations = {
  en: {
    // NAVBAR
    nav_home: "HOME",
    nav_projects: "PROJECTS",
    nav_about: "ABOUT ME",
    nav_contact: "CONTACT",

    // HOME — FIXED in English only
    hero_label: "PORTFOLIO — DATA ENGINEER & ANALYST",
    hero_title: "Building the Flow,\nCrafting the Insight.",
    hero_subtitle:
      "Hybrid Data Engineer & Analyst. I design robust pipelines and weave complex datasets into high-impact visual stories.",
    hero_cta_projects: "VIEW PROJECTS",
    hero_cta_contact: "CONTACT",
    skills_section_title: "SKILLS",
    projects_section_title: "Recent Work",
    projects_see_all: "View all →",

    // PROJECTS PAGE
    projects_page_title: "The Project Catalog",
    projects_page_subtitle:
      "A curated collection of data architectures, woven with precision and technical rigor.",
    filter_all: "All",
    filter_etl: "ETL Pipelines",
    filter_modeling: "Data Modeling",
    filter_visualization: "Visualization",
    filter_analytics: "Data Analytics",
    project_cta: "View Project",
    complexity_label: "Complexity",

    // PROJECT DETAIL
    back_button: "← Projects",
    tech_stack_title: "Tech Stack",
    achievements_title: "Key Achievements",
    kpi_section_title: "KPI Dashboard",
    charts_section_title: "Analytics",
    prev_project: "← Previous Project",
    next_project: "Next Project →",
    project_live_demo: "Live Demo",
    project_repo: "Repository",

    // ABOUT PAGE
    about_title: "About Me",
    about_skills_title: "Core Skills",
    about_cv_title: "Curriculum Vitae",
    about_cv_subtitle: "Download or view my full resume",
    about_cv_download: "Download CV",
    about_cv_view: "View CV",

    // CONTACT PAGE
    /* ⭐ Form removed — no backend available.
       To re-add a form in the future, use EmailJS or Formspree (free tiers available)
       and restore the form fields here */
    contact_title: "Get in Touch",
    contact_subtitle: "Let's build something together.",
    contact_email: "Email",
    contact_social_title: "Find me on",
  },

  es: {
    // NAVBAR
    nav_home: "INICIO",
    nav_projects: "PROYECTOS",
    nav_about: "SOBRE MÍ",
    nav_contact: "CONTACTO",

    // HOME — FIXED in English
    hero_label: "PORTFOLIO — DATA ENGINEER & ANALYST",
    hero_title: "Building the Flow,\nCrafting the Insight.",
    hero_subtitle:
      "Hybrid Data Engineer & Analyst. I design robust pipelines and weave complex datasets into high-impact visual stories.",
    hero_cta_projects: "VER PROYECTOS",
    hero_cta_contact: "CONTACTO",
    skills_section_title: "HABILIDADES",
    projects_section_title: "Trabajos Recientes",
    projects_see_all: "Ver todos →",

    // PROJECTS PAGE
    projects_page_title: "El Catálogo de Proyectos",
    projects_page_subtitle:
      "Una colección de arquitecturas de datos construidas con precisión y rigor técnico.",
    filter_all: "Todos",
    filter_etl: "ETL Pipelines",
    filter_modeling: "Modelado de Datos",
    filter_visualization: "Visualización",
    filter_analytics: "Data Analytics",
    project_cta: "Ver Proyecto",
    complexity_label: "Complejidad",

    // PROJECT DETAIL
    back_button: "← Proyectos",
    tech_stack_title: "Stack Tecnológico",
    achievements_title: "Logros Clave",
    kpi_section_title: "Dashboard de KPIs",
    charts_section_title: "Análisis",
    prev_project: "← Proyecto Anterior",
    next_project: "Proyecto Siguiente →",
    project_live_demo: "Demo en Vivo",
    project_repo: "Repositorio",

    // ABOUT PAGE
    about_title: "Sobre Mí",
    about_skills_title: "Habilidades",
    about_cv_title: "Currículum Vitae",
    about_cv_subtitle: "Descargá o visualizá mi CV completo",
    about_cv_download: "Descargar CV",
    about_cv_view: "Ver CV",

    // CONTACT PAGE
    /* ⭐ Form removed — no backend available.
       To re-add a form in the future, use EmailJS or Formspree (free tiers available)
       and restore the form fields here */
    contact_title: "Hablemos",
    contact_subtitle: "Construyamos algo juntos.",
    contact_email: "Email",
    contact_social_title: "Encontrame en",
  },
};

/* ⭐ HOW TO ADD A NEW STRING:
   1. Add the key + English text under "en: {}"
   2. Add the same key + Spanish text under "es: {}"
   3. Use it in any component: const { t } = useLanguage(); then t("your_key")
*/

/* -------------------------------------------------
   CATEGORY → TRANSLATION KEY MAP
   Maps a project category string (stored in projects.js)
   to the translation key used for its filter label.
------------------------------------------------- */
export const CATEGORY_KEYS = {
  "ETL Pipelines": "filter_etl",
  "Data Modeling": "filter_modeling",
  "Visualization": "filter_visualization",
  "Data Analytics": "filter_analytics",
};
