import { useState } from "react";
import { Link } from "react-router-dom";
import { liveRecipes, comingSoonRecipes } from "../data/recipes";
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
import useMeta from "../hooks/useMeta";
import HeroSection from "../components/HeroSection";
import HowItWorks from "../components/HowItWorks";
import YourWeek from "../components/YourWeek";
import RecipeCard from "../components/RecipeCard";
import EmailCapture from "../components/EmailCapture";
import SocialLinks from "../components/SocialLinks";
import cardImage from "../utils/cardImage";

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

const KITCHEN_LANES = [
  {
    to: "/dinners",
    eyebrow: `${liveRecipes.length} Split Recipes`,
    title: "Weeknight Dinners",
    desc: "Shared base cooks with clear adult macros and kid-friendly finishes.",
    image: "/images/sheet-pan-chicken-fajitas/hero-polished.webp",
    cta: "Explore dinners",
  },
  {
    to: "/cookbook",
    eyebrow: `${TOTAL_POWERUPS} Recipes · ${creamis.length} Creamis`,
    title: "Power-Ups & Creamis",
    desc: "5-minute sauces, high-protein lunches, snack boxes, and Ninja Creami pints.",
    image: "/images/white-drop-cookies-n-creme-creami/hero-finished-white-drop-cookies-n-creme-creami-polished.webp",
    cta: "Open Power-Ups",
  },
  {
    to: "/leftovers",
    eyebrow: "Zero Waste Tool",
    title: "Use What's in Your Fridge",
    desc: "Pick an ingredient or store staple you already have and find meals that use it.",
    image: "/images/golden-garlic-rice-bowl-steak/hero-split-family-bowls-polished.webp",
    cta: "Match ingredients",
  },
  {
    to: "/favorites",
    eyebrow: "Tested Staples",
    title: "Kitchen Picks",
    desc: "The exact shortcuts, containers, and gear that earned a permanent spot.",
    image: "/images/deli-dill-snack-box/hero-deli-dill-snack-box-polished.webp",
    cta: "See kitchen picks",
  },
];

function TrustCard({ badge, title, desc }) {
  return (
    <div className="bg-surface border border-line rounded-2xl p-6 text-left hover:border-brand/40 transition-colors">
      <span className="inline-block text-[10px] font-black uppercase tracking-[0.16em] text-brand bg-brand/10 border border-brand/20 px-2.5 py-1 rounded-md mb-3">
        {badge}
      </span>
      <h3 className="text-ink font-black text-base">{title}</h3>
      <p className="text-muted text-xs mt-2 leading-relaxed">{desc}</p>
    </div>
  );
}

