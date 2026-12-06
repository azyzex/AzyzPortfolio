import { ArrowUpRight } from "lucide-react";
import { type Person } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { assetPath } from "../utils/assets";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .replace(/[^A-Za-zÀ-ÿ]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

function Avatar({ person }: { person: Person }) {
  return person.image ? (
    <img
      className="contributor-avatar"
      src={assetPath(person.image)}
      alt=""
      loading="lazy"
      decoding="async"
    />
  ) : (
    <span className="contributor-avatar contributor-avatar--initials" aria-hidden="true">
      {initials(person.name)}
    </span>
  );
}

function joinNames(names: string[], and: string) {
  if (names.length < 2) {
    return names.join("");
  }
  return `${names.slice(0, -1).join(", ")} ${and} ${names[names.length - 1]}`;
}

/**
 * Overlapping avatars for places that are already a button or a link (the
 * archive card, the home work piece), so they are plain, non-interactive
 * pictures with the names in a tooltip and for screen readers.
 */
export function ContributorStack({ people }: { people?: Person[] }) {
  const { t, lang } = useLanguage();
  if (!people?.length) {
    return null;
  }
  const and = lang === "fr" ? "et" : "and";
  const full = t.archive.withPeople(joinNames(people.map((person) => person.name), and));
  const short = t.archive.withPeople(
    joinNames(people.map((person) => person.short ?? person.name.split(" ")[0]), and),
  );

  return (
    <span className="contributor-stack" title={full}>
      <span className="contributor-stack__faces" aria-hidden="true">
        {people.map((person) => (
          <Avatar key={person.name} person={person} />
        ))}
      </span>
      <span className="contributor-stack__label">{short}</span>
    </span>
  );
}

/** Avatar + name chips, each linking to the person's LinkedIn when known. */
export function ContributorList({ people, compact }: { people?: Person[]; compact?: boolean }) {
  const { t } = useLanguage();
  if (!people?.length) {
    return null;
  }

  return (
    <ul className={`contributor-list${compact ? " contributor-list--compact" : ""}`}>
      {people.map((person) => (
        <li key={person.name}>
          {person.linkedin ? (
            <a
              className="contributor-chip"
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={t.archive.linkedinOf(person.name)}
            >
              <Avatar person={person} />
              <span>{person.name}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="contributor-chip contributor-chip--plain">
              <Avatar person={person} />
              <span>{person.name}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
