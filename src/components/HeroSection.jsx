import { Link } from "react-router-dom";
import { liveRecipes } from "../data/recipes";
import {
  bases,
  batchPrep,
  breakfasts,
  creamis,
  desserts,
  powerups,
  quickLunches,
  sauces,
  snackBoxes,
} from "../data/cookbook";
import track from "../hooks/useTrack";
import cardImage from "../utils/cardImage";
import SocialLinks from "./SocialLinks";

const TOTAL_POWERUPS =
  bases.length +
  batchPrep.length +
  breakfasts.length +
  creamis.length +
  desserts.length +
  powerups.length +
  quickLunches.length +
  sauces.length +
  snackBoxes.length;

const HERO_IMG =
  "/images/pizza-leftover-meatballs/hero-split-pizza-leftover-meatballs-polished.webp";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand/10 via-page to-page">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="relative max-w-5xl mx-auto px-4 pt-5 pb-12 sm:pt-6 sm:pb-16">
        {/* Top Social Bar */}
        <div className="mb-8 sm:mb-10">
          <SocialLinks variant="hero" location="hero_top" />
        </div>

        <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
          {/* Framed Split-Plate Visual */}
          <div className="flex-shrink-0 w-full sm:max-w-md lg:max-w-none lg:w-[45%]">
            <div className="bg-surface border border-line rounded-2xl p-2.5 shadow-lg">
              <div className="relative overflow-hidden rounded-xl border border-line">
                <img
                  {...cardImage(HERO_IMG, {
                    sizes: "(min-width: 1024px) 440px, (min-width: 640px) 448px, 100vw",
                  })}
                  width="2048"
                  height="2048"
                  alt="Split plate — adult half-pizza plus five lean-beef meatballs next to a kid's single-serve pizza and two meatballs"
                  fetchPriority="high"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                    Same Cook &middot; Different Plates
                  </span>
                </div>
              </div>

              {/* Adult vs Kid Split Legend */}
              <div className="grid grid-cols-2 gap-2 mt-2.5">
                <div className="rounded-xl bg-adultsoft border border-adultline px-3 py-2 text-left">
                  <div className="text-[10px] font-black uppercase tracking-wider text-adult">
                    Adult Plate
                  </div>
                  <div className="text-xs text-ink font-semibold mt-0.5 leading-snug">
                    High-protein, bold finish
                  </div>
                </div>
                <div className="rounded-xl bg-kidsoft border border-kidline px-3 py-2 text-left">
                  <div className="text-[10px] font-black uppercase tracking-wider text-kid">
                    Kid Plate
                  </div>
                  <div className="text-xs text-ink font-semibold mt-0.5 leading-snug">
                    Familiar, mild, zero extra cook
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-brand/30 mb-4">
              <span className="text-brand font-black text-[11px] tracking-[0.18em] uppercase">
                The Split Plate
              </span>
              <span className="text-faint text-[10px]">&bull;</span>
              <span className="text-muted text-[11px] font-semibold">
                Family Dinner System
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-black tracking-tight text-ink leading-[1.06]">
              One meal.
              <br />
              <span className="text-brand">Two plates.</span>
            </h1>

            <p className="text-ink/90 font-medium mt-4 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              High-protein family dinners where adults eat what they actually want and kids eat what they&apos;ll actually finish.
            </p>
            <p className="text-muted mt-2 text-sm max-w-lg mx-auto lg:mx-0 leading-relaxed">
              One shared cook. No separate meals. Pick a weekly plan, shop once, cook 2–3 nights, and let leftovers handle the rest.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex gap-2.5 mt-6 flex-wrap justify-center lg:justify-start">
              <a
                href="#your-week"
                onClick={() => track("hero_cta_click", { cta: "see_this_week" })}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand text-brandink font-black rounded-xl hover:opacity-95 transition-all hover:-translate-y-0.5 cursor-pointer text-sm shadow-md"
              >
                <span>See This Week&apos;s Plan</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <Link
                to="/dinners"
                onClick={() => track("hero_cta_click", { cta: "browse_dinners" })}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-surface text-ink font-bold rounded-xl border border-line hover:border-brand/50 hover:bg-surface2 transition-all text-sm"
              >
                <span>Browse Dinners</span>
              </Link>
              <Link
                to="/cookbook"
                onClick={() => track("hero_cta_click", { cta: "browse_powerups" })}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-surface text-muted hover:text-ink font-bold rounded-xl border border-line hover:border-brand/50 hover:bg-surface2 transition-all text-sm"
              >
                <span>Power-Ups</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Live Kitchen Stats */}
            <div className="mt-7 pt-6 border-t border-line/80 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-lg sm:text-xl font-black text-ink">
                  {liveRecipes.length}
                </div>
                <div className="text-[11px] text-muted font-medium">
                  Split Dinners
                </div>
              </div>
              <div className="text-center lg:text-left border-x border-line/70 px-2 lg:border-x-0 lg:px-0">
                <div className="text-lg sm:text-xl font-black text-brand">
                  {TOTAL_POWERUPS}
                </div>
                <div className="text-[11px] text-muted font-medium">
                  Power-Ups &amp; Creamis
                </div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-lg sm:text-xl font-black text-ink">
                  ~30 min
                </div>
                <div className="text-[11px] text-muted font-medium">
                  Weeknight Avg
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
