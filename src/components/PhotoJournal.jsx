import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import galleryOne from "../assets/museum-gallery-01.webp";
import galleryTwo from "../assets/museum-gallery-02.webp";
import galleryThree from "../assets/museum-gallery-03.webp";
import parliamentChamber from "../assets/european-parliament-chamber.webp";
import parliamentFlag from "../assets/european-parliament-flag.webp";
import parliamentAtrium from "../assets/european-parliament-atrium.webp";

const photographs = [
  {
    image: galleryOne,
    caption: "The painting rooms",
    alt: "A visitor taking in paintings in a museum gallery",
  },
  {
    image: galleryTwo,
    caption: "A closer look",
    alt: "A visitor looking up at a painting in a museum gallery",
  },
  {
    image: galleryThree,
    caption: "Sculpture in still light",
    alt: "Sculptures displayed in a softly lit museum case",
  },
];

const parliamentPhotographs = [
  {
    image: parliamentChamber,
    caption: "Inside the hemicycle",
    alt: "Inside the European Parliament hemicycle in Brussels",
  },
  {
    image: parliamentFlag,
    caption: "A European symbol",
    alt: "European Union flag inside the Parliament visitor area",
  },
  {
    image: parliamentAtrium,
    caption: "Architecture and light",
    alt: "A visitor looking across the European Parliament interior",
  },
];

const JournalImage = ({ image, alt, width, height, className = "" }) => (
  <img
    src={image}
    alt={alt}
    width={width}
    height={height}
    loading="lazy"
    decoding="async"
    className={`h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025] ${className}`}
  />
);

const PhotoJournal = () => (
  <div className="space-y-16 sm:space-y-20">
    <motion.header variants={fadeIn("up", "spring", 0.1, 0.65)} className="max-w-2xl">
      <p className={styles.sectionSubText}>Visual journal</p>
      <h2 className={`${styles.sectionHeadText} mt-2 max-w-xl`}>
        Places that shape perspective.
      </h2>
      <p className="mt-5 max-w-xl text-base leading-7 text-secondary sm:text-lg">
        A visual record of the spaces, ideas, and encounters that keep me curious.
      </p>
    </motion.header>

    <article className="journal-story grid items-start gap-8 lg:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
      <header className="max-w-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">01 · Cultural visit</p>
        <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-navy sm:text-4xl">
          A museum afternoon.
        </h3>
        <p className="mt-5 max-w-md text-base leading-7 text-secondary">
          A few quiet frames from an afternoon spent among paintings and sculpture.
        </p>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
          Paintings · Sculpture · Stillness
        </p>
      </header>

      <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {photographs.map((photo, index) => (
          <motion.figure key={photo.caption} variants={fadeIn("up", "spring", index * 0.1, 0.65)} className="group min-w-0">
            <div className="journal-image-frame aspect-[9/16]">
              <JournalImage image={photo.image} alt={photo.alt} width="900" height="1350" />
            </div>
            <figcaption className="mt-3 flex items-baseline gap-2.5">
              <span className="font-serif text-lg leading-none text-accent">{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0 text-xs font-medium leading-5 text-secondary">{photo.caption}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </article>

    <article className="journal-story grid items-start gap-8 lg:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
      <header className="max-w-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">02 · Brussels, Belgium</p>
        <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-navy sm:text-4xl">
          A visit to the European Parliament.
        </h3>
        <p className="mt-5 max-w-md text-base leading-7 text-secondary">
          A closer look at the institutions and spaces where European public life, dialogue, and decision-making meet.
        </p>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
          Brussels · European Union · Civic life
        </p>
      </header>

      <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {parliamentPhotographs.map((photo, index) => (
          <motion.figure key={photo.caption} variants={fadeIn("up", "spring", index * 0.1, 0.65)} className="group min-w-0">
            <div className="journal-image-frame aspect-[9/16]">
              <JournalImage image={photo.image} alt={photo.alt} width="900" height="1350" />
            </div>
            <figcaption className="mt-3 flex items-baseline gap-2.5">
              <span className="font-serif text-lg leading-none text-accent">{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0 text-xs font-medium leading-5 text-secondary">{photo.caption}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </article>
  </div>
);

export default SectionWrapper(PhotoJournal, "photo-journal");
