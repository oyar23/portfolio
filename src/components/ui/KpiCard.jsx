/**
 * KpiCard — KPI metric card with delta arrow.
 *
 * @param {string} label - Metric label
 * @param {string} value - Metric value
 * @param {string} delta - Change string (e.g. "+12%")
 * @param {boolean} deltaUp - true = green arrow up, false = red arrow down
 *
 * ⭐ Edit KPI data in the project's kpis array in src/data/projects.js
 */
import FadeInUp from "../animations/FadeInUp";

export default function KpiCard({ label, value, delta, deltaUp, index = 0 }) {
  return (
    <FadeInUp delay={index * 0.1}>
      <div className="rounded-lg border-2 border-dashed border-outline-variant bg-surface-low p-4 corner-stitch">
        <p className="section-label mb-2">{label}</p>
        <p className="text-3xl font-bold text-primary font-headline italic">{value}</p>
        <div className="mt-2 flex items-center gap-1">
          <span
            className={`material-symbols-outlined text-sm ${
              deltaUp ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
            }`}
          >
            {deltaUp ? "arrow_upward" : "arrow_downward"}
          </span>
          <span
            className={`text-xs font-mono ${
              deltaUp ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
            }`}
          >
            {delta}
          </span>
        </div>
      </div>
    </FadeInUp>
  );
}
