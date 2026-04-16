/**
 * TimelineItem — Experience timeline entry.
 *
 * @param {object} entry - Experience object from EXPERIENCE_DATA
 *   { role, company, period, current, description, tags }
 *
 * ⭐ Edit experience entries in EXPERIENCE_DATA in src/data/projects.js
 */
import FadeInUp from "../animations/FadeInUp";

export default function TimelineItem({ entry, index = 0 }) {
  return (
    <FadeInUp delay={index * 0.15}>
      <div className="relative pl-8 pb-8 border-l-2 border-dashed border-outline-variant last:border-l-0 last:pb-0">
        {/* Dot */}
        <div
          className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-dashed ${
            entry.current
              ? "bg-primary border-primary"
              : "bg-surface-container border-outline-variant"
          }`}
        />

        {/* Content */}
        <div className="rounded-lg border-2 border-dashed border-outline-variant bg-surface-low p-4 corner-stitch">
          <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
            <div>
              <h3 className="font-headline text-lg italic text-primary">{entry.role}</h3>
              <p className="text-sm text-on-surface-variant">{entry.company}</p>
            </div>
            <span
              className={`text-xs font-mono uppercase tracking-widest px-2 py-1 rounded ${
                entry.current
                  ? "bg-secondary-container text-on-secondary-container"
                  : "bg-surface-highest text-on-surface-variant"
              }`}
            >
              {entry.period}
            </span>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-3">
            {entry.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded
                           bg-surface-highest text-on-surface-variant border border-dashed border-outline-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </FadeInUp>
  );
}
