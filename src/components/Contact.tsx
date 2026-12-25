import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  X,
} from "lucide-react";
import { AnimatePresence, m as motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cv, socialLinks } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { useContent } from "../i18n/useContent";
import { assetPath } from "../utils/assets";
import { fadeUp, softScale, spring, staggerContainer, viewportOnce } from "../utils/motion";

type ModalView = "choice" | "form";
type FormStatus = "idle" | "submitting" | "success" | "error";

const easeOut = [0.22, 1, 0.36, 1] as const;
const viewTransition = { duration: 0.26, ease: easeOut };
// The card morphs between views by tweening its measured content height —
// smoother than framer's `layout` prop, which scale-distorts children.
const heightTransition = { duration: 0.34, ease: easeOut };

export function Contact() {
  const { t } = useLanguage();
  const { profile } = useContent();
  const [emailOpen, setEmailOpen] = useState(false);
  const [view, setView] = useState<ModalView>("choice");
  const [status, setStatus] = useState<FormStatus>("idle");
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);

  // Keep the animated viewport in sync with whichever view is active.
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!emailOpen || !el) {
      return;
    }
    const update = () => setContentHeight(el.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [emailOpen]);

  // Same behaviour as the project dialog: Escape closes, and the page behind
  // stops scrolling (with the scrollbar's width compensated so it doesn't jump).
  useEffect(() => {
    if (!emailOpen) {
      return;
    }
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) {
      document.body.style.paddingRight = `${scrollbar}px`;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEmailOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [emailOpen]);

  const subject = encodeURIComponent(t.contact.subject);
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    profile.email,
  )}&subject=${subject}`;

  const openModal = () => {
    setView("choice");
    setStatus("idle");
    setContentHeight(null);
    setEmailOpen(true);
  };

  const closeModal = () => setEmailOpen(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    // No Formspree endpoint configured yet: fall back to the visitor's mail
    // client with the message prefilled, so the form still does something.
    if (!endpoint) {
      const name = String(data.get("name") ?? "");
      const replyTo = String(data.get("email") ?? "");
      const message = String(data.get("message") ?? "");
      const body = encodeURIComponent(`${message}\n\n— ${name} (${replyTo})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    try {
      setStatus("submitting");
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <motion.section
      className="section contact-section"
      id="contact"
      aria-labelledby="contact-title"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.div className="contact-shell" variants={softScale}>
        <motion.p data-scroll-anchor className="contact-kicker" variants={fadeUp}>
          {t.contact.kicker}
        </motion.p>
        <motion.h2 id="contact-title" variants={fadeUp}>
          {t.contact.titleStart} <em>{t.contact.titleEm}</em>
        </motion.h2>
        <motion.p className="contact-intro" variants={fadeUp}>
          {profile.availability}
        </motion.p>

        <motion.div className="contact-actions" variants={fadeUp}>
          <motion.button
            className="button button--primary"
            type="button"
            onClick={openModal}
            whileHover={{ y: -3 }}
          >
            {t.contact.emailMe}
            <Mail size={17} aria-hidden="true" />
          </motion.button>
          <motion.a
            className="button button--ghost"
            href={assetPath(cv.href)}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3 }}
          >
            {t.common.resume}
            <ExternalLink size={16} aria-hidden="true" />
          </motion.a>
        </motion.div>

        <motion.div className="contact-details" variants={staggerContainer}>
          <button type="button" onClick={openModal}>
            <Mail size={15} aria-hidden="true" />
            {profile.email}
          </button>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            <Phone size={15} aria-hidden="true" />
            {profile.phone}
          </a>
          <span>
            <MapPin size={15} aria-hidden="true" />
            {profile.location}
          </span>
        </motion.div>

        <motion.div className="social-row" variants={staggerContainer}>
          {socialLinks
            .filter((link) => !["Email", "Phone", "Location"].includes(link.label))
            .map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3 }}
                  transition={spring}
                >
                  <Icon size={16} aria-hidden="true" />
                  {link.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </motion.a>
              );
            })}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {emailOpen ? (
          <motion.div
            className="email-modal-backdrop"
            aria-labelledby="email-modal-title"
            aria-modal="true"
            role="dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="email-modal-tilt"
              initial={{ opacity: 0, y: 18, rotate: -1.5, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
              exit={{ opacity: 0, y: 12, rotate: -1.5, scale: 0.97 }}
              transition={spring}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="email-modal">
                <button
                  className="email-modal__close"
                  type="button"
                  aria-label={t.common.close}
                  onClick={closeModal}
                >
                  <X size={17} aria-hidden="true" />
                </button>

                <motion.div
                  className="email-modal__viewport"
                  animate={contentHeight === null ? undefined : { height: contentHeight }}
                  transition={heightTransition}
                >
                  <div className="email-modal__content" ref={contentRef}>
                    <AnimatePresence mode="popLayout" initial={false}>
                      {view === "choice" ? (
                        <motion.div
                          key="choice"
                          initial={{ opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -14 }}
                          transition={viewTransition}
                        >
                          <span className="email-modal__eyebrow">{t.contact.chooseEyebrow}</span>
                          <h3 id="email-modal-title">{t.contact.chooseTitle}</h3>
                          <p>{t.contact.chooseText}</p>
                          <div className="email-modal__choices">
                            <button
                              type="button"
                              className="email-modal__primary"
                              onClick={() => setView("form")}
                            >
                              <MessageSquare size={17} aria-hidden="true" />
                              {t.contact.writeMessage}
                              <ArrowRight size={15} aria-hidden="true" />
                            </button>
                            <div className="email-modal__actions">
                              <a href={gmailHref} target="_blank" rel="noreferrer">
                                Gmail
                                <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                              <a href={outlookHref} target="_blank" rel="noreferrer">
                                Outlook
                                <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="form"
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 14 }}
                          transition={viewTransition}
                        >
                          <button
                            type="button"
                            className="email-modal__back"
                            onClick={() => setView("choice")}
                          >
                            <ArrowLeft size={14} aria-hidden="true" />
                            {t.contact.back}
                          </button>
                          <span className="email-modal__eyebrow">{t.contact.formEyebrow}</span>
                          <h3 id="email-modal-title">{t.contact.formTitle}</h3>

                          {status === "success" ? (
                            <p className="email-form__status email-form__status--ok">
                              {t.contact.success}
                            </p>
                          ) : (
                            <form className="email-form" onSubmit={handleSubmit}>
                              <label>
                                {t.contact.name}
                                <input type="text" name="name" placeholder={t.contact.namePlaceholder} required />
                              </label>
                              <label>
                                {t.contact.email}
                                <input type="email" name="email" placeholder={t.contact.emailPlaceholder} required />
                              </label>
                              <label>
                                {t.contact.message}
                                <textarea name="message" placeholder={t.contact.messagePlaceholder} required />
                              </label>
                              <button
                                className="email-form__submit"
                                type="submit"
                                disabled={status === "submitting"}
                              >
                                {status === "submitting" ? t.contact.sending : t.contact.send}
                                <Send size={15} aria-hidden="true" />
                              </button>
                              <p className="email-form__consent">
                                {t.contact.consentStart}{" "}
                                <a href={assetPath("privacy.html")} target="_blank" rel="noreferrer">
                                  {t.contact.consentLink}
                                </a>
                                .
                              </p>
                              {status === "error" ? (
                                <p className="email-form__status email-form__status--err">
                                  {t.contact.error}
                                </p>
                              ) : null}
                            </form>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  );
}
