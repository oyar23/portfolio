/* =====================================================
   ⭐ THIS IS YOUR MAIN EDIT FILE
   Add new projects here — they will AUTOMATICALLY appear:
   ✅ On the Home page (projects grid section)
   ✅ On the Projects catalog page
   ✅ As their own route at /proyectos/:id
   ===================================================== */

/* ⚠️ NOTE FOR FUTURE PROJECTS:
   Available categories: "ETL Pipelines" | "Data Modeling" | "Visualization" | "Data Analytics"
   | "Risk Analytics" | "Data Engineering"
   "Machine Learning" is no longer a valid category — use "Data Analytics" instead
*/

/* -------------------------------------------------------------------------
   HIDDEN — template placeholder projects (fictional, fabricated KPIs/charts).
   Kept in code for reference only, deliberately excluded from PROJECTS_DATA
   so they don't render anywhere on the live site.

export const HIDDEN_TEMPLATE_PROJECTS = [
  {
    id: "indigo-pipeline",
    title: "The Indigo Pipeline",
    subtitle: "Real-time financial telemetry automation",
    category: "ETL Pipelines",
    date: "Q4 2023",
    featured: true,
    gradientFrom: "#000080",
    gradientTo: "#3239a3",
    description:
      "End-to-end pipeline orchestrating financial data ingestion from multiple REST APIs, transforming raw events through a medallion architecture, and landing clean tables in a warehouse for downstream analytics. Built for resilience with automatic retries, dead-letter queues, and comprehensive observability.",
    techStack: ["Python", "Apache Airflow", "PostgreSQL", "AWS S3"],
    achievements: [
      "Reduced pipeline latency by 40%",
      "Processed 2.4M daily records with 99.9% uptime",
      "Cut infrastructure costs by 18% through resource optimization",
    ],
    kpis: [
      { label: "Records/Day", value: "2.4M", delta: "+12%", deltaUp: true },
      { label: "Uptime", value: "99.9%", delta: "+0.3%", deltaUp: true },
      { label: "Latency (avg)", value: "142ms", delta: "-40%", deltaUp: true },
      { label: "Cost/Month", value: "$320", delta: "-18%", deltaUp: true },
    ],
    charts: [
      {
        type: "AreaChart",
        title: "Daily Records Processed",
        nameKey: "day",
        dataKey: "records",
        color: "#000080",
        data: [
          { day: "Mon", records: 2100000 },
          { day: "Tue", records: 2300000 },
          { day: "Wed", records: 2400000 },
          { day: "Thu", records: 2250000 },
          { day: "Fri", records: 2500000 },
          { day: "Sat", records: 1800000 },
          { day: "Sun", records: 1600000 },
        ],
      },
      {
        type: "BarChart",
        title: "Pipeline Runs by Status",
        nameKey: "status",
        dataKey: "count",
        color: "#56642b",
        data: [
          { status: "Success", count: 312 },
          { status: "Retry", count: 18 },
          { status: "Failed", count: 3 },
        ],
      },
    ],
  },
  {
    id: "churn-model",
    title: "Churn Prediction Model",
    subtitle: "ML-driven customer retention scoring",
    category: "Data Analytics",
    date: "Q1 2024",
    featured: true,
    gradientFrom: "#56642b",
    gradientTo: "#7a8c3e",
    description:
      "Gradient-boosted classification model predicting customer churn probability. Feature engineering from transactional, behavioral and support ticket data. Deployed as a REST API with real-time scoring and batch prediction capabilities.",
    techStack: ["Python", "scikit-learn", "XGBoost", "FastAPI", "Docker"],
    achievements: [
      "Achieved 0.91 AUC-ROC on holdout set",
      "Identified top 5 churn drivers for product team",
      "Reduced monthly churn rate by 8% via targeted campaigns",
    ],
    kpis: [
      { label: "AUC-ROC", value: "0.91", delta: "+0.06", deltaUp: true },
      { label: "Precision", value: "87%", delta: "+4%", deltaUp: true },
      { label: "Churn Reduction", value: "8%", delta: "-8%", deltaUp: true },
      { label: "Inference Time", value: "12ms", delta: "-60%", deltaUp: true },
    ],
    charts: [
      {
        type: "LineChart",
        title: "Model Performance Over Iterations",
        nameKey: "iteration",
        dataKey: "auc",
        color: "#56642b",
        data: [
          { iteration: "v1", auc: 0.78 },
          { iteration: "v2", auc: 0.82 },
          { iteration: "v3", auc: 0.85 },
          { iteration: "v4", auc: 0.88 },
          { iteration: "v5", auc: 0.91 },
        ],
      },
      {
        type: "PieChart",
        title: "Feature Importance Distribution",
        nameKey: "feature",
        dataKey: "importance",
        color: "#56642b",
        data: [
          { feature: "Recency", importance: 28 },
          { feature: "Frequency", importance: 22 },
          { feature: "Monetary", importance: 18 },
          { feature: "Support Tickets", importance: 17 },
          { feature: "Tenure", importance: 15 },
        ],
      },
    ],
  },
  {
    id: "exec-dashboard",
    title: "Executive Sales Dashboard",
    subtitle: "Real-time KPI monitoring for C-suite",
    category: "Visualization",
    date: "Q2 2024",
    featured: true,
    gradientFrom: "#3239a3",
    gradientTo: "#bfc2ff",
    description:
      "Interactive Tableau dashboard consolidating sales, marketing and operations metrics into a single executive view. Automated data refresh from Snowflake warehouse with row-level security for regional managers.",
    techStack: ["Tableau", "Snowflake", "dbt", "SQL"],
    achievements: [
      "Replaced 12 manual Excel reports with one live dashboard",
      "Cut weekly reporting time from 8 hours to zero",
      "Adopted by 45+ stakeholders across 4 departments",
    ],
    kpis: [
      { label: "Reports Replaced", value: "12", delta: "-100%", deltaUp: true },
      { label: "Time Saved/Week", value: "8h", delta: "+8h", deltaUp: true },
      { label: "Active Users", value: "45+", delta: "+120%", deltaUp: true },
      { label: "Data Freshness", value: "15min", delta: "-85%", deltaUp: true },
    ],
    charts: [
      {
        type: "BarChart",
        title: "Monthly Revenue by Region",
        nameKey: "region",
        dataKey: "revenue",
        color: "#3239a3",
        data: [
          { region: "AMBA", revenue: 4200000 },
          { region: "Centro", revenue: 2800000 },
          { region: "NOA", revenue: 1500000 },
          { region: "Patagonia", revenue: 1100000 },
        ],
      },
      {
        type: "AreaChart",
        title: "Dashboard Load Time (ms)",
        nameKey: "week",
        dataKey: "ms",
        color: "#000080",
        data: [
          { week: "W1", ms: 3200 },
          { week: "W2", ms: 2800 },
          { week: "W3", ms: 1900 },
          { week: "W4", ms: 1200 },
          { week: "W5", ms: 800 },
        ],
      },
    ],
  },
];
------------------------------------------------------------------------- */

