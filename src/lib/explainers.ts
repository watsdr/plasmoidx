/** Plain-English explainer pages. Only restate claims already on the site; label each block. */

export type ExplainerBlock = {
  heading: string;
  /** "measured" = a university measurement; "lab" = a laboratory report the seller side commissioned; "ordinary" = textbook physics; "frontier" = untested, not disproven; "claim" = inventor / model; "seller" = seller statement; "commentary" = outside commentary; "plain" = definition or site note */
  kind: "measured" | "lab" | "ordinary" | "frontier" | "claim" | "seller" | "commentary" | "plain";
  body: string[];
  /** Optional data table shown after the paragraphs */
  table?: { caption: string; head: string[]; rows: string[][] };
};

export type Explainer = {
  slug: string;
  title: string;
  /** Search-style question the page answers */
  question: string;
  description: string;
  /** ISO date for Article JSON-LD */
  published?: string;
  /** Short plain-English answer shown first, for readers and AI summaries. Facts already on this page only. */
  answer: string;
  lede: string;
  blocks: ExplainerBlock[];
  /** Optional cited sources, shown as a Sources block */
  sources?: { label: string; href: string }[];
  /** Optional interactive graphics, placed after the block at index `after`. */
  /** Optional FAQ: shown as "Quick answers" and emitted as FAQPage JSON-LD (text must match). */
  faq?: { q: string; a: string }[];
  interactives?: { after: number; kind: "measured-vs-claimed" | "fuel-estimator" | "evidence-timeline" }[];
  related: { href: string; label: string }[];
  /** Optional Person JSON-LD. Only facts already on this site. */
  person?: { name: string; description: string };
};

const meterLine =
  "The Embry-Riddle test — an Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026), with the road-test hardware supplied by the manufacturer, Plasmoid Power — found, under the conditions tested, a 9.67% lower fuel-use rate on a small generator and about 8.7% better fuel economy on a one-vehicle road test. In an idle test, carbon monoxide (CO) fell by about 34%, while carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly.";

