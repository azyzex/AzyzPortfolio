import { useMemo } from "react";
import {
  course,
  footnotes,
  navItems,
  profile,
  projects,
  recommendations,
  type Footnote,
  type LinkItem,
  type Project,
  type Recommendation,
} from "../data/portfolio";
import { courseFr, footnotesFr, linkLabelsFr, profileFr, projectsFr, tagsFr } from "./content.fr";
import { type Lang, useLanguage } from "./language";

// ---------- dates ---------------------------------------------------------

const monthsFr: Record<string, [short: string, long: string]> = {
  Jan: ["janv.", "janvier"],
  Feb: ["févr.", "février"],
  Mar: ["mars", "mars"],
  Apr: ["avr.", "avril"],
  May: ["mai", "mai"],
  Jun: ["juin", "juin"],
  Jul: ["juil.", "juillet"],
  Aug: ["août", "août"],
  Sep: ["sept.", "septembre"],
  Oct: ["oct.", "octobre"],
  Nov: ["nov.", "novembre"],
  Dec: ["déc.", "décembre"],
};

/**
 * Translates the free-form dates used in portfolio.ts ("Aug 2026 - Sep 2026",
 * "2024 - Present", "Jun 26, 2026"). English strings pass through unchanged.
 */
export function localizeDate(date: string, lang: Lang): string {
  if (lang !== "fr" || !date) {
    return date;
  }
  return (
    date
      // "Jun 26, 2026" -> "26 juin 2026"
      .replace(/\b([A-Z][a-z]{2}) (\d{1,2}), (\d{4})\b/g, (match, month: string, day: string, year: string) =>
        monthsFr[month] ? `${day} ${monthsFr[month][1]} ${year}` : match,
      )
      // "Aug 2026" -> "août 2026"
      .replace(/\b([A-Z][a-z]{2}) (\d{4})\b/g, (match, month: string, year: string) =>
        monthsFr[month] ? `${monthsFr[month][0]} ${year}` : match,
      )
      .replace(/\bPresent\b/g, "aujourd'hui")
      .replace(/ - /g, " – ")
  );
}

// ---------- small lookups -------------------------------------------------

function localizeLink<T extends LinkItem>(link: T, lang: Lang): T {
  return lang === "fr" && linkLabelsFr[link.label] ? { ...link, label: linkLabelsFr[link.label] } : link;
}

export function localizeTag(tag: string, lang: Lang): string {
  return lang === "fr" ? (tagsFr[tag] ?? tag) : tag;
}

// ---------- records -------------------------------------------------------

function localizeProject(project: Project, lang: Lang): Project {
  const fr = lang === "fr" ? projectsFr[project.slug] : undefined;
  return {
    ...project,
    ...fr,
    date: localizeDate(project.date, lang),
    tech: project.tech.map((tag) => localizeTag(tag, lang)),
    links: project.links.map((link) => localizeLink(link, lang)),
  };
}

function localizeFootnote(footnote: Footnote, lang: Lang): Footnote {
  const fr = lang === "fr" ? footnotesFr[footnote.id] : undefined;
  return {
    ...footnote,
    ...fr,
    date: localizeDate(footnote.date, lang),
    tech: footnote.tech.map((tag) => localizeTag(tag, lang)),
    link: footnote.link ? localizeLink(footnote.link, lang) : undefined,
  };
}

function localizeRecommendation(recommendation: Recommendation, lang: Lang): Recommendation {
  // Quotes and job titles stay in the author's own words; only the date moves.
  return { ...recommendation, date: recommendation.date && localizeDate(recommendation.date, lang) };
}

// Nav labels come from ui.ts, keyed by where each link points.
const navKeys = {
  "#projects": "work",
  "#about": "about",
  "#skills": "skills",
  "#certificates": "proof",
  "#contact": "contact",
} as const;

/**
 * Everything a component shows from portfolio.ts, in the current language.
 * Components read content through this instead of importing portfolio.ts
 * directly, so a new field only needs translating here once.
 */
export function useContent() {
  const { lang, t } = useLanguage();

  return useMemo(() => {
    const fr = lang === "fr";
    return {
      profile: fr ? { ...profile, ...profileFr } : profile,
      navItems: navItems.map((item) => {
        const key = navKeys[item.href as keyof typeof navKeys];
        return key ? { ...item, label: t.nav[key] } : item;
      }),
      projects: projects.map((project) => localizeProject(project, lang)),
      footnotes: footnotes.map((footnote) => localizeFootnote(footnote, lang)),
      recommendations: recommendations.map((recommendation) => localizeRecommendation(recommendation, lang)),
      course: fr
        ? { ...course, ...courseFr, topics: course.topics.map((topic) => localizeTag(topic, lang)) }
        : course,
    };
  }, [lang, t]);
}

// ---------- missing-translation report (dev only) -------------------------

if (import.meta.env.DEV) {
  const missing = [
    ...projects.filter((project) => !projectsFr[project.slug]).map((project) => `project "${project.slug}"`),
    ...footnotes.filter((footnote) => !footnotesFr[footnote.id]).map((footnote) => `footnote "${footnote.id}"`),
  ];
  if (missing.length) {
    console.warn(
      `[i18n] No French text yet for ${missing.join(", ")}. These show in English on the French site; add them to src/i18n/content.fr.ts.`,
    );
  }
}