export const PROJECTS_DATA = [
  {id:"marketing-analytics", category:"Marketing Analytics", featured:true, titleKey:"paid_title", subtitleKey:"paid_sub", gradientFrom:"#0d2541",gradientTo:"#075b57"},
  {id:"ecommerce", category:"Marketing Analytics", featured:true, titleKey:"eco_title", subtitleKey:"eco_sub", gradientFrom:"#502240",gradientTo:"#ae5941",
   objectiveKey:"eco_desc", techStack:["SQL","Python","LTV","CAC","Cohorts"]},
  // =====================================================
  // RISK & DATA ANALYTICS — demo/concept projects.
  // Not built yet: no kpis, no charts, no achievements, no date.
  // Text content lives in translations.js (titleKey/taglineKey/
  // objectiveKey/questionKey/deliverablesKey) so the language
  // toggle covers it, same as the rest of the site.
  // githubIsProfile: true → links to the GitHub profile, not a repo.
  // =====================================================
  {
    id: "credit-scoring",
    isDemo: true,
    category: "Risk Analytics",
    featured: false,
    gradientFrom: "#1b1f3b",
    gradientTo: "#4a55c9",
    titleKey: "proj_credit_title",
    subtitleKey: "proj_credit_tagline",
    objectiveKey: "proj_credit_objective",
    questionKey: "proj_credit_question",
    deliverablesKey: "proj_credit_deliverables",
    techStack: ["Python (Pandas, scikit-learn)", "SQL (PostgreSQL)", "Power BI"],
    githubUrl: "https://github.com/oyar23",
    githubIsProfile: true,
  },
  {
    id: "portfolio-vintages",
    isDemo: true,
    category: "Risk Analytics",
    featured: false,
    gradientFrom: "#2b2440",
    gradientTo: "#56507a",
    titleKey: "proj_vintages_title",
    subtitleKey: "proj_vintages_tagline",
    objectiveKey: "proj_vintages_objective",
    questionKey: "proj_vintages_question",
    deliverablesKey: "proj_vintages_deliverables",
    techStack: ["SQL", "Python", "Power BI / Looker Studio"],
    githubUrl: "https://github.com/oyar23",
    githubIsProfile: true,
  },
  {
    id: "risk-adjusted-profitability",
    isDemo: true,
    category: "Data Analytics",
    featured: false,
    gradientFrom: "#38431a",
    gradientTo: "#6f7f3a",
    titleKey: "proj_profit_title",
    subtitleKey: "proj_profit_tagline",
    objectiveKey: "proj_profit_objective",
    questionKey: "proj_profit_question",
    deliverablesKey: "proj_profit_deliverables",
    techStack: ["Python", "SQL", "Google Sheets", "Power BI"],
    githubUrl: "https://github.com/oyar23",
    githubIsProfile: true,
  },
  {
    id: "retail-sme-simulation",
    isDemo: true,
    category: "Data Engineering",
    featured: false,
    gradientFrom: "#101820",
    gradientTo: "#2c3e50",
    titleKey: "proj_retail_title",
    subtitleKey: "proj_retail_tagline",
    objectiveKey: "proj_retail_objective",
    questionKey: "proj_retail_question",
    deliverablesKey: "proj_retail_deliverables",
    techStack: ["Python (Pandas)", "SQL", "Excel", "Power BI (DAX)"],
    githubUrl: "https://github.com/oyar23",
    githubIsProfile: true,
  },
  {
    id: "accounts-receivable",
    isDemo: true,
    category: "Data Analytics",
    featured: false,
    gradientFrom: "#4a1942",
    gradientTo: "#7a3b6d",
    titleKey: "proj_receivables_title",
    subtitleKey: "proj_receivables_tagline",
    objectiveKey: "proj_receivables_objective",
    questionKey: "proj_receivables_question",
    deliverablesKey: "proj_receivables_deliverables",
    techStack: ["SQL", "Python", "Power BI"],
    githubUrl: "https://github.com/oyar23",
    githubIsProfile: true,
  },
  {
    id: "performance-etl",
    isDemo: true,
    category: "ETL Pipelines",
    featured: false,
    gradientFrom: "#0f2942",
    gradientTo: "#1f6f78",
    titleKey: "proj_perfetl_title",
    subtitleKey: "proj_perfetl_tagline",
    objectiveKey: "proj_perfetl_objective",
    questionKey: "proj_perfetl_question",
    deliverablesKey: "proj_perfetl_deliverables",
    techStack: ["Python", "SQL", "SQLite", "Supabase", "yfinance", "Alpha Vantage"],
    githubUrl: "https://github.com/oyar23",
    githubIsProfile: true,
  },

  // NEWS:
  {
    id: "flux-studio",
    title: "Flux Studio",
    subtitle: "Agencia de Diseño y Desarrollo Web",
    category: "Web Development", 
    date: "2023 - 2024",
    featured: false,
    image: "/flux-studio-preview.png", 
    liveUrl: "https://flux-studio-omega.vercel.app/",
    githubUrl: "https://github.com/oyar23/flux-studio",
    gradientFrom: "#0f172a", 
    gradientTo: "#334155",
    description: "Desarrollo de una landing page y plataforma web para Flux Studio, enfocada en una experiencia de usuario fluida, animaciones modernas y optimización extrema de rendimiento.",
    techStack: ["React", "Vercel", "CSS/Tailwind", "Web Design"],
    achievements: [
      "Puntuación perfecta de 100 en Google Lighthouse (Performance & Best Practices).",
      "Diseño responsive adaptado a múltiples resoluciones de pantalla.",
      "Despliegue continuo (CI/CD) integrado con GitHub y Vercel."
    ],
    // Para webs ELIMINAMOS kpis y charts
    //  AGREGAMOS la galería de fotos
    gallery: [
      "/images/Flux-studio-1.png"
    ]
  },
  {
    id: "nucleo-contable",
    title: "Núcleo Contable",
    subtitle: "Plataforma de gestión financiera",
    category: "Web Development",
    date: "2024",
    featured: false, // Puedes ponerlo en true si quieres que salga en el Home
    image: "/nucleo-contable-preview.png", // Reemplaza con la ruta de tu imagen
    liveUrl: "https://nucleo-contable.vercel.app/",
    githubUrl: "https://github.com/oyar23/Nucleo-contable",
    gradientFrom: "#064e3b", // Tonos verdes (financieros)
    gradientTo: "#10b981",
    description:
      "Aplicación web diseñada para simplificar y digitalizar la gestión contable. Interfaz intuitiva enfocada en la visualización rápida de estados financieros, facturación y control de ingresos/egresos.",
    techStack: ["React", "JavaScript", "Vercel", "UI/UX"],
    achievements: [
      "Creación de una interfaz de usuario limpia para datos financieros densos.",
      "Sistema de navegación optimizado para acceso rápido a herramientas contables.",
      "Arquitectura escalable para futuras integraciones de bases de datos."
    ],
    kpis: [
      { label: "Vistas Únicas", value: "3.2k", delta: "+25%", deltaUp: true },
      { label: "Interacciones", value: "12k", delta: "+10%", deltaUp: true },
      { label: "Tasa de Rebote", value: "22%", delta: "-5%", deltaUp: true }
    ],
    charts: [
      {
        type: "AreaChart",
        title: "Sesiones de Usuarios Activos (Simulado)",
        nameKey: "dia",
        dataKey: "sesiones",
        color: "#10b981",
        data: [
          { dia: "Lun", sesiones: 120 },
          { dia: "Mar", sesiones: 150 },
          { dia: "Mie", sesiones: 180 },
          { dia: "Jue", sesiones: 140 },
          { dia: "Vie", sesiones: 200 }
        ],
      }
    ]
  },
  {
    id: "futbol-analytics",
    subtitleKey: "football_summary",
    title: "Football Analytics Platform",
    subtitle: "Extracción y visualización interactiva de datos deportivos",
    category: "Data Web Apps", // ¡Nueva categoría para este tipo de proyectos!
    date: "2024",
    featured: true,
    image: "/futbol-analytics-preview.png", // Reemplaza con la ruta de tu imagen
    liveUrl: "https://oyar23.github.io/futbol-analytics/",
    githubUrl: "https://github.com/oyar23/futbol-analytics",
    gradientFrom: "#7f1d1d", // Tonos rojos/oscuros
    gradientTo: "#dc2626",
    description:
      "Aplicación web 'End-to-End' de análisis deportivo. Este proyecto realiza la extracción de datos estadísticos de partidos de fútbol y los expone a través de un dashboard interactivo en el navegador. Fusiona habilidades de Data Engineering (extracción y limpieza) con Frontend Analytics.",
    techStack: ["Web Scraping", "JavaScript", "GitHub Pages", "Data Visualization"],
    achievements: [
      "Automatización en la extracción de métricas clave de jugadores y equipos.",
      "Desarrollo de una interfaz interactiva sin necesidad de herramientas BI tradicionales.",
      "Procesamiento y limpieza de datos crudos para su renderizado en tiempo real en la web."
    ],
    kpis: [
      { label: "Partidos Analizados", value: "500+", delta: "Auto", deltaUp: true },
      { label: "Métricas/Jugador", value: "25", delta: "+5", deltaUp: true },
      { label: "Tiempo de Respuesta", value: "<1s", delta: "-200ms", deltaUp: true }
    ],
    charts: [
      {
        type: "PieChart",
        title: "Distribución de Goles por Zona (Ejemplo)",
        nameKey: "zona",
        dataKey: "goles",
        color: "#dc2626",
        data: [
          { zona: "Área Chica", goles: 45 },
          { zona: "Área Grande", goles: 35 },
          { zona: "Fuera del Área", goles: 20 }
        ],
      },
      {
        type: "BarChart",
        title: "Top Métricas Analizadas",
        nameKey: "metrica",
        dataKey: "valor",
        color: "#7f1d1d",
        data: [
          { metrica: "Goles", valor: 85 },
          { metrica: "Asistencias", valor: 60 },
          { metrica: "Pases Clave", valor: 45 },
          { metrica: "Recuperaciones", valor: 30 }
        ]
      }
    ],
    gallery: [
      "/images/futbol-analytics-1.png",
      "/images/futbol-analytics-2.png",
      "/images/futbol-analytics-3.png"
    ]
  },
  {
    id: "financial-etl",
    subtitleKey: "finance_summary",
    title: "Financial ETL & Valuation Dashboard",
    subtitle: "Pipeline de datos y dashboard interactivo de análisis fundamental",
    category: "ETL Pipelines",
    date: "Q2 2024",
    featured: true,
    gradientFrom: "#0d1b2a",
    gradientTo: "#415a77",
    description:
      "Una infraestructura de datos contenerizada y plataforma web diseñada para realizar la extracción, transformación, carga (ETL) y análisis fundamental de empresas cotizadas. Permite programar la recopilación de reportes anuales/trimestrales y precios históricos de acciones desde Yahoo Finance (yfinance), almacenar y modelar los datos en PostgreSQL de manera normalizada y presentarlos en un dashboard interactivo de grado profesional (ROE/ROA, Altman Z-Score, desgloses YoY y Análisis DuPont).",
    techStack: ["Python", "FastAPI", "PostgreSQL", "Docker", "React", "Recharts"],
    achievements: [
      "Diseño de un pipeline de datos contenerizado que orquesta la extracción diaria y alineación de datos financieros.",
      "Modelado de un esquema de base de datos PostgreSQL normalizado con políticas de eliminación en cascada.",
      "Desarrollo de una interfaz analítica profesional que separa gráficos visuales según su escala (%, ratio, absoluto $).",
      "Integración dinámica de cálculos de Análisis DuPont y puntajes Altman Z-Score."
    ],
    liveUrl: "https://finance-pipeline.netlify.app/",
    githubUrl: "https://github.com/oyar23/financial-etl",
    gallery: [
      "/images/financial-etl-2.png",
      "/images/financial-etl-1.png"
    ]
  }
];

