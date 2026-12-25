import { ArrowRight } from "lucide-react";
import { m as motion, type Variants } from "framer-motion";
import type { Project } from "../data/portfolio";
import { useLanguage } from "../i18n/language";
import { assetPath } from "../utils/assets";
import { routes } from "../utils/router";
import { spring, viewportOnce } from "../utils/motion";

const FAN_SIZE = 5;

/* `offset` is the card's place in the fan: -2, -1, 0, 1, 2. */
const card: Variants = {
  hidden: { opacity: 0, x: "0%", y: 70, rotate: 0, scale: 0.85 },
  visible: (offset: number) => ({
    opacity: 1,
    x: `${offset * 56}%`,
    y: offset * offset * 9,
    rotate: offset * 6,
    scale: 1,
    transition: { ...spring, delay: 0.12 + Math.abs(offset) * 0.09 },
  }),
  hover: (offset: number) => ({
    x: `${offset * 68}%`,
    y: offset * offset * 9 - 14,
    rotate: offset * 7,
    scale: 1.04,
    transition: spring,
  }),
};

const button: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { ...spring, delay: 0.3 } },
  hover: { scale: 1.05, transition: spring },
};

/** The way into the archive: a fan of the projects not shown above. */
export function MoreProjects({ projects, shown }: { projects: Project[]; shown: Project[] }) {
  const { t } = useLanguage();
  const others = projects.filter((project) => !shown.includes(project));
  const fan = others.filter((project) => project.image).slice(0, FAN_SIZE);
  const middle = (fan.length - 1) / 2;

  return (
    <motion.a
      className="more-projects"
      href={routes.projects}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      whileTap={{ scale: 0.985 }}
      viewport={viewportOnce}
    >
      <span className="more-projects__fan" aria-hidden="true">
        {fan.map((project, index) => (
          <motion.span
            key={project.slug}
            className="more-projects__card"
            style={{ zIndex: 10 - Math.abs(index - middle) }}
            custom={index - middle}
            variants={card}
          >
            <img src={assetPath(project.image!)} alt="" loading="lazy" decoding="async" />
          </motion.span>
        ))}
      </span>

      <span className="more-projects__title">{t.projects.more(others.length)}</span>
      <span className="more-projects__text">{t.projects.moreText}</span>

      <motion.span className="more-projects__button" variants={button}>
        {t.projects.seeAll(projects.length)}
        <motion.span
          className="more-projects__arrow"
          animate={{ x: [0, 7, 0] }}
          transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.5 }}
          aria-hidden="true"
        >
          <ArrowRight size={22} />
        </motion.span>
      </motion.span>
    </motion.a>
  );
}
