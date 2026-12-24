import { m as motion } from "framer-motion";
import { useLanguage } from "../i18n/language";
import { useContent } from "../i18n/useContent";
import { assetPath } from "../utils/assets";
import { fadeUp, softScale, staggerContainer, viewportOnce } from "../utils/motion";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const { t } = useLanguage();
  const { profile } = useContent();

  return (
    <motion.section
      className="section about-section"
      id="about"
      aria-labelledby="about-title"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.div className="about-layout" variants={staggerContainer}>
        <motion.div className="about-copy" variants={fadeUp}>
          <SectionHeader
            id="about-title"
            title={t.about.title}
            description={t.about.description}
          />
          <p>{profile.bio}</p>
          <p>{profile.personalNote}</p>
        </motion.div>

        <motion.div className="about-photo-stack" variants={softScale}>
          {profile.photo ? (
            <img className="about-photo" src={assetPath(profile.photo)} alt={profile.name} />
          ) : null}
          <div className="about-note">
            <span>{t.about.noteKicker}</span>
            <strong>{t.about.noteText}</strong>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
