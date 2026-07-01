import Link from "next/link";

const principles = [
  "Consent is required before sensitive actions or data access.",
  "Privacy protections should be visible, not buried in policy language.",
  "Users deserve an AI agent that represents their interests first.",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#eef7e8_0%,#ffffff_30%,#f6f4ee_100%)] px-6 py-10 text-slate-950 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="flex items-center justify-between rounded-full border border-slate-900/10 bg-white/80 px-5 py-3 backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700">
              Hushh
            </p>
            <p className="text-sm text-slate-600">About the team and thesis</p>
          </div>
          <Link
            href="/"
            className="rounded-full border border-slate-900 px-4 py-2 text-sm font-semibold transition hover:bg-slate-900 hover:text-white"
          >
            Back home
          </Link>
        </div>

        <section className="rounded-[2.5rem] border border-slate-200 bg-white/90 p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-10 lg:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
            About Hushh
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Building AI that asks before it acts.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Hushh is grounded in a simple idea: personal AI should behave like a
            loyal representative, not a hidden extraction layer. The product
            direction emphasizes transparent permissions, encrypted device-first
            access, and open-source accountability.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">
                Team DNA
              </p>
              <p className="mt-4 text-3xl font-semibold tracking-[-0.05em]">
                AI expertise with user control as a product constraint.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-300">
                The story here is not just better models. It is better
                incentives, clearer consent flows, and software architecture that
                gives people direct agency over their own information.
              </p>
            </div>

            <ul className="space-y-4">
              {principles.map((principle) => (
                <li
                  key={principle}
                  className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 text-base leading-7 text-slate-700"
                >
                  {principle}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:hello@hushh.ai?subject=About%20Hushh"
              className="rounded-2xl bg-slate-950 px-7 py-4 text-center text-base font-semibold text-white transition hover:bg-slate-800"
            >
              Contact the team
            </a>
            <Link
              href="/#get-started"
              className="rounded-2xl border border-slate-950/15 bg-white px-7 py-4 text-center text-base font-semibold text-slate-950 transition hover:border-slate-950 hover:bg-slate-50"
            >
              Get early access
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