export const explainers: Explainer[] = [
  {
    slug: "what-is-a-plasmoid",
    title: "What is a plasmoid?",
    question: "What is a plasmoid, in plain English?",
    description:
      "What is a plasmoid? Plasma is charged gas. A plasmoid is a bounded piece of it. Laboratory plasmoids and Malcolm Bendall’s usage are not the same setup.",
    published: "2026-10-10",
    lede: "A plasmoid is a small, self-built, donut-shaped plasma that holds its own shape. In Malcolm Bendall’s study material it is also called an EVO (Exotic Vacuum Occurrence). It matters because the whole Thunderstorm Generator story is built around it.",
    answer:
      "A plasmoid is a small, self-built, donut-shaped plasma that holds its own shape. In Malcolm Bendall’s study material it is also called an EVO (Exotic Vacuum Occurrence). Laboratory plasmoids and Bendall’s usage are not the same setup.",
    blocks: [
      {
        heading: "The short answer",
        kind: "plain",
        body: [
          "Plasma is gas that carries electric charge. A plasmoid is a bounded piece of that plasma.",
          "Think of a smoke ring that holds itself together. A plasmoid is a donut-shaped (toroidal) plasma held in its own magnetic bottle.",
          "Strike Foundation material calls it an Exotic Vacuum Occurrence (EVO). On this site, plasmoid and EVO mean the same thing."
        ],
      },
      {
        heading: "Laboratory plasmoids and this hardware",
        kind: "ordinary",
        body: [
          "In laboratory plasma work, a plasmoid made the Bostick way needs a plasma gun firing into a magnetic field in low-pressure gas.",
          "The documented Thunderstorm Generator builds run at atmospheric pressure, with no plasma gun and no applied magnetic field of that kind.",
          "Those laboratory conditions are not the same setup as the retrofit hardware. No test cited on this site measured plasmoids inside a running Thunderstorm Generator.",
        ],
      },
      {
        heading: "How it forms, in the inventor’s model",
        kind: "claim",
        body: [
          "In the bubbler, air rises through a water column. Bubbles collapse (cavitation) and form EVOs at a quiet zero-point on the equatorial plane — the birth step.",
          "An EVO grows while charging and discharges on a positive pulse. This is the Bendall / Strike model, taught as study material, not consensus physics.",
        ],
      },
      {
        heading: "What has actually been measured",
        kind: "measured",
        body: [
          meterLine,
          "That meter speaks to fuel use and exhaust. It does not directly observe plasmoids or prove the model behind them.",
        ],
      },
    ],
    related: [
      { href: "/explainers/what-is-an-evo/", label: "What is an EVO?" },
      { href: "/explainers/plasmoid-unification-model/", label: "Plasmoid Unification Model (PUM) explained" },
      { href: "/study/#plasmoid", label: "Study: Plasmoid (EVO) lab" },
      { href: "/explainers/plasmoid-vs-plasma/", label: "Plasmoid vs plasma" },
      { href: "/glossary/", label: "Glossary" },
    ],
  },
  {
    slug: "plasmoid-vs-plasma",
    title: "Plasmoid vs plasma: what’s the difference?",
    question: "Plasmoid vs plasma — what’s the difference?",
    description:
      "Plasma vs plasmoid in plain English: plasma is the state; a plasmoid is a self-contained, donut-shaped piece of it. Plus how this site uses the word.",
    published: "2026-10-10",
    lede: "Plasma is the material. A plasmoid is a shape that material can take — a self-contained, donut-shaped piece that holds itself together. Knowing the difference makes the rest of the inventor’s material easier to follow.",
    answer:
      "Plasma is the material. A plasmoid is a shape that material can take — a self-contained, donut-shaped piece that holds itself together. Knowing the difference makes the rest of the inventor’s material easier to follow.",
    blocks: [
      {
        heading: "Plasma",
        kind: "plain",
        body: [
          "Plasma is gas that carries electric charge (ionized gas) — the stuff of lightning and sparks. On its own it spreads out and does not keep a shape.",
        ],
      },
      {
        heading: "Plasmoid",
        kind: "plain",
        body: [
          "A plasmoid is a bounded piece of plasma that holds its own donut (toroidal) shape inside its own magnetic bottle. That self-containment is the whole difference.",
        ],
      },
      {
        heading: "How Bendall’s material uses the word",
        kind: "claim",
        body: [
          "In the Plasmoid Unification Model (PUM), plasmoids — also called EVOs — are born when bubbles collapse in water and are treated as the building blocks behind atoms and the device’s claimed energy path.",
          "That larger role is the inventor model. This site teaches it as a coherent study picture, not as settled mainstream science.",
        ],
      },
    ],
    related: [
      { href: "/explainers/plasmoid-water-bubbler/", label: "How the bubbler makes plasmoids" },
      { href: "/explainers/what-is-a-plasmoid/", label: "What is a plasmoid?" },
      { href: "/study/#plasmoid", label: "Study: Plasmoid (EVO)" },
      { href: "/faq/", label: "FAQ" },
    ],
  },
  {
    slug: "thunderstorm-generator",
    title: "Thunderstorm Generator explained",
    question: "What is the Thunderstorm Generator and does it work?",
    description:
      "Malcolm Bendall’s Thunderstorm Generator explained simply: three parts (ionizer, bubbler, resonator), what the inventor claims, and what the Embry-Riddle test measured.",
    published: "2026-10-10",
    lede: "The Thunderstorm Generator is Malcolm Bendall’s name for an engine retrofit with three parts. Here is what each does, what is claimed, and what was measured.",
    answer:
      "The Thunderstorm Generator is Malcolm Bendall’s engine retrofit with three parts: an ionizer, a bubbler (plasmoid generator), and a resonator. The Embry-Riddle test measured a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) in an idle test. Large fuel and exhaust figures stay labeled inventor claims.",
    blocks: [
      {
        heading: "Three beats",
        kind: "plain",
        body: [
          "1. Ionizer — ultraviolet (UV) light pretreats incoming air.",
          "2. Bubbler (plasmoid generator) — air rises through a water column; collapsing bubbles form plasmoids.",
          "3. Resonator — a chamber with nested contra-rotating (CTR) spheres; hot exhaust and the cold plasmoid stream spin opposite ways around a calm zero-plane.",
        ],
      },
      {
        heading: "What inventors claim",
        kind: "claim",
        body: [
          "Large fuel-efficiency gains, often framed as 90% or more, and near-zero carbon monoxide (CO) and hydrocarbons (HC). Water (protium) is framed as the real fuel, with petrol as kindling.",
          "These stay labeled inventor claims on this site. They are not guaranteed.",
        ],
      },
      {
        heading: "What was measured",
        kind: "measured",
        body: [
          meterLine,
          "That is enough to take the effect seriously as measured. It does not prove 90% figures, near-zero exhaust, or water-as-fuel at scale.",
        ],
      },
    ],
    related: [
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does it work? Claims vs meter" },
      { href: "/device/", label: "Device walkthrough" },
      { href: "/study/#honest-numbers", label: "Study: Honest numbers" },
      { href: "/services/", label: "Install by inquiry" },
      { href: "/explainers/who-is-malcolm-bendall/", label: "Who is Malcolm Bendall?" },
      { href: "/explainers/strike-foundation-and-thunderstorm-tech/", label: "Strike Foundation, Plasmoid Power and this site" },
    ],
  },
  {
    slug: "msaart",
    title: "MSAART explained",
    question: "What is MSAART?",
    description:
      "MSAART (Molten Sea Ark Atomic Reconstruction Technology) explained in plain English: what the name means, how it links to plasmoids, and what is model vs measured.",
    published: "2026-10-10",
    lede: "MSAART stands for Molten Sea Ark Atomic Reconstruction Technology — Malcolm Bendall’s research framework behind the plasmoid and atom picture. You will see the name often, so it helps to know what it covers and what it does not prove.",
    answer:
      "MSAART stands for Molten Sea Ark Atomic Reconstruction Technology — Malcolm Bendall’s research framework behind the plasmoid and atom picture. You will see the name often, so it helps to know what it covers and what it does not prove.",
    blocks: [
      {
        heading: "The name",
        kind: "plain",
        body: [
          "Molten Sea Ark Atomic Reconstruction Technology. We spell it Ark, not Arc, to match the Plasmoid Unification Model (PUM) and Draft 518,400 titles.",
          "Published materials come via Strike Foundation (strikefoundation.earth), an independent organization. Plasmoid X is not Strike and does not speak for Bendall.",
        ],
      },
      {
        heading: "What it says, in plain words",
        kind: "claim",
        body: [
          "Plasmoids, atoms, and a family of number locks (like 518,400) fit together in one picture. Direction of spin is treated as charge: one way stores, the other spends.",
          "Related phrases like Low Energy Atomic Transmutation (LEAT) describe elemental change under plasmoid conditions. All of this is model language, not a verified lab result here.",
        ],
      },
      {
        heading: "Where the evidence stands",
        kind: "measured",
        body: [
          meterLine,
          "The meter tested retrofit hardware, not the theory. It does not prove every ratio or MSAART lock is needed for the result.",
        ],
      },
    ],
    related: [
      { href: "/explainers/plasmoid-unification-model/", label: "Plasmoid Unification Model (PUM) explained" },
      { href: "/explainers/518400-number-lock/", label: "Bendall 518,400" },
      { href: "/study/#curriculum", label: "Study: Lessons 1–6" },
      { href: "/study/#locks", label: "Study: Number locks" },
      { href: "/sources/", label: "Sources & method" },
      { href: "/explainers/who-is-malcolm-bendall/", label: "Who is Malcolm Bendall?" },
    ],
  },
  {
    slug: "embry-riddle-thunderstorm-generator-test",
    interactives: [{ after: 0, kind: "measured-vs-claimed" }],
    title: "Walker Hall thesis: what the Embry-Riddle test measured",
    question: "What did Walker Hall’s Embry-Riddle Thunderstorm Generator thesis find?",
    description:
      "Walker Hall’s Embry-Riddle thesis on the Thunderstorm Generator in plain English: a 9.67% lower fuel-use rate on a small generator, about 34% less carbon monoxide at idle, and what that does not prove.",
    published: "2026-10-10",
    lede: "Walker Hall wrote an Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026) that tested Thunderstorm Generator retrofit hardware. The manufacturer, Plasmoid Power, supplied the hardware for the road test. Here is what it found, in plain numbers, and where its reach stops.",
    answer:
      "The Embry-Riddle test found a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) in an idle test, while carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly. The one-vehicle road test was about 8.7% better fuel economy. Those figures are under the conditions tested. They do not prove the larger inventor claims.",
    blocks: [
      {
        heading: "The headline numbers",
        kind: "measured",
        body: [
          meterLine,
          "This site leads with these numbers because they come from a university thesis test, not from the inventor or a seller. The manufacturer did supply the road-test hardware, so read the road-test result with that in mind.",
          "With the device fitted but its air line off (the thesis calls this cold gas off), fuel use was about 3% higher than the control: 36.34 milliliters per minute against 35.27. With the air line on, fuel use was 31.86 milliliters per minute, 9.67% lower. The saving in that test showed up only when the air line was on.",
        ],
      },
      {
        heading: "How to read them",
        kind: "plain",
        body: [
          "“Under the conditions tested” matters. A thesis tests a specific setup; your vehicle, fuel, and driving may not match it.",
          "A fuel gain of about 9–10% on a small generator and a one-third cut in carbon monoxide at idle are meaningful results. They are also far smaller than the marketing figures you may have seen. The one-third figure is for carbon monoxide only, not for all emissions.",
        ],
      },
      {
        heading: "What the inventor material says instead",
        kind: "claim",
        body: [
          "Inventor and marketing material often frames fuel gains at 90% or more, with near-zero carbon monoxide (CO) and hydrocarbons (HC). Those stay labeled claims here.",
        ],
      },
      {
        heading: "What the test does not prove",
        kind: "plain",
        body: [
          "It does not prove inventor-scale fuel cuts, fleet results, water-as-fuel, or that every part of the Bendall model is needed for the effect. It measured fuel use and exhaust — not plasmoids themselves.",
        ],
      },
    ],
    related: [
      { href: "/explainers/how-could-the-thunderstorm-generator-work/", label: "How could the Thunderstorm Generator actually work?" },
      { href: "/study/#honest-numbers", label: "Study: Honest numbers" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
      { href: "/sources/", label: "Sources & method" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/explainers/element-test-thunderstorm-generator/", label: "Element test of the Thunderstorm Generator" },
      { href: "/explainers/icat-thunderstorm-generator-test/", label: "ICAT Thunderstorm Generator test" },
    ],
  },
  {
    slug: "does-the-thunderstorm-generator-work",
    interactives: [
      { after: 0, kind: "fuel-estimator" },
      { after: 1, kind: "measured-vs-claimed" },
    ],
    title: "Does the Thunderstorm Generator work? Claims vs meter",
    question: "Does the Thunderstorm Generator actually work?",
    description:
      "Does Malcolm Bendall’s Thunderstorm Generator work? Each inventor claim side by side with what the Embry-Riddle test measured, in plain English.",
    published: "2026-10-10",
    lede: "Short answer: the Embry-Riddle thesis test saw a real but modest effect. The big claims are a different matter. Here is each claim next to what was measured.",
    answer:
      "Short answer: the Embry-Riddle thesis test saw a real but modest effect — a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle. The big inventor claims, such as 90% or more fuel savings, are a different matter and stay labeled claims.",
    blocks: [
      {
        heading: "Fuel use",
        kind: "claim",
        body: [
          "Claim: large fuel-efficiency gains, often framed as 90% or more.",
          "Measured: a 9.67% lower fuel-use rate on a small generator and about 8.7% better economy on a one-vehicle road test, in the Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026), under the conditions tested.",
        ],
      },
      {
        heading: "Exhaust",
        kind: "measured",
        body: [
          "Claim: near-zero carbon monoxide (CO) and hydrocarbons (HC).",
          "Measured: in an idle test, CO fell by about 34%, while carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly. That is a real cut in CO, not near-zero, and not a cut in everything.",
        ],
      },
      {
        heading: "Water as fuel",
        kind: "claim",
        body: [
          "Claim: water — specifically protium, ordinary hydrogen — is the real fuel and petrol is kindling.",
          "Measured: nothing yet. The meter looked at fuel use and exhaust, not a closed water or isotope cycle.",
        ],
      },
      {
        heading: "So, does it work?",
        kind: "plain",
        body: [
          "The measured effect is enough to take seriously. It does not back the 90% figures, near-zero exhaust, or water-as-fuel at scale. Results on your own engine are not guaranteed.",
        ],
      },
    ],
    related: [
      { href: "/explainers/is-the-thunderstorm-generator-a-scam/", label: "Is the Thunderstorm Generator a scam?" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
      { href: "/explainers/thunderstorm-generator/", label: "Thunderstorm Generator explained" },
      { href: "/faq/", label: "FAQ" },
      { href: "/explainers/thunderstorm-generator-critics/", label: "Critics and supporters, side by side" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/explainers/can-water-be-a-fuel/", label: "Can water be a fuel?" },
      { href: "/explainers/thunderstorm-generator-kit/", label: "Thunderstorm Generator kit: price, what’s included and what to know" },
    ],
  },
  {
    slug: "what-is-an-evo",
    title: "What is an EVO? Plasmoids by another name",
    question: "What is an EVO in plasmoid research?",
    description:
      "EVO explained simply: the term Strike Foundation uses for a self-built, donut-shaped plasmoid. Where the name comes from, how it is said to form, and what is measured.",
    published: "2026-10-10",
    lede: "EVO, short for Exotic Vacuum Occurrence, is another name for a plasmoid in Malcolm Bendall’s study material: a small, self-built, donut-shaped plasma that holds its own shape. The term shows up often in Strike Foundation material, so it helps to know it.",
    answer:
      "EVO, short for Exotic Vacuum Occurrence, is another name for a plasmoid in Malcolm Bendall’s study material: a small, self-built, donut-shaped plasma that holds its own shape. The term shows up often in Strike Foundation material, so it helps to know it.",
    blocks: [
      {
        heading: "What the letters mean",
        kind: "plain",
        body: [
          "EVO stands for Exotic Vacuum Occurrence, the term used in Strike Foundation material.",
          "On this site, an EVO and a plasmoid are the same thing: a self-contained, donut-shaped (toroidal) plasma held in its own magnetic bottle.",
        ],
      },
      {
        heading: "Life of an EVO, in the inventor’s model",
        kind: "claim",
        body: [
          "Birth: bubbles collapse in water (cavitation) and form EVOs at a quiet zero-point on the equatorial plane.",
          "Growth and release: an EVO grows while charging and discharges on a positive pulse. This is study material, not consensus physics.",
        ],
      },
      {
        heading: "What is measured",
        kind: "measured",
        body: [
          meterLine,
          "That meter measured fuel and exhaust. It did not observe EVOs directly.",
        ],
      },
    ],
    related: [
      { href: "/study/#plasmoid", label: "Study: EVO birth lab" },
      { href: "/explainers/what-is-a-plasmoid/", label: "What is a plasmoid?" },
      { href: "/explainers/plasmoid-water-bubbler/", label: "How the bubbler works" },
    ],
  },
  {
    slug: "plasmoid-water-bubbler",
    title: "How the bubbler (plasmoid generator) works",
    question: "How does the Thunderstorm Generator bubbler work?",
    description:
      "The water bubbler, or plasmoid generator, explained in plain English: air through a water column, collapsing bubbles (cavitation), and what is claimed vs measured.",
    published: "2026-10-10",
    lede: "The bubbler is the middle of the Thunderstorm Generator’s three parts. Air rises through water, bubbles collapse, and — in the inventor’s model — plasmoids are born.",
    answer:
      "The bubbler is the middle of the Thunderstorm Generator’s three parts. Air rises through water and bubbles collapse. In the inventor’s model, that is where plasmoids are born. The Embry-Riddle test measured the whole retrofit, not the bubbler alone.",
    blocks: [
      {
        heading: "What it is",
        kind: "plain",
        body: [
          "A water column with a diffuser at the bottom. Incoming air, already pretreated by the ionizer, is pushed through it as bubbles.",
          "Cavitation means bubbles collapsing quickly. That collapse is the step the whole design is built around.",
        ],
      },
      {
        heading: "What the inventor says happens",
        kind: "claim",
        body: [
          "Collapsing bubbles form plasmoids — self-built, donut-shaped plasmas, also called Exotic Vacuum Occurrences (EVOs) — which then flow on to the resonator.",
          "This is the Bendall / Strike model, taught here as a study picture.",
        ],
      },
      {
        heading: "What is measured",
        kind: "measured",
        body: [
          meterLine,
          "That result is for the whole retrofit. It does not isolate the bubbler or prove plasmoids form inside it.",
        ],
      },
    ],
    related: [
      { href: "/device/", label: "Device walkthrough" },
      { href: "/explainers/air-ionizer-pre-ionization/", label: "Before it: the air ionizer" },
      { href: "/explainers/catalytic-tornado-resonator/", label: "After it: the resonator" },
      { href: "/explainers/can-water-be-a-fuel/", label: "Can water be a fuel?" },
    ],
  },
  {
    slug: "air-ionizer-pre-ionization",
    title: "Air ionizer and pre-ionization, simply",
    question: "What does the air ionizer do in the Thunderstorm Generator?",
    description:
      "The Thunderstorm Generator air ionizer explained: ultraviolet (UV) light pretreats incoming air before the water bubbler. What it does, what is claimed, what is measured.",
    published: "2026-10-10",
    lede: "The ionizer is the first of the Thunderstorm Generator’s three parts. It pretreats incoming air with ultraviolet light before that air reaches the water. It matters because, in the inventor’s model, it sets up the next step.",
    answer:
      "The ionizer is the first of the Thunderstorm Generator’s three parts. It pretreats incoming air with ultraviolet (UV) light before that air reaches the water. In the inventor’s model, that sets up the next step. No separate measurement of the ionizer’s share is cited on this site.",
    blocks: [
      {
        heading: "What it is",
        kind: "plain",
        body: [
          "A pre-ionization chamber: ultraviolet (UV) light — light just beyond violet — shines on the incoming air.",
          "To ionize means to give some of the air an electric charge. Pre-ionization just means doing that before the next step.",
        ],
      },
      {
        heading: "Why the inventor includes it",
        kind: "claim",
        body: [
          "In Bendall’s model, charged air sets up the bubbler so collapsing bubbles form plasmoids more readily. That is part of the inventor model, not something measured on its own.",
        ],
      },
      {
        heading: "What is measured",
        kind: "measured",
        body: [
          meterLine,
          "That covers the full retrofit. No separate measurement of the ionizer’s share is cited on this site.",
        ],
      },
    ],
    related: [
      { href: "/device/", label: "Device walkthrough" },
      { href: "/explainers/plasmoid-water-bubbler/", label: "Next: the bubbler" },
      { href: "/glossary/", label: "Glossary" },
    ],
  },
  {
    slug: "catalytic-tornado-resonator",
    title: "Resonator and nested CTR spheres explained",
    question: "What is the catalytic tornado resonator with CTR spheres?",
    description:
      "The catalytic tornado resonator explained: nested contra-rotating (CTR) spheres, opposing spins, and the calm zero-plane between them — model vs measured.",
    published: "2026-10-10",
    lede: "The resonator is the last of the Thunderstorm Generator’s three parts: a chamber of nested spheres where two flows spin opposite ways. In the inventor’s model, this is where the energy is harvested.",
    answer:
      "The resonator is the last of the Thunderstorm Generator’s three parts: a chamber of nested spheres where two flows spin opposite ways. Hot exhaust enters one end, and the cool stream leaves by pipe to the engine’s intake, just after the carburetor. In the inventor’s model, this is where the energy is harvested.",
    blocks: [
      {
        heading: "What it is",
        kind: "plain",
        body: [
          "A copper-toned chamber with nested spheres — an outer sphere, a middle sphere, and a central core, sized 4∶3∶2. CTR means contra-rotating: turning in opposite directions.",
          "Hot exhaust enters one end of the resonator. The cool plasmoid stream leaves the inner sphere by pipe to the engine’s intake, just after the carburetor. The two streams spin opposite ways, and a calm “zero-plane” sits between them.",
        ],
      },
      {
        heading: "What the inventor says it does",
        kind: "claim",
        body: [
          "Sphere sizes follow 4∶3∶2 and 8∶6∶4 ratios. The opposing spins are said to organize the plasmoid stream and harvest energy from it.",
          "These ratios and roles belong to the inventor model.",
        ],
      },
      {
        heading: "What is measured",
        kind: "measured",
        body: [
          meterLine,
          "That does not prove the exact sphere ratios are required for the result.",
        ],
      },
    ],
    related: [
      { href: "/study/#vortex", label: "Study: Vortex laws" },
      { href: "/device/", label: "Device walkthrough" },
      { href: "/explainers/thunderstorm-generator/", label: "Thunderstorm Generator explained" },
    ],
  },
  {
    slug: "protium-hydrogen-path",
    title: "Protium and Bendall: the hydrogen path in plain English",
    question: "What is protium, and how does Bendall use the word?",
    description:
      "Protium is the common form of hydrogen (one proton). How Bendall’s study path runs from water to protium, and why water-as-fuel stays a labeled claim.",
    published: "2026-10-10",
    lede: "Protium is ordinary hydrogen: one proton, no neutrons. It is the most common hydrogen there is, and it sits at the center of Bendall’s claimed energy path.",
    answer:
      "Protium is ordinary hydrogen: one proton, no neutrons. It is the most common hydrogen there is. In Bendall’s claimed energy path, water (protium) is the real fuel and petrol is kindling. That water-as-fuel idea stays a labeled claim. The Embry-Riddle test did not verify a closed water or protium cycle.",
    blocks: [
      {
        heading: "The plain definition",
        kind: "plain",
        body: [
          "Hydrogen comes in a few forms (isotopes). Protium, written ¹H, is the one with a single proton — nearly all the hydrogen in water.",
        ],
      },
      {
        heading: "The study path",
        kind: "claim",
        body: [
          "Water → cavitation → plasmoids → CTR (contra-rotating) spheres → harvest ¹H → work. In this picture, water (protium) is the real fuel and petrol is kindling.",
          "The model also ties protium’s melting point, −259.2 °C, into the 518,400 number family. That link is inventor-model, not site-verified.",
        ],
      },
      {
        heading: "What is measured",
        kind: "measured",
        body: [
          meterLine,
          "The meter did not verify a closed water or protium cycle. Water-as-fuel stays study material until fuller dyno and isotope work lands.",
        ],
      },
    ],
    related: [
      { href: "/study/#protium", label: "Study: Protium path lab" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Claims vs meter" },
      { href: "/glossary/", label: "Glossary" },
      { href: "/explainers/can-water-be-a-fuel/", label: "Can water be a fuel?" },
    ],
  },
  {
    slug: "518400-number-lock",
    title: "Bendall 518,400: the number locks explained",
    question: "What does Bendall 518,400 mean?",
    description:
      "Why 518,400 shows up in Malcolm Bendall’s material: how it is built, the 51.84° angle, and why this site treats the number locks as model, not proof.",
    published: "2026-10-10",
    lede: "518,400 is the core “number lock” in Bendall’s study material; this site calls it Time’s mould. Here is how it is built and how much weight it can bear.",
    answer:
      "518,400 is the core number lock in Bendall’s study material. This site calls it Time’s mould. It is built by multiplying 1 × 2 × 3 × 4 × 5 × 6 × 8 × 9 × 10, leaving out 7. Neat arithmetic is not evidence of physics. This site treats the locks as the inventor’s design language.",
    blocks: [
      {
        heading: "How the number is built",
        kind: "plain",
        body: [
          "Multiply 1 × 2 × 3 × 4 × 5 × 6 × 8 × 9 × 10, leaving out 7 (treated as a zero-point or “DC” slot). The answer is 518,400.",
          "It also equals 25,920 (the “Great Year”) × 20. Divide by 10,000 and you get 51.84 — used as the cone and pyramid angle in the hardware.",
        ],
      },
      {
        heading: "Why the inventor cares",
        kind: "claim",
        body: [
          "In the model, design ratios in the metal — sphere sizes, pipe octaves, 51.84° cones — sit on this number family so they are not arbitrary. Related locks link 518,400 to protium (÷ 129,600 = 4).",
          "Neat arithmetic is not evidence of physics. These locks are taught as the inventor’s design language.",
        ],
      },
      {
        heading: "What is measured",
        kind: "measured",
        body: [
          meterLine,
          "The meter does not show that any number lock is needed for that result.",
        ],
      },
    ],
    related: [
      { href: "/study/#locks", label: "Study: Build 518,400 lab" },
      { href: "/study/#moe", label: "Study: MOE lattice" },
      { href: "/explainers/msaart/", label: "MSAART explained" },
      { href: "/explainers/plasmoid-unification-model/", label: "Plasmoid Unification Model (PUM) explained" },
    ],
  },
  {
    slug: "who-is-malcolm-bendall",
    title: "Who is Malcolm Bendall?",
    question: "Who is Malcolm Bendall, and why does his name come up?",
    description:
      "Who Malcolm Bendall is, using only his foundation’s own words and published records: Australian inventor, geochemist, and the name behind the Thunderstorm Generator. Claims labeled.",
    published: "2026-10-15",
    lede: "Malcolm Bendall is an Australian inventor and geochemist. His name is attached to the Thunderstorm Generator and to a body of study material called MSAART. This page sticks to what his own foundation says and what published records show, and it keeps every claim labeled.",
    answer:
      "Malcolm Bendall is an Australian inventor and geochemist. His name is attached to the Thunderstorm Generator and to a body of study material called MSAART. This page sticks to what his own foundation says and what published records show, and it keeps every claim labeled.",
    blocks: [
      {
        heading: "The short version",
        kind: "plain",
        body: [
          "Strike Foundation, the group that publishes his notes, describes him as an “Australian inventor, geochemist and ‘prophet of nature’.” This site uses “Malcolm Bendall” or “the inventor” for him.",
          "He is the person behind the Thunderstorm Generator, a three-part add-on for small engines, and behind a larger theory about plasmoids and atoms called the Plasmoid Unification Model. Both are covered in the explainers linked below.",
        ],
      },
      {
        heading: "How his foundation describes him and his work",
        kind: "claim",
        body: [
          "Strike Foundation Guarantee Limited says it is a not-for-profit entity formed to hold, manage and commercialize the intellectual property (IP) rights of Bendall. It adds that he has instructed it to publish his IP openly, so his notes and diagrams are posted on its site.",
          "The foundation says Bendall released years of research after his work was introduced to a wide audience on the Joe Rogan Experience by Randall Carlson on November 11, 2022. It says the release includes 20 parts of draft notes: diagrams of his inventions, possible uses, initial test results and analysis of the Thunderstorm Generator, his Planetary Octave Sequences, his model of the elements, and more.",
          "These are the foundation’s statements about its own founder’s work. They are not independent findings.",
        ],
      },
      {
        heading: "His published oil-and-gas geology paper",
        kind: "plain",
        body: [
          "Strike Foundation points to a 2015 paper in The APPEA Journal, “Seeing through the dolerite — seismic imaging of petroleum systems, Tasmania, Australia.” It says Bendall led the paper and wrote it with four other geologists (Paul Heath, Clive Burrett, Andrew Stacey and Enzo Zappaterra).",
          "APPEA is Australia’s national oil and gas industry body. The paper is about underground rock layers and oil prospects. It is a different field from engine heat, water vapor or plasmoids, so it says nothing either way about the Thunderstorm Generator.",
        ],
      },
      {
        heading: "What has been measured",
        kind: "measured",
        body: [
          "No measurement tests the person. Measurements test devices. The main university test is an Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering) from 2026 that built and tested a Thunderstorm Generator retrofit.",
          "It found a lower fuel-use rate in a small-generator test and a smaller carbon monoxide (CO) reading in an idle test. Its author wrote that the work “did not conclusively validate” the inventor’s own numbers. It did not test the plasmoid theory itself.",
        ],
      },
      {
        heading: "What outside writers say",
        kind: "commentary",
        body: [
          "Brian Dunning, writing for the Skeptoid podcast on December 16, 2025, argues that the Thunderstorm Generator is an exhaust-heat riser plus water injection, and that its explanations are not physics. Our page on the critics sets out his technical points beside the supporters’ view.",
        ],
      },
      {
        heading: "How to read anything written about him",
        kind: "plain",
        body: [
          "Sort each source into one of four groups. Strike Foundation and the sellers’ sites are the inventor’s side. Skeptoid and similar pieces are outside commentary. A thesis or lab report with its method shown is a measurement. And this site’s own pages are explanation.",
          "Judge each group for what it can show. A foundation can tell you what the inventor claims. A critic can tell you where the explanation looks weak. Only a measurement can tell you what an engine did.",
        ],
      },
    ],
    sources: [
      { label: "Strike Foundation — home page (inventor’s side)", href: "https://strikefoundation.earth/" },
      { label: "Strike Foundation — Introduction, including the 2015 APPEA paper summary (inventor’s side)", href: "https://www.strikefoundation.earth/introduction" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Skeptoid #1019, “Testing the Thunderstorm Generator,” Brian Dunning, Dec 16, 2025 (outside commentary)", href: "https://skeptoid.com/episodes/1019" },
    ],
    related: [
      { href: "/explainers/is-the-thunderstorm-generator-a-scam/", label: "Is the Thunderstorm Generator a scam?" },
      { href: "/explainers/thunderstorm-generator-critics/", label: "Critics and supporters, side by side" },
      { href: "/explainers/strike-foundation-and-thunderstorm-tech/", label: "Strike Foundation, Plasmoid Power and this site" },
      { href: "/explainers/msaart/", label: "MSAART explained" },
      { href: "/explainers/plasmoid-unification-model/", label: "Plasmoid Unification Model (PUM) explained" },
      { href: "/sources/", label: "Sources" },
      { href: "/explainers/joe-rogan-randall-carlson-malcolm-bendall/", label: "Joe Rogan, Randall Carlson and Malcolm Bendall: what was said" },
    ],
    person: {
      name: "Malcolm Bendall",
      description:
        "Australian inventor and geochemist. His name is attached to the Thunderstorm Generator and to study material called MSAART (Molten Sea Ark Atomic Reconstruction Technology).",
    },
  },
  {
    slug: "is-the-thunderstorm-generator-a-scam",
    interactives: [
      { after: 2, kind: "measured-vs-claimed" },
      { after: 4, kind: "evidence-timeline" },
    ],
    title: "Is the Thunderstorm Generator a scam?",
    question: "Is the Thunderstorm Generator a scam?",
    description:
      "A plain-English answer: the Thunderstorm Generator is real hardware sold as a $735 kit with no guarantee of results. One university thesis measured modest effects; the seller’s much bigger numbers are unverified.",
    published: "2026-10-20",
    lede: "Short answer: the Thunderstorm Generator is real hardware that is sold today, as a do-it-yourself kit for small gasoline generators listed at $735 plus delivery, with no guarantee of results. One university master’s thesis measured modest effects (a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle), while the much bigger numbers on the seller’s site have not been confirmed by anyone else we could find.",
    answer:
      "Short answer: the Thunderstorm Generator is real hardware that is sold today, as a do-it-yourself kit for small gasoline generators listed at $735 plus delivery, with no guarantee of results. One university master’s thesis measured modest effects (a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle), while the much bigger numbers on the seller’s site have not been confirmed by anyone else we could find.",
    blocks: [
      {
        heading: "What “scam” would mean, and what can be checked",
        kind: "plain",
        body: [
          "A scam means taking people’s money by deceiving them. That is a question about intent, and this site has no evidence about anyone’s intent. It does not call anyone a scammer.",
          "What can be checked is more useful: whether the product exists and what you get for the money, what a measurement showed, whether the seller’s numbers have been confirmed by anyone else, and what public records say about the companies involved. This page goes through each one.",
        ],
      },
      {
        heading: "What you get for the money",
        kind: "seller",
        body: [
          "Thunderstorm.tech, the seller’s site, lists the kit at $735 in U.S. dollars plus delivery. It is made in Thailand and is meant for small gasoline generators up to about 12 kilowatts (kW), or 16 horsepower (hp). The kit includes the main retrofit unit, the ionizer and bubbler, fittings, and written instructions. The generator and the labor to fit it are not included.",
          "The seller’s own assembly instructions (February 2026) say that no warranties or guarantees are given on emission cuts or fuel savings. They say installing the kit means significant changes to the generator, so the generator maker’s warranty “will almost certainly be voided,” and that it should not be attempted without some engineering skill.",
          "The instructions also warn never to run the generator in an enclosed space, because carbon monoxide (CO) is “odorless and colorless and is deadly to humans and animals,” and to keep a fire extinguisher at hand because the fuel system is modified.",
        ],
      },
      {
        heading: "What was measured",
        kind: "measured",
        body: [
          "A 2026 master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University built and tested a Thunderstorm Generator retrofit. On a small generator under load, fuel use fell from 35.27 to 31.86 milliliters per minute, a 9.67% lower fuel-use rate. In an idle test, carbon monoxide (CO) fell by an average of 34%; carbon dioxide (CO₂) and oxygen showed no significant change.",
          "On a one-vehicle road test, fuel economy was about 8.7% better, but only 4 of 8 cylinders were covered, retrofit runs had high winds, and the manufacturer, Plasmoid Power, supplied the road-test hardware.",
          "The thesis says it “did not conclusively validate” the inventor’s fuel and emissions claims and that its results fit “a modest positive effect.”",
        ],
      },
      {
        heading: "What the seller and inventor claim",
        kind: "seller",
        body: [
          "Thunderstorm.tech reports far larger results from tests in the UK, Florida and the United Arab Emirates (UAE): for example, carbon monoxide down 97.1% in a UK test and carbon dioxide down 99.56% in a Florida test. Its kit page says the technology showed up to 98% CO and hydrocarbon reduction in UK testing. We have now read the UK Element report: it is lab-measured, Land Logical Ltd of Dartford commissioned it, and the test was at zero load with air dilution. We have not seen the full Clearwater or United Arab Emirates reports, so those stay labeled as the seller’s numbers.",
          "The university thesis did not reproduce them: it found no significant change in CO₂ or oxygen. Our page on other tests lists who ran each one.",
          "Inventor claim: Malcolm Bendall describes the device as “a proprietary plasmoid-induced and controlled atomic energy release process which allows water to be used as an atomic fuel,” as quoted by Skeptoid. No test this site cites has shown water acting as a fuel.",
        ],
      },
      {
        heading: "What critics say",
        kind: "commentary",
        body: [
          "Brian Dunning of the Skeptoid podcast (December 16, 2025) argues that the device is an exhaust heat riser plus water injection, ideas engineers have known about for over 100 years. He says an ordinary ultraviolet (UV) bulb cannot ionize air and that CO₂ is not reduced.",
          "He also writes that small gains in fuel efficiency or exhaust cleanliness are “probably true,” as long as they are small. Our critics page sets out his points beside the supporters’ view.",
        ],
      },
      {
        heading: "The business-history question",
        kind: "plain",
        body: [
          "Some people online raise Malcolm Bendall’s earlier role at Empire Energy Corporation International, a U.S.-listed company that explored for oil in Tasmania, Australia. Here is what public filings with the U.S. Securities and Exchange Commission (SEC) show.",
          "A 2008 company filing says Mr. Bendall was a founding director of Great South Land Minerals Limited, was appointed chief executive officer (CEO) and board chairman of Empire Energy on June 4, 2004, and served in that role until August 2007. The same filing says the board appointed him CEO again in March 2008.",
          "A company press release filed with the SEC in 2010 says David Villarreal Jr. replaced Mr. Bendall as chairman in September 2010, and that Mr. Bendall kept his role as CEO.",
          "In September 2019 the SEC revoked the registration of the company’s stock, finding that it had not filed any periodic reports since the period ended September 30, 2010. The company consented to the order without admitting or denying the findings. The order concerns the company and does not name any person.",
          "These records are about a past oil-exploration company. They do not show whether the Thunderstorm Generator works; only testing can do that.",
        ],
      },
      {
        heading: "Questions to ask before buying",
        kind: "plain",
        body: [
          "Can I see the full test reports, including who ran each test and who paid for it?",
          "What, if anything, is guaranteed? The seller’s instructions say emission cuts and fuel savings are not.",
          "Am I willing to lose my generator’s warranty and modify its fuel system?",
          "Can I measure the result myself, for example by weighing fuel before and after, and reading carbon monoxide (CO) with an exhaust analyzer?",
          "Can I run it safely outdoors, away from people, with a fire extinguisher at hand?",
          "Disclosure: this site sells no kits. Its owner offers install labor by inquiry for kits people already own (see Services).",
        ],
      },
      {
        heading: "Bottom line",
        kind: "plain",
        body: [
          "The Thunderstorm Generator is a real product, sold with clear disclaimers. One university test found a real but modest effect. The big numbers come from the seller and have not been confirmed by anyone else we could find.",
          "If you buy one, treat it as an experiment, not a guaranteed saving, and measure it yourself.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the Thunderstorm Generator a scam?",
        a: "This site has no evidence about anyone’s intent and does not call it a scam. The hardware is real and sold as a $735 kit plus delivery, with no guarantee of results. One university master’s thesis measured modest effects; the seller’s much bigger numbers are unverified.",
      },
      {
        q: "How much does the Thunderstorm Generator kit cost?",
        a: "Thunderstorm.tech lists the kit at $735 in U.S. dollars plus delivery, for small gasoline generators up to about 12 kilowatts (kW). The generator and fitting labor are not included.",
      },
      {
        q: "What did the university test measure?",
        a: "An Embry-Riddle Aeronautical University master’s thesis (2026) measured a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle, with no significant change in carbon dioxide (CO₂) or oxygen.",
      },
      {
        q: "Does the kit come with a warranty?",
        a: "The seller’s assembly instructions (February 2026) say no warranties or guarantees are given on emission cuts or fuel savings, and that fitting the kit will almost certainly void the generator maker’s warranty.",
      },
    ],
    sources: [
      { label: "Thunderstorm.tech — TSG Kits (seller’s site: price, contents)", href: "https://thunderstorm.tech/tsg-kits" },
      { label: "Plasmoid Power — Thunderstorm Generator Assembly Instructions, February 2026 (seller: disclaimer and warnings)", href: "https://thunderstorm.tech/tsg-kits/Assembly%20Instructions%20-%202026.pdf" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Thunderstorm.tech — Test Results (seller claim)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Skeptoid #1019, “Testing the Thunderstorm Generator,” Brian Dunning, Dec 16, 2025 (outside commentary)", href: "https://skeptoid.com/episodes/1019" },
      { label: "SEC filing: Empire Energy Corporation International, Form 8-K, March 26, 2008 (public record)", href: "https://www.sec.gov/Archives/edgar/data/788206/000119312508065827/d8k.htm" },
      { label: "SEC filing: Empire Energy press release, Exhibit 99.1, 2010 (public record)", href: "https://www.sec.gov/Archives/edgar/data/788206/000107878210002258/empire8k100410ex991.htm" },
      { label: "SEC order revoking registration of Empire Energy Corporation International, Release No. 86921, Sept 10, 2019 (public record)", href: "https://www.sec.gov/Archives/edgar/data/788206/999999999719006769/filename1.pdf" },
    ],
    related: [
      { href: "/explainers/thunderstorm-generator-critics/", label: "Critics and supporters, side by side" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/services/", label: "Services: install labor by inquiry" },
      { href: "/explainers/thunderstorm-tech-test-results/", label: "Thunderstorm.tech test results, explained" },
    ],
  },
  {
    slug: "thunderstorm-generator-kit",
    interactives: [{ after: 5, kind: "measured-vs-claimed" }],
    title: "Thunderstorm Generator kit: price, what’s included and what to know",
    question: "How much is the Thunderstorm Generator kit, and what do you get?",
    description:
      "The Thunderstorm Generator kit in plain English: $735 plus delivery, what is in the box, what it fits, the seller’s own warnings, what installing it involves, and what measurement shows.",
    published: "2026-10-21",
    lede: "The Thunderstorm Generator kit is sold through Thunderstorm.tech for $735 in U.S. dollars plus delivery, for small gasoline generators up to about 12 kilowatts (kW). It comes with no guarantee of fuel or emission results, and the one university test this site cites measured modest effects: a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle.",
    answer:
      "The Thunderstorm Generator kit is sold through Thunderstorm.tech for $735 in U.S. dollars plus delivery, for small gasoline generators up to about 12 kilowatts (kW). It comes with no guarantee of fuel or emission results, and the one university test this site cites measured modest effects: a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle.",
    blocks: [
      {
        heading: "Price and how to order",
        kind: "seller",
        body: [
          "Thunderstorm.tech lists the kit at $735 in U.S. dollars plus a delivery charge. There is no online checkout: you send a quotation request with your full delivery address, the seller sends a formal quote including freight, and the kit ships by courier after payment.",
          "Kits are made and held in stock in Thailand and shipped worldwide, according to the seller.",
        ],
      },
      {
        heading: "What is in the box",
        kind: "seller",
        body: [
          "The seller says every part, fitting and instruction needed for the retrofit is included. The generator itself and the labor to fit it are not.",
        ],
        table: {
          caption: "Kit contents, as listed by the seller",
          head: ["Part", "What the seller says it is"],
          rows: [
            ["Retrofit unit (the “Vajra” or vortex)", "The main unit, pre-welded, fitted to the generator’s exhaust. The instructions describe it as two sets of nested spheres joined by a nest of tubes."],
            ["Ionizer and bubbler", "The air ionizer and the water bubbler (plasmoid generator). The instructions say the bubbler has a diffuser and a steel wool catalyst."],
            ["Fittings and hardware", "Brackets, seals, connectors, copper tubing and high-temperature sealant. The instructions also list an aluminum sheet used as a shield."],
            ["Instructions", "A written assembly guide (February 2026) and a video build series."],
          ],
        },
      },
      {
        heading: "What it fits",
        kind: "seller",
        body: [
          "The kit page says the kit is purpose-built for small gasoline (petrol) generators up to about 12 kW, or 16 horsepower (hp). It is not sold on that page as a car kit.",
          "The university thesis did run a one-vehicle road test, on a 1989 Chevrolet Blazer, using hardware the manufacturer, Plasmoid Power, supplied. That was a research setup, not this kit.",
        ],
      },
      {
        heading: "The seller’s own warnings",
        kind: "seller",
        body: [
          "The assembly instructions say no warranties or guarantees are given on emission cuts or fuel savings, and that neither Plasmoid Power Limited nor Alpha Prospects Limited will be liable.",
          "They say installation means significant changes to the generator, so the generator maker’s warranty “will almost certainly be voided,” and that it needs some engineering skill.",
          "They warn never to run the generator in an enclosed space, because carbon monoxide (CO) is “odorless and colorless and is deadly to humans and animals.” They also say to keep a fire extinguisher at hand and that the unit runs at very high temperatures.",
        ],
      },
      {
        heading: "What installing it involves",
        kind: "plain",
        body: [
          "From the seller’s instructions: drain the fuel, remove the muffler, and raise the fuel tank on threaded rods. Some generators may need a wheel removed or a small piece of frame cut out.",
          "The main unit bolts to the exhaust port with high-temperature sealant that, the instructions say, cannot be removed after it has been heated. The carburetor comes off so an inlet piece can fit between it and the engine, and you may need to source your own bolts. A plasmoid water-vapor mix is then fed into the intake after the carburetor.",
          "To run it: fill the bubbler about two-thirds with water, plug in the ionizer bulb, run the engine for about ten minutes, then open the valve very slowly and adjust the throttle.",
          "One detail differs between the seller’s documents: the instructions say the vapor goes in after the carburetor, while the seller’s test-results page says ahead of it.",
        ],
      },
      {
        heading: "What measurement shows",
        kind: "measured",
        body: [
          "A 2026 master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University measured a 9.67% lower fuel-use rate on a small generator under load and about 34% less carbon monoxide (CO) at idle. Carbon dioxide (CO₂) and oxygen showed no significant change.",
          "The thesis says it “did not conclusively validate” the inventor’s fuel and emissions claims and that its results fit “a modest positive effect.”",
        ],
      },
      {
        heading: "What the seller says it does",
        kind: "seller",
        body: [
          "The kit page says the same technology has shown up to 98% CO and hydrocarbon reduction in government-certified UK testing, and a fuel-efficiency improvement in an Embry-Riddle study it dates to 2025. The thesis this site cites is dated 2026.",
          "Our page on the Thunderstorm.tech test results goes through each of the seller’s tests and what is missing from them.",
        ],
      },
      {
        heading: "Questions to ask before buying",
        kind: "plain",
        body: [
          "Is my generator under about 12 kW, and am I willing to lose its warranty and cut into its fuel and exhaust systems?",
          "Can I measure it myself before and after, for example by weighing fuel and reading carbon monoxide (CO) with an exhaust analyzer?",
          "Can I run it safely outdoors, away from people, with a fire extinguisher at hand?",
          "Can the seller share full test reports, including who ran and paid for each test?",
        ],
      },
      {
        heading: "Disclosure",
        kind: "plain",
        body: [
          "This site sells no kits and is not a dealer. Its owner offers install and setup labor by inquiry, with a written estimate, for people who already own a kit or buy one themselves (see Services).",
        ],
      },
    ],
    faq: [
      { q: "How much does the Thunderstorm Generator kit cost?", a: "Thunderstorm.tech lists it at $735 in U.S. dollars plus delivery. You request a quote, the seller confirms freight, and the kit ships after payment." },
      { q: "Will the Thunderstorm Generator kit fit my car?", a: "The seller’s kit page says the kit is built for small gasoline generators up to about 12 kilowatts (kW), or 16 horsepower (hp). It is not sold there as a car kit." },
      { q: "Does the kit come with a warranty?", a: "The seller’s instructions say no warranties or guarantees are given on emission cuts or fuel savings, and that fitting it will almost certainly void the generator maker’s warranty." },
      { q: "Does the Thunderstorm Generator kit work?", a: "One university master’s thesis measured a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle. The seller’s much larger numbers have not been confirmed by anyone else we could find." },
    ],
    sources: [
      { label: "Thunderstorm.tech — TSG Kits (seller: price, contents, fit)", href: "https://thunderstorm.tech/tsg-kits" },
      { label: "Plasmoid Power — Thunderstorm Generator Assembly Instructions, February 2026 (seller: warnings, installation)", href: "https://thunderstorm.tech/tsg-kits/Assembly%20Instructions%20-%202026.pdf" },
      { label: "Thunderstorm.tech — Test Results (seller claim)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
    ],
    related: [
      { href: "/explainers/is-the-thunderstorm-generator-a-scam/", label: "Is the Thunderstorm Generator a scam?" },
      { href: "/explainers/thunderstorm-tech-test-results/", label: "Thunderstorm.tech test results, explained" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
      { href: "/services/", label: "Services: install labor by inquiry" },
    ],
  },
  {
    slug: "joe-rogan-randall-carlson-malcolm-bendall",
    interactives: [{ after: 3, kind: "evidence-timeline" }],
    title: "Joe Rogan, Randall Carlson and Malcolm Bendall: what was said",
    question: "What did Randall Carlson say about Malcolm Bendall on the Joe Rogan Experience?",
    description:
      "Episode #1897 of the Joe Rogan Experience (November 10, 2022) is where many people first heard of Malcolm Bendall. What Randall Carlson said, with timestamps, and what has been measured since.",
    published: "2026-10-21",
    lede: "Many people first heard of Malcolm Bendall on episode #1897 of the Joe Rogan Experience, released November 10, 2022, when guest Randall Carlson described Bendall’s work in a conversation with Graham Hancock. Bendall was not a guest on that episode; Carlson relayed claims that this site has not verified, and since then one university thesis has measured modest effects from Thunderstorm Generator hardware.",
    answer:
      "Many people first heard of Malcolm Bendall on episode #1897 of the Joe Rogan Experience, released November 10, 2022, when guest Randall Carlson described Bendall’s work in a conversation with Graham Hancock. Bendall was not a guest on that episode; Carlson relayed claims that this site has not verified, and since then one university thesis has measured modest effects from Thunderstorm Generator hardware.",
    blocks: [
      {
        heading: "What the episode was",
        kind: "plain",
        body: [
          "Episode #1897 of the Joe Rogan Experience lists two guests: Graham Hancock, an author, and Randall Carlson, a researcher. It was released on November 10, 2022, and runs 2 hours 53 minutes. Most of it is about ancient history.",
          "Strike Foundation’s media page lists the episode and says Carlson introduces Malcolm Bendall and his technology in it. Strike Foundation’s home page gives the date as November 11, 2022.",
        ],
      },
      {
        heading: "What Randall Carlson said",
        kind: "claim",
        body: [
          "These are Carlson’s statements, relayed from Bendall’s side. Times are approximate, from a machine-made transcript of the episode.",
          "About 1:20:42: he describes Bendall as “the man I’ve been talking to for the last seven years.”",
          "About 1:21:23: he shows “a generator that has no moving parts” and says “it’s all based on geometry.”",
          "About 1:21:58: he says he had been asked not to talk about it until patents and licensing were in place.",
          "About 1:23:34: he says Mazda, the Japanese carmaker, “is getting ready to do a 25 million dollar testing” of prototypes meant to retrofit engines. We could not find any public statement from Mazda about this.",
          "About 1:24:05: he says over 100 patents had been developed, and reads a description of plasmoids as working like an “atomic battery.”",
          "About 1:25:08: he says the laboratory is in the Maldives.",
        ],
      },
      {
        heading: "What a critic says about it",
        kind: "commentary",
        body: [
          "Brian Dunning of the Skeptoid podcast (December 16, 2025) writes that many people learned about the Thunderstorm Generator from Carlson’s appearance on the podcast in November 2022. He argues the device is an exhaust heat riser plus water injection, and that small gains are “probably true” as long as they are small.",
        ],
      },
      {
        heading: "What has been measured since",
        kind: "measured",
        body: [
          "A 2026 master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University tested Thunderstorm Generator retrofit hardware. It measured a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle, with no significant change in carbon dioxide (CO₂) or oxygen. A one-vehicle road test showed about 8.7% better economy, using hardware the manufacturer, Plasmoid Power, supplied.",
          "The seller, Thunderstorm.tech, reports much larger results. Our page on those test results explains what they show and what is missing.",
        ],
      },
      {
        heading: "How to read the episode",
        kind: "plain",
        body: [
          "The episode is a conversation, not a test. Patents, the Mazda testing and the laboratory location are claims a guest relayed on air. What can be checked today is the measured fuel and exhaust data, and that points to a real but modest effect.",
        ],
      },
    ],
    faq: [
      { q: "Which Joe Rogan episode talked about Malcolm Bendall?", a: "Episode #1897, with Graham Hancock and Randall Carlson, released November 10, 2022. Carlson describes Bendall’s work about one hour and twenty minutes in." },
      { q: "Was Malcolm Bendall a guest on episode #1897?", a: "No. The listed guests were Graham Hancock and Randall Carlson. Carlson described Bendall’s work." },
      { q: "Has anything Carlson described been measured?", a: "A 2026 Embry-Riddle Aeronautical University master’s thesis measured a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle from Thunderstorm Generator hardware. The patents, Mazda testing and laboratory claims have not been verified by this site." },
    ],
    sources: [
      { label: "Spotify — The Joe Rogan Experience #1897, Graham Hancock & Randall Carlson (Nov 10, 2022)", href: "https://open.spotify.com/episode/2xvmTo09BFMd6tJfJPmmvT" },
      { label: "JRE Podcast — episode listing #1897 (date, length, guests)", href: "https://www.jrepodcast.com/episode/joe-rogan-experience-1897-graham-hancock-randall-carlson/" },
      { label: "Podscripts — machine transcript of #1897 (timestamps)", href: "https://podscripts.co/podcasts/the-joe-rogan-experience/1897-graham-hancock-randall-carlson" },
      { label: "Strike Foundation — External media (inventor’s side)", href: "https://www.strikefoundation.earth/media" },
      { label: "Strike Foundation — home page (inventor’s side)", href: "https://strikefoundation.earth/" },
      { label: "Skeptoid #1019, “Testing the Thunderstorm Generator,” Brian Dunning, Dec 16, 2025 (outside commentary)", href: "https://skeptoid.com/episodes/1019" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
    ],
    related: [
      { href: "/explainers/who-is-malcolm-bendall/", label: "Who is Malcolm Bendall?" },
      { href: "/explainers/is-the-thunderstorm-generator-a-scam/", label: "Is the Thunderstorm Generator a scam?" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
    ],
  },
  {
    slug: "thunderstorm-tech-test-results",
    interactives: [{ after: 6, kind: "measured-vs-claimed" }],
    title: "Thunderstorm.tech test results, explained",
    question: "What do the Thunderstorm.tech test results show, and can they be trusted?",
    description:
      "The seller’s Thunderstorm Generator test results in plain English: Dartford, Clearwater, Star Cement and Test 13, what each reports, what is missing, how to read “+6,833% oxygen,” and how they compare with the university thesis.",
    published: "2026-10-21",
    lede: "Thunderstorm.tech, the seller’s site, reports four tests with very large results, such as carbon monoxide (CO) down 97–98% in two of them and oxygen up 6,833% in one. These are the seller’s numbers: the page does not include full reports, who paid, or complete units, and the one university thesis we cite measured much smaller changes.",
    answer:
      "Thunderstorm.tech, the seller’s site, reports four tests with very large results, such as carbon monoxide (CO) down 97–98% in two of them and oxygen up 6,833% in one. These are the seller’s numbers: the page does not include full reports, who paid, or complete units, and the one university thesis we cite measured much smaller changes.",
    blocks: [
      {
        heading: "What the page claims overall",
        kind: "seller",
        body: [
          "The page is headed “Independently Tested. Independently Verified. Three Continents.” It says carbon monoxide was cut by up to 98% and carbon dioxide (CO₂) by up to 99.9%, and that oxygen rose in every test because pollutants are “converted directly into oxygen.”",
          "The largest CO₂ figure in its own tables is 99.56% (Clearwater). The 99.9% figure in its tables is for volatile organic compounds (VOCs) at Dartford.",
        ],
      },
      {
        heading: "The four tests, as reported",
        kind: "seller",
        body: [
          "Selected rows from the seller’s tables, copied as published. “—” means the cell is blank on the seller’s page.",
        ],
        table: {
          caption: "Thunderstorm.tech test results, as reported by the seller",
          head: ["Test", "Gas or measure", "Without device", "With device", "Reported change"],
          rows: [
            ["Dartford, UK, June 28, 2024", "Carbon monoxide (CO)", "12,010 mg/m³", "350 mg/m³", "−97.1%"],
            ["Dartford, UK", "Oxygen", "0.15% by volume", "10.40% by volume", "+6,833.3%"],
            ["Dartford, UK", "Water vapor", "4.20% by volume", "2.40% by volume", "−42.85%"],
            ["Clearwater, Florida, June 24, 2024", "Carbon dioxide (CO₂)", "11.6 (no unit)", "0.05 (no unit)", "−99.56%"],
            ["Clearwater, Florida", "Oxygen", "—", "20.17 (no unit)", "+1,361.59%"],
            ["Clearwater, Florida", "Fuel run time", "10 ml / hrs", "264", "+19.45%"],
            ["Star Cement, United Arab Emirates (UAE), Dec 5–6, 2024", "Carbon dioxide (CO₂)", "8.40% by volume", "1.40% by volume", "−83.33%"],
            ["Star Cement, UAE", "Carbon monoxide (CO)", "0.10% by volume", "0.10% by volume", "0.00%"],
            ["Star Cement, UAE", "Oxygen (outside air: 21.07%)", "9.12% by volume", "20.43% by volume", "+124.01%"],
          ],
        },
      },
      {
        heading: "Who ran each test, and what is missing",
        kind: "plain",
        body: [
          "Dartford, UK: Element Materials Technology tested a Honda 5500CL generator at zero load. Land Logical Ltd of Dartford commissioned the test. Oxygen was 10.4% with the device and 0.15% without it, which shows air dilution. Carbon monoxide (CO) is still about 94% lower after that dilution is corrected. Nitrogen oxides (NOx) were not lower. The seller’s page shows an image it calls the original source document; the full report is on the Strike Foundation test-reports page.",
          "Clearwater, Florida: a generator at 60 hertz (Hz) under a 2,400 watt (W) load. The tester is not named. Several cells have no unit or no before value, so some of the percentages cannot be checked from the table.",
          "Star Cement, UAE: a Honda 5 kW gasoline engine at the company’s Al Nakla Mines Workshop, run in partnership with Strike Foundation (UK), per the page.",
          "Test 13: Plasmoid Power’s own test on a 5,500 W generator under a 2,200 W load, five runs over four hours. The page says it is self-certified, signed by the company’s chief executive. The first run was left out of the averages, and hydrocarbons went up. The page gives no numbers for this test.",
        ],
      },
      {
        heading: "How to read “+6,833% oxygen”",
        kind: "plain",
        body: [
          "The number comes from the Dartford table: oxygen went from 0.15% to 10.40% of the exhaust sample. That is a rise of about 10 percentage points. Because the starting value is so small, the same rise works out to a percent change of about 6,833%. The seller’s own Star Cement table lists ordinary outside air at 21.07% oxygen.",
          "A gas analyzer reports concentration: how much of each gas is in the sample, not how much the engine made. A sample with more oxygen and less of everything else would also look this way if outside air mixed into it. The full Element report notes air dilution: oxygen was 10.4% with the device and 0.15% without it, at zero load. Carbon monoxide is still about 94% lower after that dilution is corrected. Nitrogen oxides were not lower.",
        ],
      },
      {
        heading: "How the university thesis compares",
        kind: "measured",
        body: [
          "A 2026 master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University measured carbon monoxide (CO) about 34% lower at idle, with no significant change in carbon dioxide (CO₂) or oxygen, and a 9.67% lower fuel-use rate on a small generator.",
          "So the thesis agrees that CO fell, but by far less, and it did not see the large CO₂ and oxygen changes the seller reports. Different engines, loads, analyzers and methods may explain part of the gap.",
        ],
      },
      {
        heading: "What would make these results checkable",
        kind: "plain",
        body: [
          "Full reports for each test, naming the engine, the load, the analyzer, its calibration and who paid. Units on every number, and before values that are not blank. Raw readings, not just averages.",
          "Most of all, a repeat by a lab with no stake in the result. The thesis author recommends third-party validation by a nationally recognized testing laboratory.",
        ],
      },
    ],
    faq: [
      { q: "Are the Thunderstorm.tech test results independent?", a: "The seller calls them independent. The UK Element test was commissioned by Land Logical Ltd and run by Element Materials Technology at zero load. We still could not check who paid for Clearwater, and Test 13 is self-certified by Plasmoid Power." },
      { q: "What does “+6,833% oxygen” mean?", a: "In the Dartford table, oxygen in the exhaust sample went from 0.15% to 10.40%, about 10 percentage points. Because the starting value is tiny, the percent change is about 6,833%." },
      { q: "Did the university test confirm the seller’s results?", a: "No. The Embry-Riddle master’s thesis (2026) measured carbon monoxide (CO) about 34% lower at idle and no significant change in carbon dioxide (CO₂) or oxygen." },
    ],
    sources: [
      { label: "Thunderstorm.tech — Test Results (seller claim; all tables quoted)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
    ],
    related: [
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests: who ran each one" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
      { href: "/explainers/is-the-thunderstorm-generator-a-scam/", label: "Is the Thunderstorm Generator a scam?" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
    ],
  },
  {
    slug: "thunderstorm-generator-critics",
    interactives: [{ after: 99, kind: "evidence-timeline" }],
    title: "Thunderstorm Generator critics and supporters, side by side",
    question: "What do critics and supporters of the Thunderstorm Generator say?",
    description:
      "Critics and supporters of the Thunderstorm Generator, side by side and labeled. The Embry-Riddle thesis is the measured anchor; the Skeptoid critique and the inventor’s claims are shown as such.",
    published: "2026-10-15",
    lede: "This is the deep roundup: what the critics say, what the supporters say, and what a university test measured. For the short answer to “is it a scam?”, see our plain verdict page. This page lays out what the critics say, what the supporters say, and what a university test measured. Each part is labeled so you can weigh it yourself.",
    answer:
      "Critics and supporters disagree about the Thunderstorm Generator. A 2026 Embry-Riddle master’s thesis measured a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) at idle. For the short answer to “is it a scam?”, see the plain verdict page.",
    blocks: [
      {
        heading: "What “hoax” would mean",
        kind: "plain",
        body: [
          "A hoax is deliberate fakery. This site has no evidence about anyone’s intent and does not judge people.",
          "What can be checked is narrower and more useful: what a meter read, and whether the stated explanation fits what is known about engines. That is the test this page uses.",
        ],
      },
      {
        heading: "The measured anchor: the Embry-Riddle thesis",
        kind: "measured",
        body: [
          "A 2026 master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University built a Thunderstorm Generator retrofit and tested it. Fuel was weighed and timed. Exhaust was read with a five-gas analyzer.",
          "On a small generator under load, with the water-vapor (cold-gas) system on, fuel use fell from 35.27 to 31.86 milliliters per minute, a 9.67% drop. With the device fitted but that air line off, fuel use was about 3% higher than the control: 36.34 milliliters per minute against 35.27. On a 1989 Chevrolet Blazer road loop, fuel economy was about 8.7% better, but the retrofit covered only four of eight cylinders and the retrofit runs had high winds.",
          "In an idle test of the small generator, carbon monoxide (CO) fell by an average of 34%. Carbon dioxide (CO₂) and oxygen showed no significant change, which the thesis says contradicts the inventor’s claims. Hydrocarbons showed no significant correlation.",
          "The thesis says it “did not conclusively validate” the inventor’s fuel and emissions claims, that its results fit “a modest positive effect,” and that the system “should not be entirely dismissed.”",
        ],
      },
      {
        heading: "The supporters’ view",
        kind: "claim",
        body: [
          "In the inventor’s model, bubbles collapsing in the bubbler form tiny plasmoids. In the final unit, exhaust heat and these plasmoids interact, and carbon in the exhaust is converted into oxygen and other elements. The device is designed to use more of the fuel instead of sending heat and carbon out the tailpipe.",
          "Thunderstorm.tech, the seller’s site, reports much larger numbers than the thesis: for example, carbon dioxide down by up to 99.9% and oxygen up sharply in tests on three continents. The thesis author notes that the original creators reported fuel gains of about 20%.",
          "These are claims by the inventor’s side. Our page on other tests shows who ran each one.",
        ],
      },
      {
        heading: "The Skeptoid critique",
        kind: "commentary",
        body: [
          "Brian Dunning (Skeptoid, December 16, 2025) makes several technical points. First, he says an ordinary ultraviolet (UV) bulb gives off light that is too weak to ionize air, so the first chamber does not ionize anything. Second, he says the cavitation behind plasmoid formation needs about 80–100 pounds per square inch (psi) of suction, while an engine’s vacuum is only about 4–10 psi.",
          "Third, he says the last chamber is a plain heat exchanger that warms the intake air. He concludes the whole device is an exhaust heat riser plus water injection, which engineers have known about for over 100 years, and that it only suits simple carbureted engines.",
          "He also writes that small gains in fuel efficiency or exhaust cleanliness are “probably true,” as long as they are small, and that the device works best with the engine at light load, when engine vacuum is highest. He adds that CO₂ is not reduced.",
        ],
      },
      {
        heading: "Where the two sides overlap",
        kind: "plain",
        body: [
          "The thesis and the critic agree on several things. Both describe heat recovery from the exhaust and added water vapor as the working parts. Both treat any fuel gain as modest. Both say CO₂ does not fall.",
          "They differ on what the heat-and-vapor effect is called. The inventor’s side says plasmoids. The critic says it is ordinary physics. The thesis did not test for plasmoids, so it cannot settle that point. They also differ on load: the thesis says the bubbler works only when the engine is loaded and is ineffective at idle, while the critic says engine suction is highest at idle and the device fades under load. Tests across several loads would help.",
        ],
      },
      {
        heading: "What would settle it",
        kind: "plain",
        body: [
          "The thesis author recommends more testing with a corrected design, all cylinders covered, calm weather, and better instruments, plus third-party validation by a nationally recognized testing laboratory.",
          "A strong test would also switch each part on and off one at a time. That would show whether the water vapor, the heat exchange, or something else accounts for the change. This site will add such results if they are published.",
        ],
      },
    ],
    sources: [
      { label: "Hall, W. (2026), “Plasmoid Vortex System Retrofit…,” Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Skeptoid #1019, “Testing the Thunderstorm Generator,” Brian Dunning, Dec 16, 2025 (outside commentary)", href: "https://skeptoid.com/episodes/1019" },
      { label: "Thunderstorm.tech — Test Results (inventor’s side)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Strike Foundation — Introduction (inventor’s side)", href: "https://www.strikefoundation.earth/introduction" },
    ],
    related: [
      { href: "/explainers/is-the-thunderstorm-generator-a-scam/", label: "Is the Thunderstorm Generator a scam?" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "The Embry-Riddle test explained" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
      { href: "/sources/", label: "Sources" },
    ],
  },
  {
    slug: "other-thunderstorm-generator-tests",
    interactives: [{ after: 2, kind: "evidence-timeline" }],
    title: "Other Thunderstorm Generator tests: who ran each one",
    question: "What other tests of the Thunderstorm Generator exist, and who ran and paid for them?",
    description:
      "Thunderstorm Generator tests in plain English: the university thesis, a UK laboratory report, a 2026 development test in India described without its figures, and seller-reported tests whose full reports we have not read.",
    published: "2026-10-15",
    lede: "Several tests of the Thunderstorm Generator have been published. This page lists each one with who ran it, who paid, and what kind of result it is. The university thesis is shown first. A UK laboratory report we have read comes next, then a 2026 development test in India that we describe without copying its figures. Seller-side tests whose full reports we have not read come last.",
    answer:
      "Several tests of the Thunderstorm Generator have been published. This page lists each one with who ran it, who paid, and what kind of result it is. The university thesis is shown first. A UK laboratory report we have read comes next, then a 2026 development test in India that we describe without copying its figures. Seller-side tests whose full reports we have not read come last.",
    blocks: [
      {
        heading: "Measured: the university thesis",
        kind: "measured",
        body: [
          "These three tests are from one master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University (2026). For the road test, the main vortex unit, piping and bubbler were supplied by Plasmoid Power, the seller.",
        ],
        table: {
          caption: "Embry-Riddle thesis tests",
          head: ["Test", "Who ran it", "Who paid", "What was measured", "Result"],
          rows: [
            [
              "Idle exhaust test, small generator, 10 runs each way",
              "Walker Hall, Master of Systems Engineering student, with faculty advisers named in the thesis",
              "Not stated in the thesis text we read",
              "Exhaust gases from a Troy-Bilt 5550 generator at idle inside a trailer, read with a five-gas analyzer",
              "Carbon monoxide (CO) down by an average of 34%. Carbon dioxide (CO₂) and oxygen: no significant change.",
            ],
            [
              "Fuel test, small generator under load (about 2,760 W)",
              "Same",
              "Not stated in the thesis text we read",
              "Gasoline weighed and timed on each run, baseline versus retrofit with the water-vapor (cold-gas) air line on, and with that air line off",
              "Air line on: 35.27 mL/min down to 31.86 mL/min, 9.67% lower. Air line off: 36.34 mL/min, about 3% higher than the control.",
            ],
            [
              "Road test, 1989 Chevrolet Blazer, 10 runs each way",
              "Same",
              "Not stated in the thesis text we read",
              "Fuel tank weighed before and after a 32.2 km (about 20 mile) loop",
              "About 8.7% better kilometers per liter. Only 4 of 8 cylinders were covered, and retrofit runs had high winds.",
            ],
          ],
        },
      },
      {
        heading: "Dartford, UK: lab-measured, seller-commissioned",
        kind: "lab",
        body: [
          "Element Materials Technology tested a Honda 5500CL generator at zero load. Land Logical Ltd of Dartford commissioned the test. The laboratory measured concentrations only, with no exhaust flow and no fuel flow.",
          "Oxygen was 10.4% with the device and 0.15% without it, which shows air mixed into the sample. Carbon monoxide (CO) is still about 94% lower after that dilution is corrected. Nitrogen oxides (NOx) were not lower.",
        ],
      },
      {
        heading: "India, 2026: a development test, described without its figures",
        kind: "plain",
        body: [
          "On 17 and 18 April 2026, ICAT, a testing laboratory in Manesar, India, ran a development test of a Thunderstorm Generator on a gasoline generator. Rockpecker Private Limited paid for the test.",
          "In our own words: the report describes lower fuel use and lower carbon monoxide (CO) and hydrocarbons (HC), with higher nitrogen oxides (NOx). It is a development test, not a certification. We are not copying tables, quotations, or figures from that report. Read it on the Strike Foundation test-reports page.",
        ],
      },
      {
        heading: "Reported by the inventor’s side: three tests we have not read in full",
        kind: "claim",
        body: [
          "These three tests are published on Thunderstorm.tech, the seller’s site. We have not seen the full original reports for them. The UK Element test is in the section above, because that report has now been read. We list these three as reported by the inventor’s side, not as measurements we can vouch for. The site describes them as independent and certified. We could not check who paid for them.",
        ],
        table: {
          caption: "Tests reported on Thunderstorm.tech whose full reports we have not read",
          head: ["Test", "Who ran it", "Who paid", "What was measured", "Result as reported"],
          rows: [
            [
              "Clearwater, Florida, June 24, 2024",
              "Not named on the page",
              "Not stated on the page",
              "Exhaust gases and fuel run time, base-load generator at 60 Hz under a 2,400 W load",
              "CO₂ −99.56%, CO −98.00%, nitrogen oxides −95.14%, hydrocarbons −77.47%, fuel run time +19.45%. Units are unclear in the page’s table.",
            ],
            [
              "Star Cement, United Arab Emirates (UAE), December 5–6, 2024",
              "Described as run in partnership with Strike Foundation (UK)",
              "Not stated on the page",
              "Ambient air, plain exhaust and treated exhaust on a Honda 5 kW gasoline engine",
              "CO₂ −83.33%, hydrocarbons −77.30%, nitrogen oxides −79.66%. CO unchanged at 0.10%. Oxygen 9.12% to 20.43%.",
            ],
            [
              "Plasmoid Power’s own test program (Test 13)",
              "Plasmoid Power, signed by its chief executive; the page calls it self-certified",
              "Not stated on the page",
              "Five-gas analyzer on a 5,500 W generator under a 2,200 W load, five runs over four hours",
              "CO₂, CO and nitrogen oxides “almost eliminated,” oxygen near air level. Hydrocarbons rose. The first run was left out of the averages.",
            ],
          ],
        },
      },
      {
        heading: "How the results compare",
        kind: "plain",
        body: [
          "The numbers differ a lot from test to test. CO fell by 34% in the thesis, by 97–98% in two seller-side tests, and not at all in the UAE test. CO₂ and oxygen did not change in the thesis, but moved sharply in the seller-side tests.",
          "Different engines, loads, analyzers and test methods can explain differences. They also mean no single number tells the whole story. A gas analyzer reports concentration, which is how much of a gas is in each sample. It does not by itself show how much gas the engine made.",
        ],
      },
      {
        heading: "What we could not verify",
        kind: "plain",
        body: [
          "The Clearwater page does not name who ran the test. We did not find the original data behind the UAE trial beyond the summary table. The Element report is a separate case: we have read it, and it is labeled lab-measured, seller-commissioned above.",
          "If you hold a full report, send it to us and we will read it and update this page.",
        ],
      },
    ],
    sources: [
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Thunderstorm.tech — Test Results (inventor’s side)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Strike Foundation — test reports (Element 2024 and ICAT 2026)", href: "https://www.strikefoundation.earth/test-reports" },
      { label: "Plasmoid Power — Test Results (inventor’s side)", href: "https://plasmoid-power.com/test-results" },
    ],
    related: [
      { href: "/explainers/how-could-the-thunderstorm-generator-work/", label: "How could the Thunderstorm Generator actually work?" },
      { href: "/explainers/why-oxygen-in-the-exhaust-doesnt-mean-its-clean/", label: "Why 20% oxygen in the exhaust doesn’t mean it’s clean" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "The Embry-Riddle test explained" },
      { href: "/explainers/thunderstorm-generator-critics/", label: "Critics and supporters, side by side" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
      { href: "/sources/", label: "Sources" },
      { href: "/explainers/thunderstorm-tech-test-results/", label: "Thunderstorm.tech test results, explained" },
      { href: "/explainers/element-test-thunderstorm-generator/", label: "Element test of the Thunderstorm Generator" },
      { href: "/explainers/icat-thunderstorm-generator-test/", label: "ICAT Thunderstorm Generator test" },
    ],
  },
  {
    slug: "can-water-be-a-fuel",
    title: "Can water be a fuel?",
    question: "Can water be used as a fuel? What did the Thunderstorm Generator test show?",
    description:
      "Why water is not a fuel in ordinary physics, how electrolysis fits, what water can do inside an engine, and where the inventor’s “water as atomic fuel” claim stands. Labeled; the test did not show it.",
    published: "2026-10-15",
    lede: "Water cannot be burned for energy. That is ordinary physics, and it is where this page starts. It then shows what water can do in an engine, what the inventor claims about “water as an atomic fuel,” and what the test measured.",
    answer:
      "Water cannot be burned for energy. That is ordinary physics, and it is where this page starts. It then shows what water can do in an engine, what the inventor claims about “water as an atomic fuel,” and what the test measured.",
    blocks: [
      {
        heading: "The plain answer: water is what is left after hydrogen burns",
        kind: "plain",
        body: [
          "When hydrogen burns, it combines with oxygen and makes water. Water is the ash. Its chemical bonds are strong, so energy is needed to break them, and no further chemical energy is left to release.",
          "This is the law of conservation of energy: energy is not created from nothing. A reference summary puts it this way: there is no way to extract chemical energy from water alone that agrees with the laws of physics.",
        ],
      },
      {
        heading: "Electrolysis: you can split water, but it costs energy",
        kind: "plain",
        body: [
          "Electrolysis uses electricity to split water into hydrogen and oxygen. The US Department of Energy describes it this way. The hydrogen can then be burned or used in a fuel cell to give back energy.",
          "But splitting water takes at least as much energy as you get back, and in practice more. As of 2022, commercial electrolysis used about 53 kilowatt-hours of electricity to make one kilogram of hydrogen that holds about 39.4 kilowatt-hours of energy. So hydrogen from water is a way to store energy, not a way to make it.",
        ],
      },
      {
        heading: "What water can do in an engine",
        kind: "plain",
        body: [
          "Water can help an engine without being the fuel. Water injection cools the combustion chamber and can reduce knock. A steam engine uses water as the fluid that carries heat, not as a fuel.",
          "The Embry-Riddle thesis points to this kind of effect. It says a steam thermal regeneration cycle (using exhaust heat to make steam) is a well-established way to recover waste heat, and that water injection has shown benefits in independent research.",
        ],
      },
      {
        heading: "The inventor’s claim: water as an atomic fuel",
        kind: "claim",
        body: [
          "Malcolm Bendall describes his device as “a proprietary plasmoid-induced and controlled atomic energy release process which allows water to be used as an atomic fuel.” This is his own summary, as quoted by Skeptoid.",
          "In his model, plasmoids are designed to release energy from the hydrogen in water. A 2023 Strike Foundation document by Bendall, as cited in the thesis, is titled “The ‘Thunderstorm Generator’ — Atomic Energy From Water Plasmoid Protium Power.” Protium is ordinary hydrogen. A fuller explanation is in our protium page.",
          "This is a claim from the inventor’s model. It is not accepted physics, and this site does not present it as fact.",
        ],
      },
      {
        heading: "What the test measured",
        kind: "measured",
        body: [
          "The Embry-Riddle thesis did not show water acting as a fuel. The engines in its tests ran on gasoline, and the fuel measured was the gasoline weighed or timed on each run. The thesis did not test the plasmoid or atomic-energy explanation and says those claims are outside its scope.",
          "What it did find was a modest fuel gain: a 9.67% lower fuel-use rate on a small generator. The thesis ties that gain to heat recovery and water vapor, not to water burning as fuel. It also says the results did not conclusively validate the inventor’s own numbers.",
        ],
      },
      {
        heading: "What outside writers say",
        kind: "commentary",
        body: [
          "Brian Dunning (Skeptoid, 2025) writes that water is not a fuel, because it is in a low-energy state with no extractable chemical energy. He says that in a device like this the engine keeps running on its gasoline, and the extra water vapor passes through it.",
          "Wikipedia’s article on water-fuelled cars says the first law of thermodynamics means the energy needed to split water equals the energy released when the gases recombine (ignoring losses), so a split-and-burn loop cannot make net energy.",
        ],
      },
      {
        heading: "A quick check for any water-fuel claim",
        kind: "plain",
        body: [
          "Ask three things. Where does the energy come from? Was the fuel in measured, with a baseline run for comparison? Could the gain come from heat recovery, water vapor, or a leaner mix?",
          "A claim that answers those with a measurement is worth a look. A claim that answers with a theory alone is still a claim.",
        ],
      },
    ],
    sources: [
      { label: "US Department of Energy — Hydrogen Production: Electrolysis (reference)", href: "https://www.energy.gov/eere/fuelcells/hydrogen-production-electrolysis" },
      { label: "Wikipedia — Electrolysis of water, efficiency and energy figures (reference)", href: "https://en.wikipedia.org/wiki/Electrolysis_of_water" },
      { label: "Wikipedia — Water-fuelled car, energy conservation and water injection (reference)", href: "https://en.wikipedia.org/wiki/Water-fuelled_car" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis; also cites the Strike Foundation document title (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Skeptoid #1019, “Testing the Thunderstorm Generator,” Brian Dunning, Dec 16, 2025 (outside commentary; quotes the inventor’s summary)", href: "https://skeptoid.com/episodes/1019" },
    ],
    related: [
      { href: "/explainers/protium-hydrogen-path/", label: "Protium and the hydrogen path" },
      { href: "/explainers/does-the-thunderstorm-generator-work/", label: "Does the Thunderstorm Generator work?" },
      { href: "/explainers/thunderstorm-generator-critics/", label: "Critics and supporters, side by side" },
      { href: "/explainers/water-injection-in-engines/", label: "Water injection in engines: what’s known" },
      { href: "/sources/", label: "Sources" },
    ],
  },
  {
    slug: "strike-foundation-and-thunderstorm-tech",
    title: "Strike Foundation, Plasmoid Power and this site",
    question: "What is Strike Foundation, what is Plasmoid Power, and how is Plasmoid X different?",
    description:
      "Who is who: Strike Foundation, Plasmoid Power, Thunderstorm.tech, and Plasmoid X. This site is independent education, sells no kits, and links its Services and Sources pages.",
    published: "2026-10-15",
    lede: "Several names appear around the Thunderstorm Generator: Strike Foundation, Thunderstorm.tech, and Plasmoid Power. This page says who each is, in their own words where possible. It also says plainly how Plasmoid X is different from all of them.",
    answer:
      "Plasmoid X is independent education run by Derek Watson. It is not Strike Foundation, Strike Energy, Thunderstorm.tech or Plasmoid Power, and it sells no kits. Strike Foundation holds and publishes Malcolm Bendall’s notes. Thunderstorm.tech is the seller’s site. Plasmoid Power presents itself as the maker of the kit.",
    blocks: [
      {
        heading: "Plasmoid X is independent and sells no kits",
        kind: "plain",
        body: [
          "Plasmoid X is independent education run by Derek Watson. It is not Strike Foundation, Strike Energy, Thunderstorm.tech or Plasmoid Power. It is not a licensee, dealer or partner of any of them.",
          "This site does not sell Thunderstorm Generator kits or parts. Links to other sites are outbound links only.",
          "The Services page describes the optional help offered: written estimates for installing a kit you already own. The Sources page lists every outside source this site relies on.",
        ],
      },
      {
        heading: "Strike Foundation",
        kind: "claim",
        body: [
          "Strike Foundation Guarantee Limited describes itself as a not-for-profit entity formed to hold, manage and commercialize all the intellectual property (IP) of inventor Malcolm Bendall. It says Bendall has asked it to publish all of his IP openly, so it posts his notes and diagrams.",
          "Its site also hosts an introduction to the inventor, supporting research papers, and the open-source notes behind the Molten Sea Ark Atomic Reconstruction Technology (MSAART). This site calls that material “Strike Foundation material.”",
        ],
      },
      {
        heading: "Thunderstorm.tech",
        kind: "claim",
        body: [
          "Thunderstorm.tech is a site about the Thunderstorm Generator. It publishes technology pages, test-result summaries, and a kit assembly guide. Its test-results page describes the testing as independent and certified.",
          "We treat it as the inventor’s side, because it presents the device favorably and hosts material from Plasmoid Power. See our page on other tests for how we handle its numbers.",
        ],
      },
      {
        heading: "Plasmoid Power",
        kind: "claim",
        body: [
          "Plasmoid Power presents itself as the maker of the Thunderstorm Generator kit. The Embry-Riddle thesis says the main vortex unit, piping and bubbler for its road test were supplied by Plasmoid Power. Skeptoid says the company is based in Thailand.",
          "Plasmoid Power’s kit assembly guide (updated February 2026) says the kit is provided to customers who want to evaluate the technology. It says no warranties or guarantees are given about emission reductions or fuel savings, and that neither Plasmoid Power Limited nor Alpha Prospects Limited will be liable for losses from using it.",
        ],
      },
      {
        heading: "What the one university test says about them",
        kind: "measured",
        body: [
          "The Embry-Riddle thesis is the one measured anchor this site uses. It was run by a master’s student, and its hardware was partly supplied by Plasmoid Power. It found a 9.67% lower fuel-use rate on a small generator and about a 34% drop in carbon monoxide in an idle test.",
          "Those results do not depend on who sells the kit. They also do not confirm the larger claims on the sellers’ sites.",
        ],
      },
      {
        heading: "How this site uses their material",
        kind: "plain",
        body: [
          "This site reads their pages, labels what they claim, and puts measurements first. It does not copy their marketing, and it does not take their numbers as proven.",
          "To see what this site has read, open the Sources page. To see what a given page treats as measured, claimed or commentary, look at the label above each block.",
        ],
      },
    ],
    sources: [
      { label: "Strike Foundation — home page (inventor’s side)", href: "https://strikefoundation.earth/" },
      { label: "Strike Foundation — Introduction (inventor’s side)", href: "https://www.strikefoundation.earth/introduction" },
      { label: "Thunderstorm.tech — Test Results (inventor’s side)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Plasmoid Power — Thunderstorm Generator Assembly Instructions, Feb 2026 (inventor’s side)", href: "https://thunderstorm.tech/tsg-kits/Assembly%20Instructions%20-%202026.pdf" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Skeptoid #1019, Brian Dunning, Dec 16, 2025 (outside commentary)", href: "https://skeptoid.com/episodes/1019" },
    ],
    related: [
      { href: "/services/", label: "Services" },
      { href: "/sources/", label: "Sources" },
      { href: "/explainers/who-is-malcolm-bendall/", label: "Who is Malcolm Bendall?" },
      { href: "/explainers/thunderstorm-generator/", label: "The Thunderstorm Generator explained" },
    ],
  },
  {
    slug: "how-to-read-a-fuel-economy-claim",
    title: "How to read a fuel-economy claim",
    question: "How can I tell if a fuel-saving or miles-per-gallon claim is trustworthy?",
    description:
      "A plain checklist for any fuel-saving claim: what was measured, against what baseline, under what conditions, and who ran the test. Uses this site’s own measured and seller numbers as examples.",
    published: "2026-10-21",
    lede: "This page is a short checklist for reading any fuel-saving claim. It matters because a single percentage can hide very different tests, and the same device can show very different numbers depending on who measured it and how.",
    answer:
      "A fuel-saving claim is easier to trust when you know what was measured, whether there was a baseline, how many runs and under what conditions, and who ran the test. Fuel economy and a fuel-use rate are not the same number.",
    blocks: [
      {
        heading: "What “fuel economy” means",
        kind: "plain",
        body: [
          "Fuel economy is how far a vehicle goes on a set amount of fuel, usually miles per gallon (MPG). A fuel-use rate is the reverse idea: how much fuel an engine burns in a set time, such as milliliters per minute (mL/min).",
          "A generator test usually reports a fuel-use rate. A road test usually reports fuel economy. They are not the same number, so check which one a claim uses.",
        ],
      },
      {
        heading: "Even official numbers vary in real life",
        kind: "plain",
        body: [
          "The US Environmental Protection Agency (EPA) rates cars with standardized tests. The government site FuelEconomy.gov says these ratings are useful for comparing vehicles but may not predict the MPG you will get.",
          "It lists several things that change MPG: how and where you drive, vehicle condition and maintenance, fuel variations, vehicle variations, and engine break-in. Any before-and-after claim has to hold these steady.",
        ],
      },
      {
        heading: "Four questions to ask",
        kind: "plain",
        body: [
          "1. What exactly was measured, and how? Weighing or timing the fuel is stronger than reading a dashboard estimate.",
          "2. Was there a baseline — the same engine, same load, same route — run without the device?",
          "3. How many runs, and under what conditions? Wind, temperature and load all move the number.",
          "4. Who ran the test, and who supplied the hardware or paid for it?",
        ],
      },
      {
        heading: "An example that answers most of the questions",
        kind: "measured",
        body: [
          "The Embry-Riddle test — an Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026) — weighed and timed gasoline on each run of a small generator at about 2,760 watts (W) of load. Fuel use fell from 35.27 to 31.86 mL/min, a 9.67% lower fuel-use rate.",
          "Its one-vehicle road test (a 1989 Chevrolet Blazer, 10 runs each way on a loop of about 20 miles) found about 8.7% better fuel economy. The thesis notes limits: only four of eight cylinders were covered, retrofit runs had high winds, and the manufacturer, Plasmoid Power, supplied the road-test hardware.",
        ],
      },
      {
        heading: "An example that leaves questions open",
        kind: "seller",
        body: [
          "The seller’s Thunderstorm.tech test-results page reports a Clearwater, Florida generator test (June 24, 2024) with a 19.45% longer fuel run time, under a 2,400 W load. The page does not name the tester, and the units in its table are unclear.",
          "This is shown as reported by the seller, not as a measurement this site can check.",
        ],
      },
      {
        heading: "Why the size of the number is not the point",
        kind: "plain",
        body: [
          "A bigger percentage is not more convincing on its own. A modest number with a clear method, a baseline and named limits tells you more than a large number with none of those.",
        ],
      },
    ],
    sources: [
      { label: "FuelEconomy.gov (US Department of Energy and EPA) — “Your Mileage Will Vary” (reference)", href: "https://www.fueleconomy.gov/feg/why_differ.shtml" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Thunderstorm.tech — Test Results (seller’s site)", href: "https://thunderstorm.tech/technology/test-results" },
    ],
    related: [
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
      { href: "/explainers/thunderstorm-tech-test-results/", label: "Thunderstorm.tech test results, explained" },
      { href: "/explainers/water-injection-in-engines/", label: "Water injection in engines: what’s known" },
      { href: "/sources/", label: "Sources" },
    ],
  },
  {
    slug: "water-injection-in-engines",
    title: "Water injection in engines: what’s known",
    question: "What is water injection in an engine, and what is it known to do?",
    description:
      "A plain history of water injection: why engineers spray water into engines, where it has been used, and what it does and does not do. Labeled, with sources.",
    published: "2026-10-21",
    lede: "This page explains water injection, an old and well-documented engine technique. It matters because outside writers and the Embry-Riddle thesis both point to water vapor as one likely reason for the Thunderstorm Generator’s modest measured gains.",
    answer:
      "Water injection sprays water into an engine’s intake air or combustion chamber. The water does not burn. It soaks up heat and can reduce knock. Outside writers and the Embry-Riddle thesis both point to water vapor as one likely reason for the Thunderstorm Generator’s modest measured gains.",
    blocks: [
      {
        heading: "What water injection is",
        kind: "plain",
        body: [
          "Water injection sprays water into the air going into an engine, or straight into the combustion chamber. It is also called anti-detonant injection (ADI).",
          "The water does not burn. It soaks up heat, which cools hot spots that can make fuel ignite too early. That early ignition is called knock, or detonation.",
        ],
      },
      {
        heading: "Where it has been used",
        kind: "plain",
        body: [
          "World War II–era aircraft engines, such as the BMW 801 and the Pratt & Whitney R-2800, used water-alcohol mixes for short bursts of extra power. Early jet airliners, including early Boeing 707s, used it for extra takeoff thrust.",
          "In cars, Saab used it on the 1978 Saab 99 Turbo S, and BMW used it on the BMW M4 GTS, introduced in 2015. Bosch, which developed a system with BMW, sells one called WaterBoost.",
        ],
      },
      {
        heading: "What it is known to do",
        kind: "plain",
        body: [
          "Because it reduces knock, water injection lets an engine use a higher compression ratio or more boost. Wikipedia’s summary says that, depending on the engine, power and fuel efficiency can also improve from water alone, and it may reduce nitrogen oxides (NOx) or carbon monoxide (CO).",
          "Results depend on the engine. A gain on one design is not a promise for another.",
        ],
      },
      {
        heading: "A maker’s own figures",
        kind: "seller",
        body: [
          "Bosch claims up to 5% more engine performance, up to 4% less carbon dioxide (CO₂), and up to 13% better fuel economy from its system, as summarized by Wikipedia. These are the maker’s “up to” figures, not independent measurements.",
        ],
      },
      {
        heading: "How this connects to the Thunderstorm Generator",
        kind: "commentary",
        body: [
          "Brian Dunning (Skeptoid, Dec 16, 2025) argues the device is an exhaust heat riser plus water injection, and that small gains are “probably true” if they stay small.",
          "The Embry-Riddle thesis says water injection has shown benefits in independent research, and it ties its measured gain to heat recovery and water vapor rather than to water acting as a fuel.",
        ],
      },
      {
        heading: "What the test measured",
        kind: "measured",
        body: [
          "The Embry-Riddle test found about 9–10% lower fuel use (small generator; 9.67%) and about 34% less carbon monoxide (CO) in an idle test. Carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly; the one-vehicle road test was about 8.7%.",
        ],
      },
      {
        heading: "The inventor’s view is different",
        kind: "claim",
        body: [
          "Malcolm Bendall describes his device as using plasmoids to let “water be used as an atomic fuel.” That is the inventor’s model. Water injection, by contrast, treats water only as a coolant, and the thesis did not test the inventor’s explanation.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia — Water injection (engine) (reference; history, Bosch figures)", href: "https://en.wikipedia.org/wiki/Water_injection_(engine)" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Skeptoid #1019, “Testing the Thunderstorm Generator,” Brian Dunning, Dec 16, 2025 (outside commentary)", href: "https://skeptoid.com/episodes/1019" },
    ],
    related: [
      { href: "/explainers/can-water-be-a-fuel/", label: "Can water be a fuel?" },
      { href: "/explainers/plasmoid-water-bubbler/", label: "The bubbler (plasmoid generator)" },
      { href: "/explainers/thunderstorm-generator-critics/", label: "Critics and supporters, side by side" },
      { href: "/explainers/how-to-read-a-fuel-economy-claim/", label: "How to read a fuel-economy claim" },
    ],
  },
  {
    slug: "what-is-carbon-monoxide",
    title: "What is carbon monoxide?",
    question: "What is carbon monoxide, where does it come from, and what does a lower CO reading mean?",
    description:
      "Carbon monoxide (CO) in plain English: what it is, why engines make it, why it is dangerous, and how to read the CO numbers on this site.",
    published: "2026-10-21",
    lede: "This page explains carbon monoxide (CO), the one gas where the Embry-Riddle test measured a clear drop. It matters because CO is a real safety hazard, and because CO numbers are easy to misread.",
    answer:
      "Carbon monoxide (CO) is a gas with no color and no smell. It forms when fuel burns without enough oxygen. The Embry-Riddle test found about 34% less carbon monoxide in an idle test. That −34% is carbon monoxide only, not a drop in all emissions.",
    blocks: [
      {
        heading: "What carbon monoxide is",
        kind: "plain",
        body: [
          "Carbon monoxide (CO) is a gas with no color and no smell. It forms when fuel burns without enough oxygen to finish the job. Complete burning turns carbon into carbon dioxide (CO₂); incomplete burning leaves some as CO.",
          "Gasoline engines, generators, furnaces, heaters, grills and wood stoves can all make it.",
        ],
      },
      {
        heading: "Why it is dangerous",
        kind: "plain",
        body: [
          "CO sticks to the part of your blood that carries oxygen, so less oxygen reaches the body. Early symptoms — headache, dizziness, weakness, nausea — are often mistaken for the flu.",
          "Poisonings are more common in winter, especially from portable generators used during power outages. Never run a generator or engine indoors or in a closed garage, and keep a CO detector in the home.",
        ],
      },
      {
        heading: "How CO is measured",
        kind: "plain",
        body: [
          "Concentrations are often given in parts per million (ppm) or as a percent of the gas sample. A gas analyzer on an exhaust pipe reports concentration — how much CO is in each sample — not the total amount the engine made.",
          "So a percent change in a CO reading is a change in concentration under those test conditions. It is not, by itself, a change in total pollution.",
        ],
      },
      {
        heading: "What the test measured",
        kind: "measured",
        body: [
          "The Embry-Riddle test — an Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026) — found about 34% less carbon monoxide (CO) in an idle test. Carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly.",
          "The −34% is carbon monoxide only. It is not a drop in all emissions.",
        ],
      },
      {
        heading: "Seller-reported CO numbers",
        kind: "seller",
        body: [
          "The seller’s Thunderstorm.tech page reports CO 97.1% lower in a Dartford, UK test (June 28, 2024), 98.00% lower in a Clearwater, Florida test (June 24, 2024), and unchanged at 0.10% at Star Cement in the United Arab Emirates (UAE) (December 5–6, 2024).",
          "These are the seller’s published figures. We have now read the Dartford Element report: zero load, oxygen 10.4% versus 0.15% (air dilution), carbon monoxide still about 94% lower after that correction, and nitrogen oxides not lower. We have not seen the full Clearwater or United Arab Emirates reports. Conditions differ from test to test.",
        ],
      },
      {
        heading: "Why engineers watch CO",
        kind: "commentary",
        body: [
          "Wikipedia’s engine water-injection article notes that water injection may reduce carbon monoxide or nitrogen oxides, which is one ordinary explanation outside writers offer for CO changes in devices that add water vapor.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia — Carbon monoxide poisoning (reference; sources, symptoms, prevention)", href: "https://en.wikipedia.org/wiki/Carbon_monoxide_poisoning" },
      { label: "Wikipedia — Water injection (engine) (reference)", href: "https://en.wikipedia.org/wiki/Water_injection_(engine)" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Thunderstorm.tech — Test Results (seller’s site)", href: "https://thunderstorm.tech/technology/test-results" },
    ],
    related: [
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "All tests side by side" },
      { href: "/explainers/water-injection-in-engines/", label: "Water injection in engines: what’s known" },
      { href: "/glossary/", label: "Glossary" },
    ],
  },
  {
    slug: "how-could-the-thunderstorm-generator-work",
    title: "How could the Thunderstorm Generator actually work?",
    question: "How could the Thunderstorm Generator actually work?",
    description:
      "Four labeled tiers: what was measured, ordinary engine physics that can already explain those readings, frontier ideas that are untested but not disproven, and the inventor’s claim.",
    published: "2026-12-11",
    lede: "The meters show a real change in some tests. That does not, by itself, say which mechanism did it. This page sorts the possibilities into four labeled tiers.",
    answer:
      "The meters show a real change in some tests. That does not, by itself, say which mechanism did it. Ordinary engine physics can already explain some of the readings. Frontier ideas are untested on this device and not disproven. The inventor’s claim that collapsing bubbles form plasmoids stays a labeled claim.",
    blocks: [
      {
        heading: "What was measured",
        kind: "measured",
        body: [
          "Walker Hall’s 2026 master’s thesis (Master of Systems Engineering) at Embry-Riddle Aeronautical University weighed fuel on a small generator. With the air line on, fuel use fell from 35.27 to 31.86 milliliters per minute, a 9.67% lower fuel-use rate. With the device fitted but that air line off, fuel use was about 3% higher than the control: 36.34 milliliters per minute against 35.27. In an idle test, carbon monoxide (CO) fell by about 34%, while carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly. A one-vehicle road test was about 8.7% better economy, on hardware the manufacturer supplied, with only some cylinders connected and high winds on the retrofit runs.",
          "Element Materials Technology tested a Honda 5500CL generator at zero load. Land Logical Ltd of Dartford commissioned the test. The laboratory measured concentrations only, with no exhaust flow and no fuel flow. Oxygen was 10.4% with the device and 0.15% without it, which shows air mixed into the sample. Carbon monoxide (CO) is still about 94% lower after that dilution is corrected. Nitrogen oxides (NOx) were not lower.",
          "On 17 and 18 April 2026, ICAT, a testing laboratory in Manesar, India, ran a development test of a Thunderstorm Generator on a gasoline generator. Rockpecker Private Limited paid for the test. In our own words: the report describes lower fuel use and lower carbon monoxide (CO) and hydrocarbons (HC), with higher nitrogen oxides (NOx). It is a development test, not a certification. We are not copying tables, quotations, or figures from that report.",
        ],
      },
      {
        heading: "Ordinary physics that already explains the readings",
        kind: "ordinary",
        body: [
          "Small carbureted engines are often set rich. Extra air that enters after the carburetor, where the carburetor never metered it, leans that mixture. In the thesis’s small-generator build, the cool stream is plumbed in between the carburetor and the motor. With that air line off, fuel use was about 3% higher. With it on, fuel use was 9.67% lower. The saving in that test showed up on the intake-air path.",
          "Adding air to hot, rich exhaust can burn carbon monoxide (CO), hydrogen, and hydrocarbons (HC) that are still in the gas. Engines have used that method for decades. It fits a laboratory result where oxygen jumps and carbon monoxide falls sharply, while nitrogen oxides (NOx) do not fall.",
          "Dilution is different from a cleaner burn. Air mixed into the sample raises oxygen (O₂) and lowers the concentration of other gases without fewer pollutants per unit of fuel. A concentration has to be corrected for that dilution, and the exhaust flow has to be measured, before it can be read as a real cut.",
          "A 2026 development test in India reported lower fuel use and lower carbon monoxide and hydrocarbons, with higher nitrogen oxides. Higher nitrogen oxides, with lower carbon monoxide, is the ordinary signature of a rich mixture being leaned out. We are not reprinting that report’s figures.",
        ],
      },
      {
        heading: "Frontier ideas",
        kind: "frontier",
        body: [
          "These ideas are untested on this device. They are not disproven. No test cited here measured temperature, pressure, light, or electric fields inside a running Thunderstorm Generator. The hardware described in the thesis does not include the energy source each idea needs. That is not the same as saying the idea is impossible.",
          "Plasma-assisted combustion needs an electrical discharge that puts energy into the gas. The documented builds do not report one. Untested.",
          "Strong cavitation, including light from a collapsing bubble (sonoluminescence), needs a deep pressure drop or a strong sound field. A bubbler stone under ordinary engine suction is not that setup. Untested.",
          "A vortex tube that separates a hot stream from a cold stream (a Ranque–Hilsch tube) needs compressed gas. These flows are low pressure. Untested until both outlets are measured.",
          "Plasmoids made by a plasma gun, and charge clusters that need a high-voltage pulse, belong to a different setup from the atmospheric-pressure hardware described so far. Untested here.",
        ],
      },
      {
        heading: "Inventor claim",
        kind: "claim",
        body: [
          "Inventor claim: collapsing bubbles in the bubbler form plasmoids, and those plasmoids let the device use water as a fuel and change carbon in the exhaust. Large fuel cuts, often framed as 90% or more, and near-zero exhaust, stay claims. No test cited here measured plasmoids inside the device, or showed carbon leaving the exhaust without leaving in another measured form.",
        ],
      },
    ],
    sources: [
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
      { label: "Strike Foundation — test reports (Element 2024 and ICAT 2026)", href: "https://www.strikefoundation.earth/test-reports" },
    ],
    related: [
      { href: "/explainers/why-oxygen-in-the-exhaust-doesnt-mean-its-clean/", label: "Why 20% oxygen in the exhaust doesn’t mean it’s clean" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "What the Embry-Riddle test measured" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/study/#honest-numbers", label: "Study: Honest numbers" },
    ],
  },
  {
    slug: "why-oxygen-in-the-exhaust-doesnt-mean-its-clean",
    title: "Why 20% oxygen in the exhaust doesn’t mean it’s clean",
    question: "Why doesn’t a high oxygen reading mean the exhaust is clean?",
    description:
      "Dilution in plain English: added air raises oxygen and lowers concentrations without fewer pollutants per unit of fuel. You have to correct for dilution.",
    published: "2026-12-11",
    lede: "A high oxygen reading in an exhaust sample can mean air got into the sample. It does not, by itself, mean the engine made a clean exhaust.",
    answer:
      "A high oxygen reading in an exhaust sample can mean air got into the sample. It does not, by itself, mean the engine made a clean exhaust.",
    blocks: [
      {
        heading: "What a gas analyzer actually reports",
        kind: "plain",
        body: [
          "A gas analyzer reports concentration: how much of a sample is each gas. Oxygen is O₂. Carbon monoxide is CO. Hydrocarbons are HC. Nitrogen oxides are NOx. The reading does not, by itself, say how much pollutant the engine made for each unit of fuel.",
        ],
      },
      {
        heading: "What dilution does",
        kind: "ordinary",
        body: [
          "Ordinary air is rich in oxygen. A dilution check used with these exhaust readings takes air at about 20.9% oxygen. If oxygen in the sample climbs toward that, added air is in the sample.",
          "Added air raises oxygen and lowers the concentration of carbon monoxide and other gases even when the engine made the same amount of them. You correct for dilution before you compare tests. You also need the exhaust flow, or a count of carbon in versus carbon out, before a lower concentration means fewer pollutants per unit of fuel.",
        ],
      },
      {
        heading: "A laboratory example",
        kind: "lab",
        body: [
          "Element Materials Technology, commissioned by Land Logical Ltd, measured a Honda 5500CL generator at zero load. Oxygen was 10.4% with the device and 0.15% without it. That gap is air dilution. Carbon monoxide is still about 94% lower after the dilution correction. Nitrogen oxides were not lower.",
        ],
      },
      {
        heading: "Readings near 20% oxygen",
        kind: "seller",
        body: [
          "A seller’s table for a United Arab Emirates test lists oxygen at 20.43% with the device. A public demonstration in October 2025 described oxygen above 20%. Those are not the university thesis. A reading near the oxygen in air is a reason to ask whether the sample was diluted, not a reason to call the exhaust clean.",
        ],
      },
    ],
    sources: [
      { label: "Strike Foundation — test reports (Element 2024)", href: "https://www.strikefoundation.earth/test-reports" },
      { label: "Thunderstorm.tech — Test Results (seller’s table)", href: "https://thunderstorm.tech/technology/test-results" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
    ],
    related: [
      { href: "/explainers/how-could-the-thunderstorm-generator-work/", label: "How could the Thunderstorm Generator actually work?" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/explainers/what-is-carbon-monoxide/", label: "What is carbon monoxide?" },
    ],
  },
  {
    slug: "plasmoid-unification-model",
    title: "Plasmoid Unification Model (PUM) explained",
    question: "What is the Plasmoid Unification Model?",
    description:
      "The Plasmoid Unification Model (PUM) in plain English: Bendall’s picture of plasmoids, atoms, and number locks. Taught as study material, not as settled mainstream science.",
    published: "2027-01-01",
    lede: "The Plasmoid Unification Model (PUM) is Malcolm Bendall’s picture of how plasmoids, atoms, and the number locks fit together. This site teaches it as study material drawn from his notes, not as settled mainstream science.",
    answer:
      "The Plasmoid Unification Model (PUM) is Malcolm Bendall’s picture of how plasmoids, atoms, and the number locks fit together. This site teaches it as study material drawn from his notes, not as settled mainstream science.",
    blocks: [
      {
        heading: "What the name covers",
        kind: "plain",
        body: [
          "The Plasmoid Unification Model, or PUM, is a picture of how plasmoids, atoms, and the number locks fit together.",
          "It is drawn from Malcolm Bendall’s notes. This site is an independent reading, not an official Strike Foundation channel.",
          "Octaves of the vortex keys become rungs on the Model of the Elements (MOE) lattice inside the Plasmoid Unification Model (PUM).",
          "Tables and calculator ideas that sit with the PUM are inventor bookkeeping inside the locks, not a mainstream physics tool.",
        ],
      },
      {
        heading: "How the model uses plasmoids",
        kind: "claim",
        body: [
          "In the Plasmoid Unification Model (PUM), plasmoids — also called EVOs — are born when bubbles collapse in water and are treated as the building blocks behind atoms and the device’s claimed energy path.",
          "That larger role is the inventor model. This site teaches it as a coherent study picture, not as settled mainstream science.",
        ],
      },
      {
        heading: "What has been measured",
        kind: "measured",
        body: [
          meterLine,
          "The meter tested retrofit hardware, not the theory. It does not prove the Plasmoid Unification Model.",
        ],
      },
    ],
    related: [
      { href: "/explainers/msaart/", label: "MSAART explained" },
      { href: "/explainers/what-is-a-plasmoid/", label: "What is a plasmoid?" },
      { href: "/explainers/518400-number-lock/", label: "Bendall 518,400" },
      { href: "/study/#moe", label: "Study: MOE lattice" },
      { href: "/explainers/who-is-malcolm-bendall/", label: "Who is Malcolm Bendall?" },
      { href: "/glossary/", label: "Glossary" },
    ],
  },
  {
    slug: "element-test-thunderstorm-generator",
    title: "Element test of the Thunderstorm Generator",
    question: "What did the Element test of the Thunderstorm Generator measure?",
    description:
      "The Element Materials Technology test of a Thunderstorm Generator: zero load, concentrations only, oxygen 10.4% versus 0.15%, and carbon monoxide still about 94% lower after dilution correction.",
    published: "2027-01-01",
    lede: "Element Materials Technology tested a Honda 5500CL generator at zero load. Land Logical Ltd of Dartford commissioned the test. Oxygen was 10.4% with the device and 0.15% without it, which shows air mixed into the sample. Carbon monoxide (CO) is still about 94% lower after that dilution is corrected. Nitrogen oxides (NOx) were not lower.",
    answer:
      "Element Materials Technology tested a Honda 5500CL generator at zero load. Land Logical Ltd of Dartford commissioned the test. Oxygen was 10.4% with the device and 0.15% without it, which shows air mixed into the sample. Carbon monoxide (CO) is still about 94% lower after that dilution is corrected. Nitrogen oxides (NOx) were not lower.",
    blocks: [
      {
        heading: "Who ran it, and under what conditions",
        kind: "lab",
        body: [
          "Element Materials Technology tested a Honda 5500CL generator at zero load. Land Logical Ltd of Dartford commissioned the test. The laboratory measured concentrations only, with no exhaust flow and no fuel flow.",
          "Oxygen was 10.4% with the device and 0.15% without it, which shows air mixed into the sample. Carbon monoxide (CO) is still about 94% lower after that dilution is corrected. Nitrogen oxides (NOx) were not lower.",
        ],
      },
      {
        heading: "How to read a concentration",
        kind: "ordinary",
        body: [
          "A gas analyzer reports concentration: how much of a sample is each gas. Added air raises oxygen and lowers the concentration of other gases even when the engine made the same amount of them.",
          "You correct for dilution before you compare tests. You also need the exhaust flow, or a count of carbon in versus carbon out, before a lower concentration means fewer pollutants per unit of fuel.",
        ],
      },
      {
        heading: "What this test does not settle",
        kind: "plain",
        body: [
          "This is a laboratory report we have read, paid for on the seller’s side. It is not the university thesis.",
          "The Embry-Riddle test — an Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026) — found a 9.67% lower fuel-use rate on a small generator and about 34% less carbon monoxide (CO) in an idle test. Those university figures stay the measured lead on this site.",
        ],
      },
    ],
    sources: [
      { label: "Strike Foundation — test reports (Element 2024)", href: "https://www.strikefoundation.earth/test-reports" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
    ],
    related: [
      { href: "/explainers/why-oxygen-in-the-exhaust-doesnt-mean-its-clean/", label: "Why 20% oxygen in the exhaust doesn’t mean it’s clean" },
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/explainers/icat-thunderstorm-generator-test/", label: "ICAT Thunderstorm Generator test" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "Walker Hall thesis" },
    ],
  },
  {
    slug: "icat-thunderstorm-generator-test",
    title: "ICAT Thunderstorm Generator test, explained",
    question: "What was the ICAT Thunderstorm Generator test?",
    description:
      "The 2026 ICAT development test of a Thunderstorm Generator, described in our own words. No figures, tables, or quotations from the ICAT report. Link to the Strike Foundation test-reports page.",
    published: "2027-01-01",
    lede: "On 17 and 18 April 2026, ICAT, a testing laboratory in Manesar, India, ran a development test of a Thunderstorm Generator on a gasoline generator. Rockpecker Private Limited paid for the test. In our own words: the report describes lower fuel use and lower carbon monoxide (CO) and hydrocarbons (HC), with higher nitrogen oxides (NOx). It is a development test, not a certification.",
    answer:
      "On 17 and 18 April 2026, ICAT, a testing laboratory in Manesar, India, ran a development test of a Thunderstorm Generator on a gasoline generator. Rockpecker Private Limited paid for the test. In our own words: the report describes lower fuel use and lower carbon monoxide (CO) and hydrocarbons (HC), with higher nitrogen oxides (NOx). It is a development test, not a certification.",
    blocks: [
      {
        heading: "What we can say in our own words",
        kind: "plain",
        body: [
          "On 17 and 18 April 2026, ICAT, a testing laboratory in Manesar, India, ran a development test of a Thunderstorm Generator on a gasoline generator. Rockpecker Private Limited paid for the test.",
          "In our own words: the report describes lower fuel use and lower carbon monoxide (CO) and hydrocarbons (HC), with higher nitrogen oxides (NOx). It is a development test, not a certification. We are not copying tables, quotations, or figures from that report. Read it on the Strike Foundation test-reports page.",
        ],
      },
      {
        heading: "How to read a rich-engine result",
        kind: "ordinary",
        body: [
          "Higher nitrogen oxides, with lower carbon monoxide, is the ordinary signature of a rich mixture being leaned out. We are not reprinting that report’s figures.",
        ],
      },
      {
        heading: "Where this sits beside the university test",
        kind: "measured",
        body: [
          meterLine,
          "The university thesis remains the measured lead on this site. The ICAT report is a separate development test, described here without its figures.",
        ],
      },
    ],
    sources: [
      { label: "Strike Foundation — test reports (ICAT 2026)", href: "https://www.strikefoundation.earth/test-reports" },
      { label: "Hall, W. (2026), Embry-Riddle Aeronautical University master’s thesis (measured)", href: "https://commons.erau.edu/edt/964/" },
    ],
    related: [
      { href: "/explainers/other-thunderstorm-generator-tests/", label: "Other Thunderstorm Generator tests" },
      { href: "/explainers/element-test-thunderstorm-generator/", label: "Element test of the Thunderstorm Generator" },
      { href: "/explainers/how-could-the-thunderstorm-generator-work/", label: "How could the Thunderstorm Generator actually work?" },
      { href: "/explainers/embry-riddle-thunderstorm-generator-test/", label: "Walker Hall thesis" },
    ],
  },
];

export function getExplainer(slug: string): Explainer {
  const e = explainers.find((x) => x.slug === slug);
  if (!e) throw new Error(`Unknown explainer ${slug}`);
  return e;
}
