import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import galleryOne from "../assets/museum-gallery-01.jpeg";
import galleryTwo from "../assets/museum-gallery-02.jpeg";
import galleryThree from "../assets/museum-gallery-03.jpeg";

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

const PhotoJournal = () => (
  <div className="grid items-start gap-8 lg:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
    <motion.header variants={fadeIn("up", "spring", 0.1, 0.65)} className="max-w-lg">
      <p className={styles.sectionSubText}>Visual journal</p>
      <h2 className={`${styles.sectionHeadText} mt-2 max-w-md`}>
        A museum afternoon.
      </h2>
      <p className="mt-5 max-w-md text-base leading-7 text-secondary">
        A few quiet frames from an afternoon spent among paintings and sculpture.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <span className="h-px w-10 bg-accent" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          Paintings · Sculpture · Stillness
        </p>
      </div>
    </motion.header>

    <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {photographs.map((photo, index) => (
        <motion.figure
          key={photo.caption}
          variants={fadeIn("up", "spring", index * 0.1, 0.65)}
          className="group min-w-0"
        >
          <div className="overflow-hidden rounded-xl border border-navy/10 bg-[#edf0f2]">
            <img
              src={photo.image}
              alt={photo.alt}
              width="720"
              height="1280"
              loading="lazy"
              decoding="async"
              className="aspect-[9/16] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline gap-2.5">
            <span className="font-serif text-lg leading-none text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 text-xs font-medium leading-5 text-secondary">
              {photo.caption}
            </span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  </div>
);

export default SectionWrapper(PhotoJournal, "photo-journal");