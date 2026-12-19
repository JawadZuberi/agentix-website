import Link from "next/link";
import { FollowUp } from "./FollowUp";
import { ScrollStory } from "./ScrollStory";
import { hero, stats } from "@/lib/content";

const linkStyle = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]";

export function Hero() {
  return (
    <div className="ag-scene">
      <section className="ag-intro relative flex min-h-[92svh] items-center overflow-hidden">
        <div className="container-x grid w-full grid-cols-1 items-center gap-5 pb-12 pt-28 lg:pb-24 lg:grid-cols-2 lg:gap-12">
          <div className="ag-intro-copy relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/50 px-3 py-1 text-xs font-medium tracking-wide text-muted">
              <span className="size-1.5 rounded-full bg-grad" aria-hidden="true" />
              Agentix · AI automation agency
            </span>
            <h1 className="display mt-8 text-balance text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="inline-block">AI agents for what comes</span>{" "}
              <span className="text-gradient inline-block">after every call.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              Turn calls and emails into clear next steps. Review sales promises, flag urgent requests and keep follow-ups moving.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href={hero.ctaPrimary.href} className={`${linkStyle} bg-grad text-white shadow-[0_18px_50px_-20px_#7a2e8f]`}>
                {hero.ctaPrimary.label} <span aria-hidden="true">→</span>
              </Link>
              <a href="#agents" className={`${linkStyle} border-grad text-fg`}>Explore six agents ↓</a>
            </div>
            <p className="mt-6 text-xs font-medium tracking-wide text-faint">{hero.trustLine}</p>
            <dl className="mt-14 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map(({ label, value }) => (
                <div key={label}>
                  <dt className="display text-2xl font-bold text-gradient sm:text-3xl">{value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-faint">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <FollowUp />
        </div>
      </section>
      <ScrollStory />
    </div>
  );
}