function ExploreKitchenSection() {
  return (
    <section className="border-b border-line bg-surface/25">
      <div className="max-w-6xl mx-auto px-4 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
          <div>
            <p className="text-brand text-xs font-black uppercase tracking-[0.18em] mb-1.5">
              Explore the Kitchen
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-ink">
              More Than Just Dinner
            </h2>
          </div>
          <p className="text-muted text-xs sm:text-sm max-w-md">
            Every system piece in one place — dinners, sauces, quick lunches, protein pints, and pantry shortcuts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KITCHEN_LANES.map((lane) => (
            <Link
              key={lane.to}
              to={lane.to}
              className="group bg-surface border border-line rounded-2xl overflow-hidden hover:border-brand/50 hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="relative h-40 overflow-hidden bg-surface2">
                <img
                  {...cardImage(lane.image, {
                    sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
                  })}
                  alt={lane.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    {lane.eyebrow}
                  </span>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-ink font-black text-base group-hover:text-brand transition-colors">
                  {lane.title}
                </h3>
                <p className="text-muted text-xs mt-1.5 leading-relaxed flex-1">
                  {lane.desc}
                </p>
                <span className="text-brand text-xs font-bold mt-3 inline-flex items-center gap-1 group-hover:underline">
                  <span>{lane.cta}</span>
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function MakeAheadDessertCallout() {
  const featured = desserts.find((d) => d.bestFor?.includes("Make-ahead"));
  if (!featured) return null;
  const proteinLabel = featured.proteinPerServing != null
    ? `${featured.proteinPerServing}g protein per serving`
    : featured.protein != null
      ? `${featured.protein}g protein per serving`
      : featured.proteinBaseEstimate != null
        ? `~${featured.proteinBaseEstimate}g protein in base`
        : null;
  return (
    <section className="border-b border-line bg-gradient-to-br from-brand/15 via-page to-page">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="text-brand text-xs font-black uppercase tracking-wider">
            This Week&apos;s Make-Ahead Dessert
          </span>
          <span className="text-faint text-[10px]">&bull;</span>
          <span className="text-muted text-xs">Build Sunday, eat through Thursday</span>
        </div>
        <Link
          to={`/cookbook/${featured.id}`}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-surface border border-brand/25 rounded-2xl overflow-hidden hover:border-brand/50 hover:-translate-y-0.5 transition-all group"
        >
          {featured.heroImage && (
            <img
              {...cardImage(featured.heroImage, { sizes: "(min-width: 640px) 50vw, 100vw" })}
              alt={featured.title}
              className="w-full h-full object-cover sm:max-h-64"
              loading="lazy"
            />
          )}
          <div className="p-5 sm:p-6 flex flex-col justify-center">
            <h3 className="text-ink font-black text-lg sm:text-xl group-hover:text-brand transition-colors">
              {featured.title}
            </h3>
            <p className="text-muted text-xs mt-1">{featured.tagline}</p>
            <div className="flex items-center gap-2 mt-3 text-[11px] text-muted flex-wrap">
              {proteinLabel && (
                <>
                  <span className="text-brand font-bold">{proteinLabel}</span>
                  <span>&middot;</span>
                </>
              )}
              <span>~{featured.caloriesPerServing} cal</span>
              <span>&middot;</span>
              <span>
                {featured.servings} serving{featured.servings === 1 ? "" : "s"}
              </span>
              <span>&middot;</span>
              <span>{featured.time}</span>
            </div>
            <p className="text-muted text-xs mt-3 leading-relaxed line-clamp-3">
              {featured.useThisWhen}
            </p>
            <span className="text-brand text-xs font-bold mt-4 inline-flex items-center gap-1 group-hover:underline">
              <span>See the build</span>
              <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

const RECIPE_FILTERS = [
  "All",
  "Core Signatures",
  "Family Dinner",
  "Weeknight Assembly",
  "Fast Meals",
];

export default function HomePage() {
  useMeta({
    description:
      "High-protein family dinners with the Split Cook Method. One cook, two plates — adults and kids from the same workflow.",
  });
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleRecipes =
    activeCategory === "All"
      ? liveRecipes
      : liveRecipes.filter((r) => r.category === activeCategory);

  return (
    <div className="min-h-screen bg-page text-ink">
      <HeroSection />
      <HowItWorks />
      <YourWeek />

      <ExploreKitchenSection />
      <MakeAheadDessertCallout />

      {/* All Live Recipes */}
      <section id="all-recipes" className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <p className="text-brand text-xs font-black uppercase tracking-[0.18em] mb-1.5">
                Full Dinner Library
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-ink">
                All Split-Plate Dinners
              </h2>
              <p className="text-muted text-sm mt-1">
                Recipes for real life — with step-by-step photos, shared base cooks, and clear serving notes.
              </p>
            </div>

            {/* Category filter pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {RECIPE_FILTERS.map((cat) => {
                const count =
                  cat === "All"
                    ? liveRecipes.length
                    : liveRecipes.filter((r) => r.category === cat).length;
                if (count === 0) return null;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? "bg-brand text-brandink"
                        : "bg-surface border border-line text-muted hover:text-ink hover:border-brand/40"
                    }`}
                  >
                    {cat} <span className="opacity-75 text-[10px]">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleRecipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      {comingSoonRecipes.length > 0 && (
        <section className="border-b border-line bg-surface/30">
          <div className="max-w-6xl mx-auto px-4 py-16">
            <h2 className="text-2xl font-black text-ink mb-2">Coming Next</h2>
            <p className="text-muted text-sm mb-6">
              These are being built to the same standard. Real recipes, real photos, real split-cook method.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {comingSoonRecipes.map((r) => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Email capture — after seeing the food */}
      <section className="border-b border-line bg-surface/20">
        <div className="max-w-3xl mx-auto px-4 py-12">
          <EmailCapture />
        </div>
      </section>

      {/* Real Life — Trust */}
      <section className="border-b border-line">
        <div className="max-w-5xl mx-auto px-4 py-16 text-center">
          <p className="text-brand text-xs font-black uppercase tracking-[0.18em] mb-2">
            Practical By Design
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-ink mb-8">
            Built for Real Life
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <TrustCard
              badge="One Workflow"
              title="No separate dinners"
              desc="One cook, two outcomes. Adults and kids eat from the same shared base without short-order cooking."
            />
            <TrustCard
              badge="Smart Shortcuts"
              title="No exotic ingredients"
              desc="Grocery store staples, jarred sauces that earn their keep, and pre-cooked proteins welcome."
            />
            <TrustCard
              badge="Weeknight Speed"
              title="No 90-min projects"
              desc="Most dinners hit the table in ~30 minutes. Repeatable systems that survive a busy Tuesday."
            />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-b border-line bg-surface/25">
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-ink">Why This Works</h2>
          <p className="text-muted mt-3 text-sm max-w-xl mx-auto leading-relaxed">
            Most family dinner systems fail because they assume everyone at the table eats the exact same plate. This one doesn&apos;t.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
            {["Real Flavor", "Honest Macros", "Flexible Plates", "Repeatable"].map((l) => (
              <div key={l} className="bg-surface border border-brand/25 rounded-xl px-3 py-3.5">
                <span className="text-brand text-xs font-black uppercase tracking-wider">{l}</span>
              </div>
            ))}
          </div>
          <blockquote className="mt-8 bg-surface border border-line rounded-2xl p-6 max-w-xl mx-auto">
            <p className="text-ink/90 text-sm italic leading-relaxed">
              &ldquo;I build dinners that work for my family — adults eat what they want, kids eat what they&apos;ll finish, and nobody cooks twice.&rdquo;
            </p>
            <footer className="mt-3 text-xs text-muted font-semibold">
              — Tushar &middot;{" "}
              <Link to="/about" className="text-brand hover:underline">
                Read the story &rarr;
              </Link>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line py-10 px-4 text-center text-faint text-sm">
        <img src="/images/favicon.png" alt="The Split Plate" className="w-10 h-10 mx-auto mb-2" />
        <p className="text-brand font-black text-xs tracking-[0.2em] uppercase">The Split Plate</p>
        <p className="text-muted font-semibold mt-1.5 text-xs">
          Dinners &middot; Power-Ups &middot; Weekly Plans
        </p>

        <div className="mt-5">
          <SocialLinks variant="footer" location="footer" />
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 flex-wrap">
          <Link to="/dinners" className="text-faint text-xs hover:text-brand transition-colors">Dinners</Link>
          <Link to="/cookbook" className="text-faint text-xs hover:text-brand transition-colors">Power-Ups</Link>
          <Link to="/leftovers" className="text-faint text-xs hover:text-brand transition-colors">Leftovers</Link>
          <Link to="/favorites" className="text-faint text-xs hover:text-brand transition-colors">Kitchen Picks</Link>
          <Link to="/about" className="text-faint text-xs hover:text-brand transition-colors">About</Link>
          <Link to="/privacy" className="text-faint text-xs hover:text-brand transition-colors">Privacy</Link>
          <Link to="/terms" className="text-faint text-xs hover:text-brand transition-colors">Terms</Link>
        </div>
        <p className="mt-4 text-xs text-faint">One cook. Two plates. Done.</p>
      </footer>
    </div>
  );
}
