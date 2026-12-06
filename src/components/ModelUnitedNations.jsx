import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import gydiMunLogo from "../assets/gydi-mun-2026-logo.webp";

const ModelUnitedNations = () => (
  <div>
    <motion.div variants={fadeIn("up", "spring", 0.1, 0.65)}>
      <p className={styles.sectionSubText}>Diplomacy &amp; global affairs</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Model United Nations</h2>
    </motion.div>

    <motion.article
      variants={fadeIn("up", "spring", 0.2, 0.65)}
      className="education-card mt-8 max-w-3xl"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <span className="education-icon">
          <img
            src={gydiMunLogo}
            alt="Global Youth Diplomacy Initiative logo"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="country-badge country-barbados" role="img" aria-label="Barbados flag">
            <span className="barbados-trident" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-secondary">Barbados</span>
          <span className="education-date">Dec 5–6, 2026</span>
        </div>
      </div>

      <h3 className="mt-6 text-lg font-semibold leading-7 tracking-tight text-navy">
        GYDI MUN 2026
      </h3>
      <p className="mt-2 text-sm leading-6 text-secondary">
        Global Youth Diplomacy Initiative · ECOSOC Delegate
      </p>

      <ul className="mt-5 space-y-3 border-t border-navy/10 pt-5">
        <li className="flex gap-3 text-sm leading-6 text-secondary">
          <span
            aria-hidden="true"
            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          />
          <span>Represented Barbados in the Economic and Social Council (ECOSOC).</span>
        </li>
      </ul>

      <a
        href="https://mymun.com/conferences/gydi-mun-2026"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-10 items-center rounded-lg border border-navy/15 px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-accent/40 hover:bg-navy/5"
      >
        Conference details <span aria-hidden="true" className="ml-2">↗</span>
      </a>
    </motion.article>
  </div>
);

export default SectionWrapper(ModelUnitedNations, "model-united-nations");