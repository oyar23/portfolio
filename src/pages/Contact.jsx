/**
 * Contact — Social / direct contact links only.
 *
 * ⭐ Form removed — no backend available.
 *    To re-add a form in the future, use EmailJS or Formspree (free tiers available)
 *    and restore the form fields here.
 *
 * ⚠️ Update email, LinkedIn and GitHub URLs in PERSONAL_INFO in src/data/projects.js
 */
import { PERSONAL_INFO } from "../data/projects";
import FadeInUp from "../components/animations/FadeInUp";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  const links = [
    {
      icon: "mail",
      label: t("contact_email"),
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      external: false,
    },
    {
      icon: "work",
      label: "LinkedIn",
      value: PERSONAL_INFO.linkedin.replace(/^https?:\/\//, ""),
      href: PERSONAL_INFO.linkedin,
      external: true,
    },
    {
      icon: "code",
      label: "GitHub",
      value: PERSONAL_INFO.github.replace(/^https?:\/\//, ""),
      href: PERSONAL_INFO.github,
      external: true,
    },
  ];

  return (
    <div className="animate-fade-in max-w-3xl mx-auto px-4 py-12">
      <FadeInUp>
        <p className="section-label mb-2">{t("contact_social_title")}</p>
        <h1 className="font-headline italic text-4xl md:text-5xl text-primary mb-2">
          {t("contact_title")}
        </h1>
        <p className="text-on-surface-variant max-w-xl mb-10">
          {t("contact_subtitle")}
        </p>
      </FadeInUp>

      <div className="flex flex-col gap-4">
        {links.map((link, i) => (
          <FadeInUp key={link.label} delay={0.1 + i * 0.05}>
            <a
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center gap-4 w-full rounded-xl border-2 border-dashed border-outline-variant
                         bg-surface-low p-5 corner-stitch transition-all duration-300
                         hover:scale-[1.01] hover:border-primary hover:shadow-md"
            >
              <span className="material-symbols-outlined text-primary text-3xl shrink-0">
                {link.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono uppercase tracking-widest text-on-surface-variant">
                  {link.label}
                </p>
                <p className="text-sm md:text-base text-on-surface truncate group-hover:text-primary transition-colors">
                  {link.value}
                </p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-all group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </FadeInUp>
        ))}
      </div>
    </div>
  );
}