/* -------------------------------------------------
   PERSONAL INFO — edit your details here
   ⚠️ role + bio text live in translations.js (about_role / about_bio)
      so they follow the language toggle like the rest of the site —
      not here, to avoid two conflicting sources of truth.
------------------------------------------------- */
export const PERSONAL_INFO = {
  name: "Lautaro Oyarzun",
  location: "Buenos Aires, Argentina",
  avatar: null,
  linkedin: "https://www.linkedin.com/in/oyarzunlautaro/",
  github: "https://github.com/oyar23",
  email: "devlautarooyarzun@gmail.com",
};

/* -------------------------------------------------
   SKILLS — add/remove skills here
   icon: Material Symbols Outlined icon name
------------------------------------------------- */
export const SKILLS_DATA = [
  {name:"Excel",icon:"table_chart",category:"BI"},
  {name:"DAX",icon:"functions",category:"BI"},
  {name:"Power Query",icon:"transform",category:"BI"},
  {name:"DuckDB",icon:"storage",category:"Data"},
  {name:"ROAS · CPC · CTR",icon:"ads_click",category:"Marketing"},
  {name:"LTV · CAC",icon:"group",category:"Marketing"},
  { name: "Python", icon: "code_blocks", category: "Languages" },
  { name: "SQL", icon: "database", category: "Languages" },
  { name: "Power BI", icon: "monitoring", category: "Visualization" },
  { name: "Looker Studio", icon: "insights", category: "Visualization" },
  { name: "Google Sheets", icon: "table", category: "Tools" },
  { name: "Apache Airflow", icon: "account_tree", category: "Orchestration" },
];

/* -------------------------------------------------
   EXPERIENCE — add/remove timeline entries here
   current: true = shows "Present" label
------------------------------------------------- */
export const EXPERIENCE_DATA = [
  {period:"2026", company:"Universidad Nacional de Río Cuarto", es:"Instructor de inteligencia artificial", en:"AI instructor", detail:["Dicté un curso práctico de IA generativa con ejemplos de aplicación.","Taught a hands-on course on generative AI."]},
  {period:"2025", company:"Freelance", current:true, es:"Analista de datos y programador", en:"Data analyst and developer", detail:["Integro fuentes, automatizo reportes y desarrollo tableros para detectar desvíos en los indicadores.","I combine data sources and automate reporting to spot changes in KPIs."]},
  {period:"2024", company:"Outlier", current:true, es:"Evaluación de modelos de IA", en:"AI model evaluation", detail:["Reviso respuestas de modelos de IA y verifico su calidad según los criterios de cada tarea.","I evaluate AI responses against task-specific quality standards."]}
];
