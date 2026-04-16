/**
 * FilterButton — Category filter button for the Projects page.
 *
 * @param {string} label - Button text
 * @param {boolean} active - Whether this filter is currently selected
 * @param {function} onClick - Click handler
 *
 * ⚠️ Categories are auto-generated from PROJECTS_DATA — no changes needed here.
 */
export default function FilterButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest border-2 border-dashed
                  transition-all duration-200 hover:scale-105 ${
                    active
                      ? "bg-primary-container text-white border-primary-container"
                      : "bg-surface-low text-on-surface-variant border-outline-variant hover:border-primary"
                  }`}
    >
      {label}
    </button>
  );
}
