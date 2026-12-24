import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import { m as motion } from "framer-motion";
import { cv } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { useContent } from "../i18n/useContent";
import { assetPath } from "../utils/assets";
import { fadeUp, softScale, spring, staggerContainer } from "../utils/motion";

export function Hero() {
  const { t } = useLanguage();
  const { profile } = useContent();

  return (
    <motion.section
      className="hero"
      id="top"
      aria-labelledby="hero-title"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="hero-artifact hero-artifact--wire" variants={softScale} aria-hidden="true">
        <span />
        <span />
        <span />
      </motion.div>

      <motion.div className="hero-copy" variants={staggerContainer}>
        <motion.h1 id="hero-title" variants={fadeUp}>
          {t.hero.greeting}
        </motion.h1>
        <motion.p className="hero-role" variants={fadeUp}>
          {profile.title}
        </motion.p>
        <motion.p className="hero-intro" variants={fadeUp}>
          {t.hero.intro}
        </motion.p>

        <motion.div className="hero-actions" aria-label={t.hero.actions} variants={fadeUp}>
          <motion.a
            className="button button--primary"
            href="#projects"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={spring}
          >
            {t.hero.viewWork}
            <ArrowRight size={17} aria-hidden="true" />
          </motion.a>

          <motion.a
            className="button button--ghost"
            href={assetPath(cv.href)}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={spring}
          >
            {t.common.resume}
            <ExternalLink size={16} aria-hidden="true" />
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.a className="scroll-cue" href="#projects" variants={fadeUp} aria-label={t.hero.scrollCue}>
        <ArrowDown size={24} aria-hidden="true" />
      </motion.a>
    </motion.section>
  );
}
