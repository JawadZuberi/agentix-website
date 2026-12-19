"use client";

import { ScrollStory } from "./ScrollStory";
import { FollowUp } from "./FollowUp";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/Magnetic";
import { Counter } from "@/components/Counter";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Aurora } from "@/components/ui/Aurora";
import { hero, stats } from "@/lib/content";



/** Renders a count-up when the stat is a parseable number, else animates the text. */
function StatValue({ value }: { value: string }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (m && !value.includes("–")) {
    return (
      <Counter
        to={parseFloat(m[1])}
        suffix={m[2]}
        decimals={m[1].includes(".") ? 1 : 0}
        className="display text-2xl font-bold text-gradient sm:text-3xl"
      />
    );
  }
  return (
    <span className="display text-2xl font-bold text-gradient sm:text-3xl">{value}</span>
  );
}

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <div className="ag-scene">
      <ScrollStory />
    <section className="ag-intro relative flex min-h-[92svh] items-center overflow-hidden">
      {/* Animated aurora backdrop behind everything */}
      <Aurora className="absolute inset-0 -z-10" intensity="bold" />

      {/* Floating accent shapes (gated by the global reduced-motion rule) */}
      <span
        aria-hidden="true"
        className="animate-float pointer-events-none absolute left-[8%] top-[22%] -z-10 h-24 w-24 rounded-full bg-grad opacity-20 blur-2xl"
      />
      <span
        aria-hidden="true"
        className="animate-float pointer-events-none absolute right-[12%] bottom-[18%] -z-10 h-16 w-16 rounded-full bg-grad opacity-25 blur-2xl"
        style={{ animationDelay: "1.6s" }}
      />

      <div className="container-x grid w-full grid-cols-1 items-center gap-5 pb-12 pt-28 lg:pb-24 lg:grid-cols-2 lg:gap-12">
        {/* LEFT: copy */}
        <div className="ag-intro-copy relative z-10">
          <motion.div
            initial={false}
          >
            <Eyebrow>Agentix · AI automation agency</Eyebrow>
          </motion.div>

          <h1 className="display mt-8 text-balance text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="inline-block">
              AI agents for what comes
            </span>{" "}
            <span className="text-gradient inline-block">
              after every call.
            </span>
          </h1>

          <div>
            <motion.p
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
              initial={false}
            >
              Turn calls and emails into clear next steps. Review sales promises, flag urgent requests and keep follow-ups moving.
            </motion.p>
          </div>

          <div>
            <motion.div
              className="mt-9 flex flex-wrap items-center gap-4"
              initial={false}
            >
              <Magnetic>
                <Button href={hero.ctaPrimary.href} arrow data-cursor className="shine">
                  {hero.ctaPrimary.label}
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href="#agents" variant="outline" data-cursor>
                  Explore six agents ↓
                </Button>
              </Magnetic>
            </motion.div>
          </div>

          <div>
            <motion.p
              className="mt-6 text-xs font-medium tracking-wide text-faint"
              initial={false}
            >
              {hero.trustLine}
            </motion.p>
          </div>

          <motion.dl
            className="mt-14 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4"
            initial={false}
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { delayChildren: 0, staggerChildren: 0.08 },
              },
            }}
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
                }}
              >
                <dt>
                  <StatValue value={s.value} />
                </dt>
                <dd className="mt-1 text-xs leading-snug text-faint">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <FollowUp />
      </div>
    </section>
    </div>
  );
}


