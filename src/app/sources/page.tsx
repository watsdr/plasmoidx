import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { externalLinks, msaartExpansion } from "@/lib/content";
import { errataItems } from "@/lib/faq";
import ScrollyChapter from "@/components/ScrollyChapter";
import NextRead from "@/components/NextRead";
import { getExplainer } from "@/lib/explainers";
import PageJsonLd from "@/components/PageJsonLd";

export const metadata: Metadata = {
  ...pageMeta({
    path: "/sources/",
    title: "Sources: method and privacy",
    description: "How Plasmoid X separates measured results, inventor claims, and commentary. Credits for outside sources, our acronym rule, and our cookieless privacy note.",
    section: "sources",
  }),
};

export default function SourcesPage() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <PageJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Sources", path: "/sources/" },
        ]}
      />
      <header className="max-w-2xl">
        <p className="section-label">Sources</p>
        <h1 className="fluid-display mt-3 font-semibold text-mist-50">
          Sources: method and privacy
        </h1>
        <p className="measure mt-5 text-lg leading-relaxed text-mist-200">
          This page shows where the site’s facts come from and how we sort
          them: what was measured, what the inventor claims, and what outside
          educators say. It matters because the claims around this technology
          vary widely, and you deserve to know which is which.
        </p>
      </header>

      {/* Problem → solution scrollytelling */}
      <section
        className="mt-12 border-t border-ink-600/40 pt-12"
        aria-labelledby="sources-story-heading"
      >
        <ScrollyChapter>
          <h2
            id="sources-story-heading"
            className="fluid-title font-semibold text-mist-50"
          >
            Why method comes first
          </h2>
          <p className="measure mt-3 text-sm leading-relaxed text-mist-300">
            Calm chapters for how this site sorts evidence. Motion respects
            reduced motion.
          </p>
        </ScrollyChapter>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
          <ScrollyChapter
            delay={80}
            className="rounded-xl border border-ink-600/45 px-5 py-5 sm:px-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-400">
              Chapter 1 · Problem
            </p>
            <h3 className="mt-2 text-base font-medium tracking-tight text-mist-50">
              Claims in one pile
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist-200">
              Meter results, inventor marketing, and independent commentary
              often arrive as one stream. Beginners cannot tell what was
              measured from what was claimed.
            </p>
          </ScrollyChapter>

          <ScrollyChapter
            delay={140}
            className="rounded-xl border border-ink-600/45 px-5 py-5 sm:px-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-aurora">
              Chapter 2 · Solution
            </p>
            <h3 className="mt-2 text-base font-medium tracking-tight text-mist-50">
              Three labeled lanes
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist-200">
              Keep measured results, inventor and marketing claims, and independent commentary
              separate. Expand acronyms on first use. Link outbound; do not
              republish Draft 518,400 PDFs.
            </p>
          </ScrollyChapter>
        </div>

        <ScrollyChapter delay={180} className="mt-8">
          <div className="rounded-xl border border-ink-600/35 bg-ink-900/25 px-5 py-5 sm:px-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mist-400">
              Chapter 3 · Act
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mist-200">
              Read the lanes below, then return to{" "}
              <Link href="/study/#honest-numbers" className="link-aurora">
                Study · Honest numbers
              </Link>{" "}
              or the glossary when a short form needs a plain-English home.
            </p>
          </div>
        </ScrollyChapter>
      </section>

      <section className="mt-16 max-w-2xl" aria-labelledby="three-lanes-heading">
        <ScrollyChapter>
          <h2
            id="three-lanes-heading"
            className="fluid-title font-semibold text-mist-50"
          >
            Three lanes
          </h2>
        </ScrollyChapter>
        <ol className="mt-6 space-y-6">
          <ScrollyChapter as="li" delay={60} className="measured-rule">
            <h3 className="text-base font-medium tracking-tight text-mist-50">
              Measured
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">
              Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026) —
              test this site leads with (the manufacturer supplied the road-test hardware): a 9.67% lower
              fuel-use rate on a small generator, and about 34% less carbon
              monoxide (CO) in an idle test, with carbon dioxide, oxygen and
              hydrocarbons not significantly changed. Not a Plasmoid X credential; cited as used on the site.
            </p>
          </ScrollyChapter>
          <ScrollyChapter as="li" delay={100} className="claim-rule">
            <h3 className="text-base font-medium tracking-tight text-mist-50">
              Inventor claims
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">
              Thunderstorm Generator decks, HowTube /
              StrikeFoundationEarth lectures, Perry narrative pieces. Large
              fuel figures (including 90% or more), near-zero exhaust language, and
              rollout promises stay labeled claims.
            </p>
          </ScrollyChapter>
          <ScrollyChapter as="li" delay={140}>
            <h3 className="text-base font-medium tracking-tight text-mist-50">
              Independent commentary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">
              Alchemical Science and similar educators — useful explainers and
              footage, not meters and not Strike. Credited outbound only.
            </p>
          </ScrollyChapter>
        </ol>
      </section>

      <section className="mt-16 max-w-2xl">
        <h2 className="fluid-title font-semibold text-mist-50">
          Acronym policy
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-mist-300">
          <li>
            <strong className="font-medium text-mist-100">MSAART</strong> —
            Molten Sea Ark Atomic Reconstruction Technology on first use.{" "}
            <em>Ark</em>, not Arc (matching the Plasmoid Unification Model, or PUM, and Draft 518,400 titles).
          </li>
          <li>
            <strong className="font-medium text-mist-100">Every acronym</strong>{" "}
            — for example EVO (Exotic Vacuum Occurrence), MOE (Model of the
            Elements), CTR (contra-rotating), and ATV (Area–Time–Volume) — is
            spelled out on first use on each page. The glossary holds them all.
          </li>
          <li>
            Full list:{" "}
            <Link href="/glossary/" className="link-aurora">
              Glossary
            </Link>
            .
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-mist-400">
          First expansion on this page: {msaartExpansion} (MSAART).
        </p>
      </section>

      <section className="mt-16">
        <h2 className="fluid-title font-semibold text-mist-50">
          Outbound credits
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist-300">
          Linked for study. Not partners. Not official Plasmoid X channels.
        </p>
        <ul className="mt-6 divide-y divide-ink-600/40 rounded-xl border border-ink-600/45">
          {externalLinks.map((item) => (
            <li key={item.href} className="px-4 py-3.5 sm:px-5">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-aurora text-sm font-medium"
              >
                {item.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="mt-1 text-xs leading-relaxed text-mist-400">
                {item.note}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist-300">
          Core public notes: Strike Foundation Draft 518400 parts, Plasmoid
          Unification Model deck (MSAART expansion), Thunderstorm Generator
          presentation, supporting-research prior art list on
          strikefoundation.earth.
        </p>
      </section>


      <section className="mt-16 max-w-2xl">
        <h2 className="fluid-title font-semibold text-mist-50">
          Draft 518,400 research source
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mist-300">
          <strong className="font-medium text-mist-100">
            Draft #518,400 B KMV
          </strong>{" "}
          (Malcolm Bendall / Strike Foundation Guarantee Limited, 2022;
          graphics Steve Earl) is a research source for teaching summaries on
          this site — Alpha–Omega ladder layout, MSAART themes, and related
          study labs. Plasmoid X does{" "}
          <strong className="font-medium text-mist-100">not</strong> republish
          or host those patent-note PDFs. Public notes remain at{" "}
          <a
            href="https://www.strikefoundation.earth"
            target="_blank"
            rel="noopener noreferrer"
            className="link-aurora"
          >
            strikefoundation.earth
          </a>{" "}
          (Strike Foundation — external independent org).
        </p>
      </section>

      <ScrollyChapter as="section" className="mt-16 max-w-2xl" delay={40}>
        <h2 className="fluid-title font-semibold text-mist-50">
          Quality bar
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mist-300">
          Keyboard-reachable labs, visible focus, touch targets that stay
          usable on phones, and{" "}
          <code className="text-mist-200">prefers-reduced-motion</code>{" "}
          respected. After a first visit the offline shell (service worker)
          keeps key pages and the study pack available. We do not publish
          fabricated Lighthouse scores.
        </p>
      </ScrollyChapter>

      <section id="privacy" className="mt-16 max-w-2xl" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading" className="fluid-title font-semibold text-mist-50">
          Privacy
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mist-300">
          We count visits with GoatCounter, a small privacy-friendly counter.
          It sets no cookies and stores no personal profile — just anonymous
          totals like page views, referring sites, and screen size. Study
          progress stays in your browser (localStorage) on this device only.
          There are no accounts and no ad trackers.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-mist-300">
          If you sign up for email updates, your address goes to Buttondown, the
          newsletter service that sends them. It is used only for short notes when
          a new explainer or correction goes up — never sold or shared. Every
          email has an unsubscribe link, and the signup form sets no cookies.
        </p>
      </section>

      <section id="errata" className="mt-16 max-w-2xl">
        <h2 className="fluid-title font-semibold text-mist-50">
          Updates and corrections
        </h2>
        <p className="mt-2 text-sm text-mist-300">
          Dated corrections. Full list also on{" "}
          <Link href="/updates/" className="link-aurora">
            /updates/
          </Link>
          .
        </p>
        <ul className="mt-6 space-y-5">
          {errataItems.map((item) => (
            <li key={item.title}>
              <p className="font-mono text-[11px] text-aurora">{item.date}</p>
              <h3 className="mt-1 text-sm font-medium text-mist-50">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist-300">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <NextRead
        href="/explainers/embry-riddle-thunderstorm-generator-test/"
        title={getExplainer("embry-riddle-thunderstorm-generator-test").title}
        note="How that university test was run, and what it does not prove."
      />

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link href="/study/" className="btn-primary">
          Study
        </Link>
        <Link href="/faq/" className="btn-ghost">
          FAQ
        </Link>
        <Link href="/study-pack/" className="btn-ghost">
          Study pack
        </Link>
      </div>
    </div>
  );
}
