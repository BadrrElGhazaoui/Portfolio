import { motion } from "framer-motion";

import { styles } from "../styles";
import { extracurricular } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import { myoLogoData } from "../assets/myo-logo-data";

const CertificationCard = ({
  title,
  icon,
  type,
  date,
  points,
  credential,
  pdf,
  requestEmail,
}) => (
  <article className="certification-card flex h-full flex-col rounded-2xl p-6">
    <div className="flex items-start gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-navy/10 bg-white p-2">
        <img
          src={icon}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          {date}
        </p>
        <p className="certification-type mt-1 text-xs leading-5 text-secondary">
          {type}
        </p>
      </div>
    </div>

    <h3 className="mt-5 text-lg font-semibold leading-6 tracking-tight text-navy">
      {title}
    </h3>
    <ul className="mt-4 flex-1 space-y-2 border-t border-navy/10 pt-4">
      {points.slice(0, 2).map((point) => (
        <li key={point} className="flex gap-2 text-sm leading-6 text-secondary">
          <span
            aria-hidden="true"
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          />
          <span>{point}</span>
        </li>
      ))}
    </ul>

    {(credential || pdf || requestEmail) && (
      <div className="mt-5 flex flex-wrap gap-2">
        {credential && (
          <a
            href={credential}
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary min-h-10 rounded-lg px-4 py-2 text-xs"
          >
            View credential <span aria-hidden="true">↗</span>
          </a>
        )}
        {pdf && (
          <a
            href={pdf}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary min-h-10 rounded-lg px-4 py-2 text-xs"
          >
            PDF
          </a>
        )}
        {requestEmail && (
          <a
            href={`mailto:badr@badrelghazaoui.com?subject=${encodeURIComponent(
              `Certificate request: ${title}`,
            )}&body=${encodeURIComponent(
              `Hello Badr,\n\nI would like to request a copy of your ${title} certificate.\n\nThank you.`,
            )}`}
            className="button-secondary min-h-10 rounded-lg px-4 py-2 text-xs"
          >
            Request certificate <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    )}
  </article>
);

const memberships = [
  {
    logo: "/memberships/jtmi-logo-256.png",
    initials: "JTMI",
    name: "Jeunes Talents Marocains à l’International",
    detail: "Secrétaire général adjoint",
    note: "Bénévole · Maroc & international",
    href: "https://jtmi.site",
    tone: "border-emerald-200 bg-emerald-50 text-emerald-900",
    documents: [
      {
        label: "View JTMI organigramme",
        href: "https://jtmi.site/membres?categorie=Bureau+et+Conseil+d’administration",
      },
    ],
  },
  {
    logo: "/memberships/unicef-logo.svg",
    initials: "",
    name: "UNICEF France",
    detail: "Jeune Ambassadeur · Antenne Unicef Lille (Comité Hauts-de-France)",
    note: "Jeune Ambassadeur",
    href: "https://www.unicef.fr/",
    tone: "border-sky-200 bg-sky-50 text-sky-900",
  },
  {
    logo: "https://frmechecs.ma/wp-content/uploads/2024/07/logo-V2.png",
    initials: "♞",
    name: "Royal Moroccan Chess Federation",
    detail: "Casablanca Youth Association",
    note: "Chess federation member",
    href: "https://ratings.fide.com/profile/9083308",
    tone: "border-emerald-200 bg-emerald-50 text-emerald-900",
  },
  {
    logo: "https://www.marocainsenfrance.fr/logo.png",
    initials: "MF",
    name: "Marocains en France",
    detail: "Student community and support network",
    note: "Member",
    href: "https://www.marocainsenfrance.fr/",
    tone: "border-rose-200 bg-rose-50 text-rose-900",
  },
  {
    logo: "/ajmf-logo.webp",
    initials: "AJMF",
    name: "Fédération des Associations de la Jeunesse Marocaine en France",
    detail: "National network of Moroccan youth associations across France",
    note: "National federation member",
    href: "https://www.instagram.com/ajmf_france/",
    tone: "border-red-200 bg-red-50 text-red-900",
  },
  {
    logo: myoLogoData,
    initials: "MYO",
    name: "Moroccan Youth Organisation",
    detail: "Empowering youth, connecting institutions, shaping Morocco’s future",
    note: "Youth organisation member",
    href: "https://myo.ma/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAacjTO7_YeSglH-b6Pn9pRmJdGaquyQ_4Lnv_fdmeQwSgamc4arykAGQGXUFNw_aem_cI-n-xP9_DS_DhucocU0gA",
    tone: "border-red-200 bg-red-50 text-red-900",
  },
  {
    logo: "/owasp-logo.svg",
    initials: "OWASP",
    name: "OWASP Foundation",
    detail: "Individual student membership",
    note: "Active member",
    href: "https://owasp.org/",
    tone: "border-orange-200 bg-orange-50 text-orange-900",
  },
  {
    logo: "https://if-maroc.org/wp-content/uploads/2022/11/If_Maroc_Logo.png",
    initials: "IF",
    name: "Institut Français du Maroc",
    detail: "Member from 2020 to 2026",
    note: "Morocco · 6 years",
    href: "https://if-maroc.org/",
    tone: "border-blue-200 bg-blue-50 text-blue-900",
  },
  {
    logo: "https://www.ville-roubaix.fr/static/7874f46339014015f7f9ff02b947e87e/f4716/logo-la_grand_plage-bleu.webp",
    initials: "GP",
    name: "Médiathèque La Grand-Plage",
    detail: "Roubaix public library",
    note: "Current member",
    href: "https://www.ville-roubaix.fr/services-infos-pratiques/culture-et-patrimoine/livre-et-lecture/",
    tone: "border-cyan-200 bg-cyan-50 text-cyan-900",
  },
  {
    logo: "/memberships/afnu-logo-blue.png",
    initials: "AFNU",
    name: "Association Française pour les Nations Unies",
    detail: "French Association for the United Nations",
    note: "Member · 2026",
    href: "https://www.afnu.fr",
    tone: "border-sky-200 bg-sky-50 text-sky-900",
  },
  {
    logo: "https://eyp.org/content/themes/eyp/imgs/eyp.svg?x42156",
    initials: "EYP",
    name: "European Youth Parliament",
    detail: "European network for civic education and intercultural exchange",
    note: "Participant · 2026",
    href: "https://eyp.org",
    tone: "border-indigo-200 bg-indigo-50 text-indigo-900",
  },
];

const MembershipCard = ({ logo, initials, name, detail, note, href, tone, documents }) => (
  <article className="group flex min-h-[142px] flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
    <span
      style={logo === "/owasp-logo.svg" ? { backgroundColor: "#00549e" } : undefined}
      className={`membership-logo flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-1.5 text-sm font-bold tracking-tight ${logo === "/owasp-logo.svg" ? "border-[#00549e]" : "bg-white"} ${tone}`}
    >
      {logo && (
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
          onError={(event) => {
            event.currentTarget.hidden = true;
            event.currentTarget.nextElementSibling.hidden = false;
          }}
        />
      )}
      <span hidden={Boolean(logo)} aria-hidden="true">
        {initials}
      </span>
    </span>
    <span className="min-w-0">
      <span className="block text-base font-semibold leading-6 text-navy">{name}</span>
      <span className="mt-1 block text-sm leading-5 text-secondary">{detail}</span>
      <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.12em] text-accent">{note} <span aria-hidden="true" className="transition group-hover:translate-x-1">↗</span></span>
    </span>
    </a>
    {documents?.length > 0 && (
      <div className="mt-4 flex flex-wrap gap-2 border-t border-navy/10 pt-4">
        {documents.map((document) => (
          <a
            key={document.href}
            href={document.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-navy/10 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy transition hover:border-accent/40 hover:bg-sky-50"
          >
            <span aria-hidden="true" className="text-accent">↗</span>{document.label}
          </a>
        ))}
      </div>
    )}
  </article>
);

const Extracurricular = () => (
  <div>
    <div id="memberships" className="mb-16 scroll-mt-28">
      <p className={`${styles.sectionSubText} text-center`}>
        Beyond the classroom
      </p>
      <h2 className={`${styles.sectionHeadText} mt-2 text-center`}>
        Memberships &amp; cultural life
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-secondary sm:text-base">
        Communities and volunteer roles connecting youth engagement, chess, cybersecurity, culture, and reading across Morocco and France.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {memberships.map((membership) => (
          <MembershipCard key={membership.name} {...membership} />
        ))}
      </div>
    </div>

    <motion.div id="certifications" variants={fadeIn("up", "spring", 0.1, 0.65)} className="scroll-mt-28">
      <p className={`${styles.sectionSubText} text-center`}>
        Continuous learning
      </p>
      <h2 className={`${styles.sectionHeadText} mt-2 text-center`}>
        Certifications
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-secondary sm:text-base">
        Selected professional, language, and international learning
        achievements.
      </p>
    </motion.div>

    <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {extracurricular.map((certification) => (
        <div
          key={`${certification.title}-${certification.date}`}
          className="min-w-0"
        >
          <CertificationCard {...certification} />
        </div>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Extracurricular, "extracurricular");
