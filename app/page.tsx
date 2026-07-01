import Link from "next/link";

const stats = [
  {
    value: "100%",
    label: "Consent-First",
    description: "Your agent only acts when you explicitly approve.",
  },
  {
    value: "0",
    label: "Hidden Sharing",
    description: "No silent data harvesting. Ever.",
  },
  {
    value: "$5M",
    label: "Strategic Funding",
    description: "Backed by hushhTech Evergreen Renaissance AI Fund.",
  },
];

const features = [
  {
    title: "iOS-verified access only",
    description: "Your data stays encrypted and private on your device.",
  },
  {
    title: "Fully open source",
    description: "Audit the code yourself without black boxes or vague promises.",
  },
  {
    title: "Built by ex-Google AI engineers",
    description: "Enterprise-grade infrastructure meets true personal control.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f5f8f2_0%,#ffffff_24%,#f7f6f2_100%)] text-slate-950">
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,#9fe870_0%,transparent_48%)] opacity-35" />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-8 sm:px-8 lg:px-10">
          <header className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-5 py-3 backdrop-blur">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700">
                Hushh
              </p>
              <p className="text-sm text-slate-600">Consent-first personal AI</p>
            </div>
            <Link
              href="/about"
              className="rounded-full border border-slate-900 px-4 py-2 text-sm font-semibold transition hover:bg-slate-900 hover:text-white"
            >
              About us
            </Link>
          </header>

          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-900">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Your data. Your consent. Your agent.
              </div>
              <div className="space-y-5">
                <p className="max-w-lg text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Personal AI with actual boundaries
                </p>
                <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-balance sm:text-6xl lg:text-7xl">
                  Why Hushh?
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                  Your data. Your consent. Your AI agent that actually works for
                  you, not the platforms trying to extract from you.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#get-started"
                  className="rounded-2xl bg-slate-950 px-7 py-4 text-center text-base font-semibold text-white transition hover:bg-slate-800"
                >
                  Get Early Access
                </a>
                <Link
                  href="/about"
                  className="rounded-2xl border border-slate-950/15 bg-white px-7 py-4 text-center text-base font-semibold text-slate-950 transition hover:border-slate-950 hover:bg-slate-50"
                >
                  Learn more about us
                </Link>
              </div>
            </div>

            <div className="grid gap-4 rounded-[2rem] border border-slate-900/10 bg-slate-950 p-5 text-white shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">
                  Agent posture
                </p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.05em]">
                  Permission before action.
                </p>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
                  Hushh is designed so your AI agent behaves like a trusted
                  delegate, not a surveillance layer with a chat interface.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-4xl font-semibold tracking-[-0.05em]">1 tap</p>
                  <p className="mt-2 text-sm text-slate-300">
                    Explicit approval before anything sensitive happens.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-4xl font-semibold tracking-[-0.05em]">24/7</p>
                  <p className="mt-2 text-sm text-slate-300">
                    AI assistance without surrendering ownership of your data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="why-hushh" className="px-6 pb-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(15,23,42,0.06)] backdrop-blur sm:p-10 lg:p-14">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
              Why people trust Hushh
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">
              Built to work for you.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Privacy is the default, consent is explicit, and the product is
              shaped around a user-owned agent instead of opaque data pipelines.
            </p>
          </div>

          <div className="mb-14 grid gap-6 md:grid-cols-3">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f6f7f3_100%)] p-8 text-center"
              >
                <p className="text-5xl font-semibold tracking-[-0.06em] text-emerald-600">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {stat.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_0.88fr] lg:items-start">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">
                What changes
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">
                A personal AI stack with guardrails users can understand.
              </h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
                Most AI products ask for trust up front and explanations later.
                Hushh flips that model by making consent visible and control
                revocable.
              </p>
            </div>

            <ul className="space-y-5">
              {features.map((feature) => (
                <li
                  key={feature.title}
                  className="flex gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6"
                >
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-xl font-semibold text-emerald-600">
                    ✓
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-slate-950">
                      {feature.title}
                    </p>
                    <p className="mt-2 text-base leading-7 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="get-started" className="px-6 pb-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[linear-gradient(135deg,#101827_0%,#1f4f38_100%)] p-8 text-white shadow-[0_30px_80px_rgba(16,24,39,0.2)] sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">
            Get started
          </p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            Join the early access list for a more accountable AI experience.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            Explore the product vision, share interest early, and follow the
            build-out of a consent-first agent platform.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:hello@hushh.ai?subject=Early%20Access"
              className="rounded-2xl bg-white px-7 py-4 text-center text-base font-semibold text-slate-950 transition hover:bg-emerald-50"
            >
              Request invite
            </a>
            <Link
              href="/about"
              className="rounded-2xl border border-white/20 px-7 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
            >
              Read the story
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
