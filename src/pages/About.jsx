/**
 * About — About me page with skills grid and experience timeline.
 *
 * ⚠️ Edit all content in src/data/projects.js — PERSONAL_INFO, SKILLS_DATA, EXPERIENCE_DATA
 */
import { useMemo } from "react";
import { PERSONAL_INFO, SKILLS_DATA, EXPERIENCE_DATA } from "../data/projects";
import SkillCard from "../components/ui/SkillCard";
import FadeInUp from "../components/animations/FadeInUp";
import { useLanguage } from "../context/LanguageContext";
import ProfilePhoto from "../data/img/Lautaro.jpg";

export default function About() {
  const { t, language } = useLanguage();
  const skillsByCategory = useMemo(() => {
    const grouped = {};
    SKILLS_DATA.forEach((skill) => {
      if (!grouped[skill.category]) grouped[skill.category] = [];
      grouped[skill.category].push(skill);
    });
    return grouped;
  }, []);

  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-4 py-12">
      {/* ===== HERO ===== */}
      <section className="flex flex-col md:flex-row items-start gap-8 mb-16">
        <FadeInUp>
          {/* Profile photo */}
          <div className="w-32 h-32 rounded-full border-2 border-dashed border-outline-variant shrink-0">
            <img
              src={ProfilePhoto}
              alt={PERSONAL_INFO.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </FadeInUp>

        <div>
          <FadeInUp delay={0.1}>
            <p className="section-label mb-2">{PERSONAL_INFO.location}</p>
            <h1 className="font-headline italic text-4xl md:text-5xl text-primary mb-1">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-lg text-secondary font-mono">{t("about_role")}</p>
          </FadeInUp>
          <FadeInUp delay={0.2}>
            <div className="mt-4 pl-6 border-l-2 border-dashed border-outline-variant max-w-2xl">
              <p className="text-on-surface-variant leading-relaxed whitespace-pre-line">
                {t("about_bio")}
              </p>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-headline italic text-3xl text-primary mb-4">{language==="es"?"Experiencia profesional":"Experience"}</h2>
        {EXPERIENCE_DATA.map(job=><article className="border-t border-outline-variant py-4 grid md:grid-cols-[180px_1fr] gap-2" key={job.company}>
          <span className="section-label">{job.period}{job.current && (language==="es"?" – Actualidad":" – Present")}</span>
          <div><h3 className="font-bold text-primary">{job[language]} · {job.company}</h3>
          <p className="mt-1">{job.detail[language==="es"?0:1]}</p></div>
        </article>)}
      </section>
      <section className="mb-16">
        <FadeInUp>
          <p className="section-label mb-1">{t("about_title")}</p>
          <h2 className="font-headline italic text-3xl text-primary mb-6">{t("about_skills_title")}</h2>
        </FadeInUp>

        {Object.entries(skillsByCategory).map(([category, skills]) => (
          <div key={category} className="mb-6">
            <FadeInUp>
              <p className="section-label mb-3">{category}</p>
            </FadeInUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {skills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ===== CV DOWNLOAD / VIEW =====
         ⭐ TO ADD YOUR CV:
            1. Create a folder: public/cv/
            2. Place your PDF file there named: lautaro-oyarzun-cv.pdf
            3. The buttons will automatically link to it
            4. To change the filename, update the href in this component */}
      <section>
        <FadeInUp>
          <p className="section-label mb-1">{t("about_cv_title")}</p>
          <h2 className="font-headline italic text-3xl text-primary mb-8">{t("about_cv_title")}</h2>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="relative max-w-2xl rounded-xl border-2 border-dashed border-outline-variant bg-surface-low p-8">
            {/* Stitched corner motif */}
            <span className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-primary" />
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary" />
            <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 rounded-full bg-primary" />
            <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-primary" />

            <div className="flex items-start gap-4 mb-6">
              <span className="material-symbols-outlined text-primary text-4xl">description</span>
              <div>
                <p className="font-headline italic text-xl text-primary mb-1">{t("about_cv_title")}</p>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {t("about_cv_subtitle")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/cv/lautaro-oyarzun-cv.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-white
                           font-mono text-sm uppercase tracking-widest border-2 border-dashed border-primary-container
                           transition-all duration-200 hover:brightness-110 hover:scale-105"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                {t("about_cv_download")}
              </a>
              <a
                href="/cv/lautaro-oyarzun-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-low text-on-surface
                           font-mono text-sm uppercase tracking-widest border-2 border-dashed border-outline-variant
                           transition-all duration-200 hover:border-primary hover:scale-105"
              >
                <span className="material-symbols-outlined text-lg">open_in_new</span>
                {t("about_cv_view")}
              </a>
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  );
}
