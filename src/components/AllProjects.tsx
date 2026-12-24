import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Network,
  Play,
  X,
} from "lucide-react";
import { AnimatePresence, m as motion } from "framer-motion";
import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { type Project } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { useContent } from "../i18n/useContent";
import { assetPath } from "../utils/assets";
import { fadeUp, softScale, spring, staggerContainer } from "../utils/motion";
import { readProjectSlug, routes } from "../utils/router";
import { CardVideo, VideoSources } from "./CardVideo";
import { ContributorList, ContributorStack } from "./Contributors";

function ProjectMedia({ project, large }: { project: Project; large?: boolean }) {
  const Icon = project.icon;
  const { t } = useLanguage();

  if (project.image) {
    return (
      <img
        src={assetPath(project.image)}
        alt={t.common.screenshot(project.title)}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className="archive-artboard">
      <Icon size={large ? 40 : 28} aria-hidden="true" />
      <span>{project.title}</span>
    </div>
  );
}

function ArchiveCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const { t } = useLanguage();
  // Deliberately NOT gated on prefers-reduced-motion: playback only ever
  // starts because the visitor pointed at the card, which is their choice.

  return (
    <motion.button
      type="button"
      className="archive-card"
      data-slug={project.slug}
      variants={fadeUp}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.99 }}
      transition={spring}
      onClick={onOpen}
      // Mouse only: on touch, a tap opens the dialog, which plays the clip.
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={t.archive.viewDetails(project.title)}
    >
      <span className="archive-card__media">
        <ProjectMedia project={project} />
        {project.video ? <CardVideo src={project.video} active={hovered} /> : null}
      </span>

      <span className="archive-card__body">
        <span className="archive-card__meta">{project.category}</span>
        <span className="archive-card__title">{project.title}</span>
        <span className="archive-card__date">{project.date}</span>
        <span className="archive-card__summary">{project.summary}</span>

        <span className="archive-card__tags">
          {project.tech.slice(0, 3).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {project.tech.length > 3 ? <span>+{project.tech.length - 3}</span> : null}
        </span>

        <span className="archive-card__foot">
          <span className="archive-card__cue">
            {t.archive.readStory}
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
          <ContributorStack people={project.contributors} />
        </span>
      </span>
    </motion.button>
  );
}

/**
 * The dialog's media for a project with a video and/or an architecture
 * diagram: image, then video, then diagram, on a sliding track. Both stay mounted so the video keeps its position when
 * you page away and back. The video plays WITH sound when you page to it and
 * pauses when you leave — only the archive card's hover preview is muted.
 * play() is called synchronously inside the click/keypress handler: that is
 * the one moment every browser (including embedded ones like VS Code's) is
 * guaranteed to allow audio. Calling it later from an effect can be refused.
 * ←/→ also page, except while the video itself has focus, where the native
 * controls use them to seek.
 */
