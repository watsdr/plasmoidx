/** Study destinations for the site-wide command palette (real routes + Study anchors). */

export type StudyRoute = {
  href: string;
  title: string;
  /** Short plain-English hint shown in the palette */
  hint: string;
  /** Extra keywords for typeahead */
  keywords?: string;
};

export const STUDY_ROUTES: StudyRoute[] = [
  {
    href: "/explainers/",
    title: "Explainers",
    hint: "Quick answers: plasmoid, Thunderstorm Generator, MSAART",
    keywords: "what is plasmoid plasma msaart thunderstorm explained",
  },
  {
    href: "/explainers/embry-riddle-thunderstorm-generator-test/",
    title: "Walker Hall thesis: what the Embry-Riddle test measured",
    hint: "Explainer",
    keywords: "embry riddle walker hall thesis meter results test",
  },
  {
    href: "/explainers/msaart/",
    title: "MSAART explained",
    hint: "Explainer",
    keywords: "msaart molten sea ark atomic reconstruction",
  },
  {
    href: "/explainers/plasmoid-unification-model/",
    title: "Plasmoid Unification Model (PUM) explained",
    hint: "Explainer",
    keywords: "pum plasmoid unification model bendall",
  },
  {
    href: "/explainers/element-test-thunderstorm-generator/",
    title: "Element test of the Thunderstorm Generator",
    hint: "Explainer",
    keywords: "element dartford laboratory test",
  },
  {
    href: "/explainers/icat-thunderstorm-generator-test/",
    title: "ICAT Thunderstorm Generator test, explained",
    hint: "Explainer",
    keywords: "icat manesar development test",
  },
  {
    href: "/explainers/how-could-the-thunderstorm-generator-work/",
    title: "How could the Thunderstorm Generator actually work?",
    hint: "Measured, ordinary physics, frontier ideas, inventor claim",
    keywords: "mechanism how it works leaning dilution frontier",
  },
  {
    href: "/explainers/why-oxygen-in-the-exhaust-doesnt-mean-its-clean/",
    title: "Why 20% oxygen in the exhaust doesn’t mean it’s clean",
    hint: "Dilution: added air is not a cleaner burn",
    keywords: "oxygen dilution exhaust o2 clean",
  },
  {
    href: "/explainers/does-the-thunderstorm-generator-work/",
    title: "Does the Thunderstorm Generator work? Claims vs meter",
    hint: "Explainer",
    keywords: "does it work claims real fake",
  },
  {
    href: "/explainers/what-is-an-evo/",
    title: "What is an EVO? Plasmoids by another name",
    hint: "Explainer",
    keywords: "evo exotic vacuum occurrence",
  },
  {
    href: "/explainers/plasmoid-water-bubbler/",
    title: "How the bubbler (plasmoid generator) works",
    hint: "Explainer",
    keywords: "bubbler water cavitation generator",
  },
  {
    href: "/explainers/air-ionizer-pre-ionization/",
    title: "Air ionizer and pre-ionization, simply",
    hint: "Explainer",
    keywords: "ionizer uv ultraviolet air",
  },
  {
    href: "/explainers/catalytic-tornado-resonator/",
    title: "Resonator and nested CTR spheres explained",
    hint: "Explainer",
    keywords: "resonator ctr spheres contra rotating",
  },
  {
    href: "/explainers/protium-hydrogen-path/",
    title: "Protium and Bendall: the hydrogen path in plain English",
    hint: "Explainer",
    keywords: "protium hydrogen water fuel",
  },
  {
    href: "/explainers/518400-number-lock/",
    title: "Bendall 518,400: the number locks explained",
    hint: "Explainer",
    keywords: "518400 518,400 number lock times mould 51.84",
  },
  {
    href: "/study/",
    title: "Study home",
    hint: "Lessons, diagrams, and labs in plain English",
    keywords: "curriculum learn begin",
  },
  {
    href: "/study/#curriculum",
    title: "Lessons 1–6",
    hint: "Beginner curriculum rail",
    keywords: "curriculum lessons path",
  },
  {
    href: "/study/#honest-numbers",
    title: "Honest numbers",
    hint: "Meter results vs inventor claims",
    keywords: "embry-riddle emissions fuel measured",
  },
  {
    href: "/study/#locks",
    title: "Number locks",
    hint: "518,400 and Time’s mould family",
    keywords: "518400 51.84 locks flashcards",
  },
  {
    href: "/study/#vortex",
    title: "Vortex laws",
    hint: "Octave identity and digit keys",
    keywords: "vortex math octave",
  },
  {
    href: "/study/#charge",
    title: "Direction = charge",
    hint: "Store vs spend, clockwise vs anticlockwise",
    keywords: "implosive explosive store spend CTR",
  },
  {
    href: "/study/#plasmoid",
    title: "Plasmoid (EVO)",
    hint: "Self-built donut-shaped plasma (Exotic Vacuum Occurrence)",
    keywords: "evo exotic vacuum cavitation",
  },
  {
    href: "/study/#protium",
    title: "Protium path",
    hint: "Water → cavitation → work pathway",
    keywords: "protium hydrogen path",
  },
  {
    href: "/study/#moe",
    title: "MOE lattice",
    hint: "Model of the Elements (MOE) lattice",
    keywords: "moe pum lattice elements",
  },
  {
    href: "/study/#lectures",
    title: "Lectures",
    hint: "Guided lecture notes and companions",
    keywords: "lectures howtube bendall",
  },
  {
    href: "/study/#quiz",
    title: "Check yourself",
    hint: "Short quiz after the basics",
    keywords: "quiz test check",
  },
  {
    href: "/study/#watch",
    title: "Watch",
    hint: "Curated independent explainers",
    keywords: "video watch youtube",
  },
  {
    href: "/study-pack/",
    title: "Study pack",
    hint: "Printable one-sheet summary",
    keywords: "print pack sheet",
  },
  {
    href: "/device/",
    title: "Device walkthrough",
    hint: "Ionizer → bubbler → resonator in three beats",
    keywords: "device thunderstorm generator hardware",
  },
  {
    href: "/glossary/",
    title: "Glossary",
    hint: "Plain definitions of key terms",
    keywords: "definitions acronyms",
  },
  {
    href: "/faq/",
    title: "FAQ",
    hint: "Common questions, short answers",
    keywords: "faq questions",
  },
  {
    href: "/sources/",
    title: "Sources",
    hint: "Measured vs claimed, with links to check",
    keywords: "sources citations claims",
  },
];
