function StepCard({ num, tone, title, desc, isSplit }) {
  const styles = {
    brand: {
      card: "bg-surface border-brand/40",
      bar: "bg-brand",
      badge: "bg-brand text-brandink",
      title: "text-brand",
    },
    neutral: {
      card: "bg-surface border-line",
      bar: "bg-gradient-to-r from-adult to-kid",
      badge: "bg-surface2 border border-line text-ink",
      title: "text-ink",
    },
    adult: {
      card: "bg-adultsoft border-adultline",
      bar: "bg-adult",
      badge: "bg-adult text-white",
      title: "text-adult",
    },
    kid: {
      card: "bg-kidsoft border-kidline",
      bar: "bg-kid",
      badge: "bg-kid text-brandink",
      title: "text-kid",
    },
  }[tone];

  return (
    <div className={`relative overflow-hidden border ${styles.card} rounded-2xl p-5 text-center transition-transform hover:-translate-y-0.5`}>
      <div className={`absolute inset-x-0 top-0 h-1 ${styles.bar}`} aria-hidden="true" />
      <div
        className={`w-10 h-10 rounded-xl ${styles.badge} flex items-center justify-center text-sm font-black mx-auto mb-3`}
        aria-label={isSplit ? `Step ${num}` : undefined}
      >
        <span aria-hidden={isSplit ? "true" : undefined}>{isSplit ? "\u2194" : num}</span>
      </div>
      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-faint mb-1">
        Step {num}
      </div>
      <h3 className={`font-black text-sm ${styles.title}`}>{title}</h3>
      <p className="text-muted text-xs mt-1.5 leading-relaxed">{desc}</p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="border-b border-line bg-surface/40">
      <div className="max-w-5xl mx-auto px-4 py-14 sm:py-16">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-2">
            How It Works
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-ink">
            The Split Cook Method
          </h2>
          <p className="text-muted text-sm mt-2 max-w-xl mx-auto">
            Start together, split at the exact right moment, and finish each plate for the person eating it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StepCard
            num="1"
            tone="brand"
            title="Cook the Base"
            desc="Protein, carbs, and foundation together. No spice. No extra pans."
          />
          <StepCard
            num="2"
            tone="neutral"
            title="Split Smart"
            desc="Divide portions or pans right before sauces, heat, or toppings go in."
            isSplit
          />
          <StepCard
            num="3"
            tone="adult"
            title="Adult Finish"
            desc="Bold sauces, real heat, crunch, and adult macro targets."
          />
          <StepCard
            num="4"
            tone="kid"
            title="Kid Finish"
            desc="Mild, familiar, and plated the way they actually like to eat."
          />
        </div>

        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-line text-xs text-muted font-medium">
            <span className="text-brand font-bold">One cook.</span>
            <span>Two plates.</span>
            <span className="text-faint">&middot;</span>
            <span>Same amount of time.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
