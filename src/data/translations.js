export const translations = {
  en: {
    // NAVBAR
    nav_home: "HOME",
    nav_projects: "PROJECTS",
    nav_about: "ABOUT ME",
    nav_contact: "CONTACT",

    // HOME — hero_title is FIXED (same in both languages, it's the brand headline)
    hero_label: "Lautaro Oyarzun   /   Buenos Aires",
    hero_title: "Data Analyst &\nBusiness Intelligence",
    hero_subtitle: "I build end-to-end data solutions, from extraction and transformation to analysis and visualization. I combine data engineering, Business Intelligence, and artificial intelligence tools to automate processes, solve problems, and deliver business value.",
    hero_cta_projects: "VIEW PROJECTS",
    hero_cta_contact: "CONTACT",
    skills_section_title: "SKILLS",
    projects_section_title: "Recent Work",
    projects_see_all: "View all →",

    // PROJECTS PAGE
    projects_page_title: "The Project Catalog",
    projects_page_subtitle: "Customers, campaigns, finance and operations. Demo projects are labeled.",
    filter_all: "All",
    filter_etl: "ETL Pipelines",
    filter_modeling: "Data Modeling",
    filter_visualization: "Visualization",
    filter_analytics: "Data Analytics",
    filter_risk: "Risk Analytics",
    filter_dataeng: "Data Engineering",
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
    project_github_profile: "GitHub Profile",
    key_question_title: "The Question It Answers",
    deliverables_title: "What It Will Deliver",

    // ABOUT PAGE
    about_title: "About Me",
    about_role: "Data Analyst & BI",
    about_bio: "I'm Lautaro, a data analyst and developer based in Buenos Aires. As a freelancer, I build reports and automate manual work. My projects explore questions such as why customers return or how sales can grow while ad returns fall. I also taught generative AI at Universidad Nacional de Río Cuarto.",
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

    /* -------------------------------------------------
       PROJECT CONTENT — Risk & Data Analytics demo projects
       These 6 projects are not built yet: no KPIs, no charts,
       no dates. Content lives here (not in projects.js) to
       follow the same t()-based i18n used everywhere else.
    ------------------------------------------------- */
    proj_credit_title: "Credit Scoring & Portfolio Segmentation",
    proj_credit_tagline: "Behavioural scoring to decide who gets credit, and on what terms",
    proj_credit_objective:
      "Estimate the probability that a client falls into default over the next 6 to 12 months, and use that probability to split the portfolio into risk bands with different limit and approval policies. The project covers the full path: building the analytical base at client–operation–period level, engineering behavioural features, training and validating the model, and translating the output into a decision rule a business team can apply.",
    proj_credit_question: "Who do I lend to, how much, and under what conditions?",
    proj_credit_deliverables: [
      "Analytical base at client–operation–period level, integrating origination, payments and balances",
      "Behavioural features: payment recency and frequency, historical arrears, limit utilisation, balance trend",
      "Default probability model with validation via KS, ROC-AUC and confusion matrix",
      "Portfolio segmented into risk bands, with a proposed differentiated limit policy",
    ],

    proj_vintages_title: "Portfolio Monitoring: Vintages & Roll Rates",
    proj_vintages_tagline: "Spotting portfolio deterioration before it reaches the P&L",
    proj_vintages_objective:
      "Detect portfolio deterioration early and separate its cause. When total delinquency rises, it can be because new origination is of worse quality or because the existing book is degrading, and an overall average hides that difference. Vintage analysis splits the two, and transition matrices show where accounts are actually moving between arrears buckets.",
    proj_vintages_question: "Is my portfolio getting worse, and where exactly?",
    proj_vintages_deliverables: [
      "Vintage curves comparing origination performance month by month",
      "Transition matrices and roll rates across arrears buckets (0–30, 31–60, 61–90, 90+)",
      "Composition and concentration indicators by client segment, channel and region",
      "Executive dashboard with deviation alerts against targets",
    ],

    proj_profit_title: "Risk-Adjusted Profitability & Policy Simulation",
    proj_profit_tagline: "Turning risk into money, and policy changes into projected results",
    proj_profit_objective:
      "Translate risk into monetary terms. A segment with 8% delinquency can be more profitable than one with 3% if pricing compensates for it, and without this calculation that call gets made blind. The project computes expected loss by segment and builds a simulator to test how approval policy changes move volume, delinquency and result together.",
    proj_profit_question: "What do I actually earn per segment once expected loss is deducted?",
    proj_profit_deliverables: [
      "Expected loss (PD × LGD × EAD) and net margin after losses, by portfolio segment",
      "Simulator for approval cut-off changes, showing the trade-off between originated volume, projected delinquency and result",
      "Recommendation report with quantified impact, formatted for an executive audience",
    ],

    proj_retail_title: "Multichannel Retail SME Simulation",
    proj_retail_tagline: "A realistic messy dataset, from raw records to a financial report",
    proj_retail_objective:
      "Generate a realistic dataset of a multichannel retail company (physical store, marketplace, own e-commerce and social selling) over 24 months, with the imperfections of a real business: scattered sources, entry errors, inconsistent formats, and the Argentine tax context built in. On top of it, run the full cycle from raw data to decision. This dataset is also the foundation the credit and receivables projects are built on.",
    proj_retail_question: "How do you go from scattered spreadsheets to a report a business owner can run on?",
    proj_retail_deliverables: [
      "Data generation in Python with a controlled catalogue of realistic errors",
      "Cleaning, normalisation and quality control processes over fragmented sources",
      "Power BI report: executive KPI summary, hierarchical P&L built in DAX, and 12-month liquidity and working capital view",
      "Metrics: revenue, gross margin, EBITDA, net margin, cash flow and break-even, with year-on-year variation",
    ],

    proj_receivables_title: "Accounts Receivable & Collections",
    proj_receivables_tagline: "Deciding who to chase first, by economic impact rather than by age of debt",
    proj_receivables_objective:
      "Manage the working capital locked up in clients who pay late, separating the delays that are operational noise from the ones that signal a write-off ahead. It applies credit portfolio logic to commercial credit: ageing, payment behaviour, arrears and bad debt provisioning.",
    proj_receivables_question: "Which client do I chase first?",
    proj_receivables_deliverables: [
      "Accounts receivable ageing and days sales outstanding (DSO) tracking",
      "Detection of clients with recurring late-payment patterns",
      "Collection prioritisation ranked by economic impact",
      "Bad debt estimate and its effect on margin and projected cash flow",
    ],

    proj_perfetl_title: "Performance ETL & Momentum Analysis",
    proj_perfetl_tagline: "Automated ingestion and analytical tables over large historical volumes",
    proj_perfetl_objective:
      "Consolidate and keep updated large volumes of historical data coming from several external sources, and build analytical tables ready for downstream analysis. The focus is on the engineering side: reliable ingestion, consistency across sources, and metrics computed in SQL rather than recalculated by hand each time.",
    proj_perfetl_question: "How do you keep a data source reliable and up to date without touching it manually?",
    proj_perfetl_deliverables: [
      "ETL pipelines consolidating and refreshing historical data from multiple sources",
      "Trend, return, volatility and momentum metrics implemented in SQL",
      "Analytical tables (daily_prices, financial_statements) ready for monitoring and dashboards",
    ],
    finance_summary: "A pipeline and interactive dashboard for comparing company fundamentals.",
    football_summary: "How do players compare with peers in the same position?",
    featured: "Selected projects",
    paid_title: "Why did return on ad spend fall?",
    paid_sub: "39 ad groups and a second study of 120,000 impressions.",
    eco_title: "Customer retention in e-commerce",
    eco_sub: "How many customers return the month after their first purchase?",
    eco_desc: "I analyzed over 805,000 sales records from 5,878 customers across 41 countries. I grouped customers by first purchase month and calculated LTV and churn. Acquisition costs were simulated.",
  },

  es: {
    // NAVBAR
    nav_home: "INICIO",
    nav_projects: "PROYECTOS",
    nav_about: "SOBRE MÍ",
    nav_contact: "CONTACTO",

    // HOME — hero_title es FIJO (igual en los dos idiomas, es el título de marca)
    hero_label: "Lautaro Oyarzun   /   Buenos Aires",
    hero_title: "Data Analyst &\nBusiness Intelligence",
    hero_subtitle: "Desarrollo soluciones de datos de punta a punta, desde la extracción y transformación hasta el análisis y la visualización. Combino herramientas de ingeniería de datos, Business Intelligence e inteligencia artificial para automatizar procesos, resolver problemas y generar valor para el negocio.",
    hero_cta_projects: "VER PROYECTOS",
    hero_cta_contact: "CONTACTO",
    skills_section_title: "HABILIDADES",
    projects_section_title: "Trabajos Recientes",
    projects_see_all: "Ver todos →",

    // PROJECTS PAGE
    projects_page_title: "El Catálogo de Proyectos",
    projects_page_subtitle: "Análisis de clientes, campañas, finanzas y operaciones. Las demos están identificadas en cada tarjeta.",
    filter_all: "Todos",
    filter_etl: "ETL Pipelines",
    filter_modeling: "Modelado de Datos",
    filter_visualization: "Visualización",
    filter_analytics: "Data Analytics",
    filter_risk: "Análisis de Riesgo",
    filter_dataeng: "Ingeniería de Datos",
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
    project_github_profile: "Perfil de GitHub",
    key_question_title: "La Pregunta que Responde",
    deliverables_title: "Qué Va a Entregar",

    // ABOUT PAGE
    about_title: "Sobre Mí",
    about_role: "Analista de Datos & BI",
    about_bio: "Soy Lautaro, analista de datos y programador en Buenos Aires. Como freelance, preparo reportes y automatizo tareas que antes se hacían a mano. En mis proyectos investigo preguntas concretas, desde cuántos clientes vuelven a comprar hasta por qué una campaña vende más y rinde menos.\n\nTambién dicté un curso de IA generativa en la Universidad Nacional de Río Cuarto.",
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

    /* -------------------------------------------------
       CONTENIDO DE PROYECTOS — proyectos demo de Riesgo y Data Analytics
       Estos 6 proyectos todavía no están construidos: sin KPIs,
       sin gráficos, sin fechas. El contenido vive acá (no en
       projects.js) para seguir el mismo mecanismo de i18n con
       t() que se usa en el resto del sitio.
    ------------------------------------------------- */
    proj_credit_title: "Scoring de Riesgo y Segmentación de Cartera",
    proj_credit_tagline: "Scoring de comportamiento para decidir a quién se le presta y en qué condiciones",
    proj_credit_objective:
      "Estimar la probabilidad de que un cliente entre en mora en los próximos 6 a 12 meses, y usar esa probabilidad para dividir la cartera en franjas de riesgo con políticas distintas de límite y aprobación. El proyecto cubre el camino completo: construir la base analítica a nivel cliente–operación–período, generar las variables de comportamiento, entrenar y validar el modelo, y traducir la salida en una regla de decisión que un área de negocio pueda aplicar.",
    proj_credit_question: "¿A quién le presto, cuánto, y con qué condiciones?",
    proj_credit_deliverables: [
      "Base analítica a nivel cliente–operación–período, integrando originación, pagos y saldos",
      "Variables de comportamiento: recencia y frecuencia de pago, atrasos históricos, utilización del límite, evolución del saldo",
      "Modelo de probabilidad de incumplimiento validado con KS, ROC-AUC y matriz de confusión",
      "Cartera segmentada en franjas de riesgo, con propuesta de política diferenciada de límites",
    ],

    proj_vintages_title: "Monitoreo de Cartera: Cosechas y Roll Rates",
    proj_vintages_tagline: "Detectar el deterioro de la cartera antes de que llegue al resultado",
    proj_vintages_objective:
      "Detectar el deterioro de la cartera de forma temprana y separar su causa. Cuando la mora total sube, puede ser porque la originación nueva es de peor calidad o porque la cartera existente se está degradando, y un promedio general esconde esa diferencia. El análisis de cosechas distingue ambos casos, y las matrices de transición muestran hacia dónde se mueven realmente las cuentas entre tramos de mora.",
    proj_vintages_question: "¿Mi cartera está empeorando, y por dónde exactamente?",
    proj_vintages_deliverables: [
      "Curvas de cosechas que comparan el desempeño de la originación mes a mes",
      "Matrices de transición y roll rates entre tramos de mora (0–30, 31–60, 61–90, +90)",
      "Indicadores de composición y concentración por segmento de cliente, canal y zona",
      "Tablero ejecutivo con alertas de desvío respecto de los objetivos",
    ],

    proj_profit_title: "Rentabilidad Ajustada por Riesgo y Simulación de Políticas",
    proj_profit_tagline: "Traducir el riesgo a plata, y los cambios de política a resultado proyectado",
    proj_profit_objective:
      "Traducir el riesgo a términos monetarios. Un segmento con 8% de mora puede ser más rentable que uno con 3% si la tasa lo compensa, y sin este cálculo esa decisión se toma a ciegas. El proyecto calcula la pérdida esperada por segmento y arma un simulador para probar cómo los cambios en la política de aprobación mueven en conjunto el volumen, la mora y el resultado.",
    proj_profit_question: "¿Cuánto gano realmente por segmento una vez descontada la pérdida esperada?",
    proj_profit_deliverables: [
      "Pérdida esperada (PD × LGD × EAD) y margen neto de pérdidas por segmento de cartera",
      "Simulador de cambios en el punto de corte de aprobación, mostrando el trade-off entre volumen originado, mora proyectada y resultado",
      "Reporte de recomendaciones con impacto cuantificado, en formato para audiencia ejecutiva",
    ],

    proj_retail_title: "Simulación de PyME Retail Multicanal",
    proj_retail_tagline: "Un dataset realista y sucio, desde el registro crudo hasta el reporte financiero",
    proj_retail_objective:
      "Generar un dataset realista de una empresa de retail multicanal (local, marketplace, e-commerce propio y redes) a lo largo de 24 meses, con las imperfecciones de un negocio real: fuentes dispersas, errores de carga, formatos inconsistentes y el contexto fiscal argentino incorporado. Sobre él, recorrer el ciclo completo del dato crudo a la decisión. Este dataset es además la base sobre la que se construyen los proyectos de crédito y cobranzas.",
    proj_retail_question: "¿Cómo se pasa de planillas dispersas a un reporte con el que se puede manejar una empresa?",
    proj_retail_deliverables: [
      "Generación de datos en Python con un catálogo controlado de errores realistas",
      "Procesos de limpieza, normalización y control de calidad sobre fuentes fragmentadas",
      "Reporte en Power BI: resumen ejecutivo de KPIs, estado de resultados jerárquico en DAX y vista de liquidez y capital de trabajo a 12 meses",
      "Métricas: ingresos, margen bruto, EBITDA, margen neto, flujo de caja y punto de equilibrio, con variación interanual",
    ],

    proj_receivables_title: "Cuentas por Cobrar y Cobranzas",
    proj_receivables_tagline: "Decidir a quién reclamar primero, por impacto económico y no por antigüedad de la deuda",
    proj_receivables_objective:
      "Gestionar el capital de trabajo inmovilizado en clientes que pagan tarde, separando los atrasos que son ruido operativo de los que anticipan un incobrable. Aplica la lógica de cartera crediticia al crédito comercial: aging, comportamiento de pago, mora y previsión de incobrables.",
    proj_receivables_question: "¿A qué cliente le reclamo primero?",
    proj_receivables_deliverables: [
      "Aging de cuentas por cobrar y seguimiento de días de cobro (DSO)",
      "Detección de clientes con patrones de atraso recurrente",
      "Priorización de la gestión de cobranza por impacto económico",
      "Estimación de incobrables y su efecto sobre el margen y el flujo de caja proyectado",
    ],

    proj_perfetl_title: "ETL de Performance y Análisis de Momentum",
    proj_perfetl_tagline: "Ingesta automatizada y tablas analíticas sobre grandes volúmenes históricos",
    proj_perfetl_objective:
      "Consolidar y mantener actualizados grandes volúmenes de datos históricos provenientes de varias fuentes externas, y construir tablas analíticas listas para el análisis posterior. El foco está en la parte de ingeniería: ingesta confiable, consistencia entre fuentes y métricas calculadas en SQL en lugar de recalculadas a mano cada vez.",
    proj_perfetl_question: "¿Cómo se mantiene una fuente de datos confiable y actualizada sin tocarla a mano?",
    proj_perfetl_deliverables: [
      "Pipelines ETL que consolidan y actualizan datos históricos desde múltiples fuentes",
      "Métricas de tendencia, retornos, volatilidad y momentum implementadas en SQL",
      "Tablas analíticas (daily_prices, financial_statements) listas para monitoreo y tableros",
    ],
    finance_summary: "Un pipeline y un tablero para comparar indicadores financieros de empresas.",
    football_summary: "¿Cómo se compara cada jugador con otros de su posición?",
    featured: "Proyectos destacados",
    paid_title: "¿Por qué cayó el retorno publicitario?",
    paid_sub: "39 grupos de anuncios y un segundo estudio de 120.000 impresiones.",
    eco_title: "Retención en e-commerce",
    eco_sub: "¿Cuántos clientes vuelven al mes siguiente de su primera compra?",
    eco_desc: "Analicé más de 805.000 registros de ventas de 5.878 clientes en 41 países. Agrupé a los clientes por mes de primera compra y calculé LTV y churn. El costo de adquisición fue simulado.",
  },
};

/* ⭐ HOW TO ADD A NEW STRING:
   1. Add the key + English text under "en: {}"
   2. Add the same key + Spanish text under "es: {}"
   3. Use it in any component: const { t } = useLanguage(); then t("your_key")
   ⭐ Values can be arrays too (e.g. bullet lists) — t() is a plain key lookup,
      it doesn't care about the value's shape.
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
  "Risk Analytics": "filter_risk",
  "Data Engineering": "filter_dataeng",
};
