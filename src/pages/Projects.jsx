/**
 * Projects — Full project catalog with category filters.
 *
 * ⭐ All content comes from PROJECTS_DATA in src/data/projects.js
 * ⚠️ Categories are auto-generated from projects.js — just add a new category string to any project
 */
import { useState, useMemo } from "react";
import { PROJECTS_DATA } from "../data/projects";
import { CATEGORY_KEYS } from "../data/translations";
import ProjectCard from "../components/ui/ProjectCard";
import FilterButton from "../components/ui/FilterButton";
import FadeInUp from "../components/animations/FadeInUp";
import { useLanguage } from "../context/LanguageContext";

const ALL_KEY = "__ALL__";

export default function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState(ALL_KEY);

  const categories = useMemo(
    () => [ALL_KEY, ...new Set(PROJECTS_DATA.map((p) => p.category))],
    []
  );

  const filtered =
    activeFilter === ALL_KEY
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  function labelFor(cat) {
    if (cat === ALL_KEY) return t("filter_all");
    const key = CATEGORY_KEYS[cat];
    return key ? t(key) : cat;
  }

  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-4 py-12">
      <FadeInUp>
        <p className="section-label mb-2">{t("projects_section_title")}</p>
        <h1 className="font-headline italic text-4xl md:text-5xl text-primary mb-2">
          {t("projects_page_title")}
        </h1>
        <p className="text-on-surface-variant max-w-xl mb-8">
          {t("projects_page_subtitle")}
        </p>
      </FadeInUp>

      {/* Filter buttons */}
      <FadeInUp delay={0.1}>
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <FilterButton
              key={cat}
              label={labelFor(cat)}
              active={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
            />
          ))}
        </div>
      </FadeInUp>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} variant="catalog" index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <span className="material-symbols-outlined text-5xl text-outline-variant">search_off</span>
          <p className="mt-4 text-on-surface-variant font-mono text-sm">
            —
          </p>
        </div>
      )}
    </div>
  );
}
