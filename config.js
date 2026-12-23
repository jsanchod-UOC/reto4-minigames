/**
 * ============================================================================
 *  IRREGULAR VERBS ARCADE — SCHOOL CUSTOMISATION CONFIGURATION
 * ============================================================================
 *
 *  Edit ONLY this file whenever you move to a new school or want to update
 *  branding, labels, or technical counters across all pages.
 *
 *  If any text field is left empty (""), safe default values will be used.
 */

window.SCHOOL_CONFIG = {
  // Name of the school (used in browser tab titles and footer if needed)
  schoolName: "IES El Sulfato Atómico",

  // Subject or department label shown in the top badge (e.g. "English")
  subject: "English",

  // Optional level or subtitle shown beside the subject (e.g. "4th ESO")
  levelBadge: "2n ESO",

  // Footer text displayed at the bottom of the main menu (index.html)
  footerText: "© 2026 IES El Sulfato Atómico",

  // Set to true to show technical verb counters & upload helper links,
  // or false to keep the interface clean for students.
  showVerbCounts: true
};

/* ============================================================================
 *  AUTOMATIC DOM INJECTION (Do not edit below unless changing behaviour)
 * ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const defaults = {
    schoolName: "Irregular Verbs Arcade",
    subject: "Grammar Arcade",
    levelBadge: "CEFR A2 / B1",
    footerText: "Irregular Verbs Arcade • Built for interactive classrooms & self-study",
    showVerbCounts: true
  };

  const raw = window.SCHOOL_CONFIG || {};
  const config = {
    schoolName: (raw.schoolName && raw.schoolName.trim()) ? raw.schoolName.trim() : defaults.schoolName,
    subject: (raw.subject && raw.subject.trim()) ? raw.subject.trim() : defaults.subject,
    levelBadge: (raw.levelBadge && raw.levelBadge.trim()) ? raw.levelBadge.trim() : defaults.levelBadge,
    footerText: (raw.footerText && raw.footerText.trim()) ? raw.footerText.trim() : defaults.footerText,
    showVerbCounts: typeof raw.showVerbCounts === "boolean" ? raw.showVerbCounts : defaults.showVerbCounts
  };

  // 1. Inject text into elements with data-config="..."
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key in config && typeof config[key] === "string") {
      el.textContent = config[key];
    }
  });

  // 2. Append schoolName to the browser tab title if not already included
  if (config.schoolName && config.schoolName !== defaults.schoolName && !document.title.includes(config.schoolName)) {
    document.title = `${document.title} — ${config.schoolName}`;
  }

  // 3. Toggle technical verb counters and optional helper links
  const counterIds = [
    "hub-verb-badge",
    "top-source-indicator",
    "mole-pool-badge",
    "pool-indicator"
  ];

  if (!config.showVerbCounts) {
    counterIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.add("hidden");
      }
    });

    // Also hide elements marked with data-verb-count="true" (e.g. upload helper link)
    document.querySelectorAll("[data-verb-count='true']").forEach((el) => {
      el.classList.add("hidden");
    });
  }
});
