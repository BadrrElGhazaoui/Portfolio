import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";

const Experience = () => (
  <div>
    <div>
      <p className={`${styles.sectionSubText} text-center`}>
        Professional experience
      </p>
      <h2 className={`${styles.sectionHeadText} mt-2 text-center`}>
        Work Experience
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-secondary sm:text-base">
        Practical experience supporting business operations and working with
        people, information, and everyday office tools.
      </p>
    </div>

    <div className="mt-10 space-y-5">
      {experiences.map((experience) => (
        <article
          key={`${experience.company_name}-${experience.date}`}
          className="experience-card grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(250px,0.78fr)_minmax(0,1.22fr)] lg:gap-9"
        >
          <div className="experience-summary flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start lg:flex-col lg:gap-5">
            <span className="experience-logo" style={{ backgroundColor: experience.iconBg }}>
              <img
                src={experience.icon}
                alt={`${experience.company_name} logo`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.11em] text-accent">
                  {experience.date}
                </p>
                {experience.duration && (
                  <span className="experience-duration">{experience.duration}</span>
                )}
              </div>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-navy sm:text-[1.35rem]">
                {experience.title}
              </h3>
              <p className="mt-2 text-sm font-medium leading-6 text-secondary">
                {experience.company_name}
              </p>
            </div>
          </div>

          <ul className="experience-missions grid content-start gap-3 border-t border-navy/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
            {experience.points.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm leading-6 text-secondary sm:text-[0.95rem]"
              >
                <span aria-hidden="true" className="experience-mission-mark">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Experience, "work");
