/**
 * MobileNav — Fixed bottom navigation bar, only visible on mobile.
 *
 * ⚠️ Tabs match the routes in App.jsx. Active tab is set from current URL.
 */
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export default function MobileNav() {
  const { t } = useLanguage();

  const tabs = [
    { to: "/", icon: "home", label: t("nav_home") },
    { to: "/proyectos", icon: "work", label: t("nav_projects") },
    { to: "/about", icon: "person", label: t("nav_about") },
    { to: "/contacto", icon: "mail", label: t("nav_contact") },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t-2 border-dashed border-outline-variant bg-surface-container backdrop-blur-md">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-primary-container text-white ring-2 ring-dashed ring-outline-variant"
                  : "text-on-surface-variant"
              }`
            }
          >
            <span className="material-symbols-outlined text-xl">{tab.icon}</span>
            <span className="text-[10px] font-mono uppercase tracking-widest">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