function MediaGallery({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);
  const { t } = useLanguage();
  const { video, diagram } = project;
  const pages = [
    { key: "image", label: t.archive.image, icon: ImageIcon },
    ...(video ? [{ key: "video", label: t.archive.video, icon: Play }] : []),
    ...(diagram ? [{ key: "diagram", label: t.archive.diagram, icon: Network }] : []),
  ];
  const last = pages.length - 1;
  const videoPage = video ? 1 : -1;
  const diagramPage = diagram ? pages.length - 1 : -1;

  // Must be called from a user-gesture handler (click / keydown).
  const goTo = (next: number) => {
    const target = Math.max(0, Math.min(next, last));
    pageRef.current = target;
    setPage(target);
    const el = videoRef.current;
    if (!el) {
      return;
    }
    if (target === videoPage) {
      el.muted = false;
      el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  };
  const goToRef = useRef(goTo);
  goToRef.current = goTo;

  // Safety net: never leave audio running once the gallery is gone.
  useEffect(() => {
    const el = videoRef.current;
    return () => el?.pause();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLVideoElement) {
        return;
      }
      if (event.key === "ArrowRight") {
        goToRef.current(pageRef.current + 1);
      } else if (event.key === "ArrowLeft") {
        goToRef.current(pageRef.current - 1);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="media-gallery">
      <div className="project-modal__media project-modal__media--gallery">
        <div className="media-gallery__track" style={{ transform: `translateX(-${page * 100}%)` }}>
          <div className="media-gallery__slide" aria-hidden={page !== 0}>
            <ProjectMedia project={project} large />
          </div>
          {video ? (
          <div className="media-gallery__slide media-gallery__slide--video" aria-hidden={page !== videoPage}>
            <video
              ref={videoRef}
              poster={project.image ? assetPath(project.image) : undefined}
              controls
              loop
              playsInline
              preload="metadata"
              tabIndex={page === videoPage ? 0 : -1}
              aria-label={t.archive.videoLabel(project.title)}
            >
              <VideoSources base={video} />
            </video>
          </div>
          ) : null}
          {diagram ? (
            <div className="media-gallery__slide media-gallery__slide--diagram" aria-hidden={page !== diagramPage}>
              <img
                src={assetPath(diagram)}
                alt={t.archive.diagramAlt(project.title)}
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="media-gallery__pager" role="group" aria-label={t.archive.media}>
        <button
          type="button"
          className="media-gallery__arrow"
          onClick={() => goTo(page - 1)}
          disabled={page === 0}
          aria-label={t.archive.previous}
        >
          <ChevronLeft size={17} aria-hidden="true" />
        </button>

        <div className="media-gallery__tabs">
          {pages.map(({ key, label, icon: TabIcon }, index) => (
            <button
              key={key}
              type="button"
              className={`media-gallery__tab${page === index ? " is-active" : ""}`}
              onClick={() => goTo(index)}
              aria-pressed={page === index}
            >
              <TabIcon size={13} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="media-gallery__arrow"
          onClick={() => goTo(page + 1)}
          disabled={page === last}
          aria-label={t.archive.next}
        >
          <ChevronRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/**
 * What every archive dialog needs: lock the page scroll (without a layout
 * jump), move focus into the dialog, close on Escape, and hand focus back to
 * whatever opened it.
 */
function useDialogBehaviour(onClose: () => void, focusRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) {
      // Compensate for the vanishing scrollbar so the page behind doesn't jump.
      document.body.style.paddingRight = `${scrollbar}px`;
    }

    focusRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      // preventScroll matters: this runs when the exit animation finishes, and
      // a plain focus() would yank the page back to wherever the card sits.
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose, focusRef]);
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  useDialogBehaviour(onClose, dialogRef);

  return (
    <motion.div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Two notes side by side rather than one centred card, so the dialog
          uses the width of the screen instead of a narrow column. */}
      <motion.div
        className="project-modal-split"
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.97 }}
        transition={spring}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-note project-note--media">
          {project.video || project.diagram ? (
            <MediaGallery project={project} />
          ) : (
            <div
              className={`project-modal__media${
                project.image ? "" : " project-modal__media--empty"
              }`}
            >
              <ProjectMedia project={project} large />
            </div>
          )}
        </div>

        <div className="project-note project-note--info" ref={dialogRef} tabIndex={-1}>
          <button
            className="project-modal__close"
            type="button"
            aria-label={t.common.close}
            onClick={onClose}
          >
            <X size={17} aria-hidden="true" />
          </button>

          <div className="project-modal__scroll">
            <p className="project-modal__meta">{project.category}</p>
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-modal__date">{project.date}</p>

            <p className="project-modal__lead">{project.summary}</p>
            <p className="project-modal__body">{project.details}</p>

            <div className="project-modal__block">
              <h3>{t.archive.whatIDid}</h3>
              <p>{project.role}</p>
            </div>

            {project.lessons?.length ? (
              <div className="project-modal__block">
                <h3>{t.archive.whatBroke}</h3>
                <ul className="project-lessons">
                  {project.lessons.map((lesson) => (
                    <li key={lesson.title}>
                      <strong>{lesson.title}</strong>
                      <p>{lesson.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.contributors?.length ? (
              <div className="project-modal__block">
                <h3>{t.archive.madeWith}</h3>
                <ContributorList people={project.contributors} />
              </div>
            ) : null}

            <div className="project-modal__block">
              <h3>{t.archive.builtWith}</h3>
              <div className="skill-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="project-modal__links">
              {project.links.map((link) =>
                link.href && link.status !== "coming-soon" ? (
                  <a
                    key={link.label}
                    className="project-modal__link"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={link.label}
                    className="project-modal__link project-modal__link--muted"
                  >
                    {t.common.soon(link.label)}
                  </span>
                ),
              )}
            </div>
            {project.codeNote ? <p className="project-modal__code-note">{project.codeNote}</p> : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * The small stuff: course labs, a hackathon prototype, experiments. Real work,
 * but not portfolio pieces, so they live behind a button as one long note
 * rather than as cards in the grid.
 */
function FootnotesDialog({ onClose }: { onClose: () => void }) {
  const noteRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const { footnotes } = useContent();
  useDialogBehaviour(onClose, noteRef);

  return (
    <motion.div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="footnotes-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-note footnotes-note"
        ref={noteRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.97 }}
        transition={spring}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="project-modal__close" type="button" aria-label={t.common.close} onClick={onClose}>
          <X size={17} aria-hidden="true" />
        </button>

        <div className="project-modal__scroll footnotes-scroll">
          <p className="project-modal__meta">{t.footnotes.dialogKicker}</p>
          <h2 id="footnotes-title">{t.footnotes.dialogTitle}</h2>
          <p className="project-modal__lead">
            {t.footnotes.dialogLead}
          </p>

          <ol className="footnotes-list">
            {footnotes.map((footnote, index) => (
              <li key={footnote.id} className={`footnote${footnote.image ? " footnote--with-image" : ""}`}>
                <span className="footnote__number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  {footnote.image ? (
                    <img
                      className="footnote__thumb"
                      src={assetPath(footnote.image)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                  <h3>{footnote.title}</h3>
                  <p className="footnote__meta">
                    {footnote.context} · {footnote.date}
                  </p>
                  <p className="footnote__note">{footnote.note}</p>
                  <ContributorList people={footnote.contributors} compact />
                  <div className="footnote__foot">
                    <div className="skill-tags skill-tags--compact">
                      {footnote.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    {footnote.link?.href ? (
                      <a
                        className="footnote__link"
                        href={footnote.link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {footnote.link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function AllProjects() {
  const { t } = useLanguage();
  const { projects, footnotes } = useContent();
  // A `#/projects/<slug>` link (the home page's featured work) arrives with
  // that project's dialog already open.
  const [openSlug, setOpenSlug] = useState<string | null>(() => readProjectSlug());
  const active = projects.find((project) => project.slug === openSlug) ?? null;
  const [footnotesOpen, setFootnotesOpen] = useState(false);
  // Stable, because useDialogBehaviour re-runs its setup when onClose changes.
  const closeFootnotes = useCallback(() => setFootnotesOpen(false), []);

  useEffect(() => {
    const handleHashChange = () => setOpenSlug(readProjectSlug());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Put the linked card in view behind its dialog, so closing it leaves you
  // looking at the project you came for. A frame later, because the route
  // change scrolls to the top after this view mounts.
  useEffect(() => {
    const slug = readProjectSlug();
    if (!slug) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      document.querySelector(`[data-slug="${slug}"]`)?.scrollIntoView({ block: "center" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // The dialog stays mounted while its exit animation plays, so silence any
  // video the instant it is dismissed rather than when it finally unmounts.
  // Every way out (Escape, backdrop, × button) comes through here.
  const closeDialog = useCallback(() => {
    document.querySelectorAll<HTMLVideoElement>(".project-modal-backdrop video").forEach((video) => {
      video.pause();
    });
    const linked = readProjectSlug();
    if (linked) {
      // Drop the slug without a hashchange, so a reload shows the archive
      // rather than reopening the dialog. Focus the card it came from, since
      // the link that opened it lived on the home page and is gone.
      window.history.replaceState(null, "", routes.projects);
      document.querySelector<HTMLElement>(`[data-slug="${linked}"]`)?.focus({ preventScroll: true });
    }
    setOpenSlug(null);
  }, []);

  return (
    <motion.section
      className="section archive-section"
      aria-labelledby="archive-title"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.a className="archive-back" href="#projects" variants={fadeUp}>
        <ArrowLeft size={15} aria-hidden="true" />
        {t.archive.back}
      </motion.a>

      <motion.div className="archive-head" variants={fadeUp}>
        <p className="section-kicker">{t.archive.kicker}</p>
        <h1 id="archive-title">
          {t.archive.titleStart} <em>{t.archive.titleEm}</em>
        </h1>
        <p>
          {t.archive.intro(projects.length)}
        </p>
      </motion.div>

      <motion.div className="archive-grid" variants={staggerContainer}>
        {projects.map((project) => (
          <ArchiveCard
            key={project.slug}
            project={project}
            onOpen={() => setOpenSlug(project.slug)}
          />
        ))}
      </motion.div>

      <motion.div className="archive-foot" variants={softScale}>
        {/* A sticky note stuck under the grid. The whole note is the button;
            the tilt lives in framer because it owns this element's transform. */}
        <motion.button
          className="footnotes-card"
          type="button"
          onClick={() => setFootnotesOpen(true)}
          style={{ rotate: -1.8 }}
          whileHover={{ y: -6, rotate: -0.6 }}
          whileTap={{ scale: 0.98 }}
          transition={spring}
          aria-label={t.footnotes.cardLabel(footnotes.length)}
        >
          <span className="footnotes-card__kicker">
            <span className="footnotes-card__mark" aria-hidden="true">
              *
            </span>
            {t.footnotes.cardKicker(footnotes.length)}
          </span>
          <span className="footnotes-card__title">{t.footnotes.cardTitle}</span>
          <span className="footnotes-card__peek" aria-hidden="true">
            {footnotes.slice(0, 4).map((footnote, index) => (
              <span key={footnote.id}>
                <b>{index + 1}</b>
                {footnote.title}
              </span>
            ))}
            {footnotes.length > 4 ? (
              <span className="footnotes-card__more">{t.footnotes.more(footnotes.length - 4)}</span>
            ) : null}
          </span>
          <span className="footnotes-card__cta">
            {t.footnotes.cta}
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </motion.button>
        <p className="archive-foot__more">
          {t.archive.olderStart}{" "}
          <a href="https://github.com/azyzex" target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </motion.div>

      <AnimatePresence>
        {active ? (
          <ProjectDialog
            key={active.slug}
            project={active}
            onClose={closeDialog}
          />
        ) : null}
        {footnotesOpen ? <FootnotesDialog key="footnotes" onClose={closeFootnotes} /> : null}
      </AnimatePresence>
    </motion.section>
  );
}
