/**
 * SkillCard — Displays a single skill with icon and name.
 *
 * @param {object} skill - Skill object from SKILLS_DATA
 *   { name, icon, category }
 *
 * ⭐ Edit skills in SKILLS_DATA in src/data/projects.js
 */
import FadeInUp from "../animations/FadeInUp";

export default function SkillCard({ skill, index = 0 }) {
  return (
    <FadeInUp delay={index * 0.05}>
      <div
        className="flex items-center gap-3 rounded-lg border-2 border-dashed border-outline-variant
                    bg-surface-low px-4 py-3 transition-all duration-300 hover:scale-[1.02]
                    hover:shadow-md min-w-[180px] shrink-0"
      >
        <span className="material-symbols-outlined text-primary text-2xl">
          {skill.icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-on-surface truncate">{skill.name}</p>
        </div>
      </div>
    </FadeInUp>
  );
}
