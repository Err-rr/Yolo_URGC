export default function Policy() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-2 text-3xl font-semibold text-white">
          Policy & Governance
        </h1>
        <p className="mb-10 text-sm text-white/60">
          Regulatory guidelines, governance rules, and system-level policies
          governing urban interventions and decision-making.
        </p>

        <div className="space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="mb-2 text-sm font-semibold text-white">
              Voting Policy
            </h2>
            <p className="text-xs leading-relaxed text-white/60">
              Defines eligibility, authority, and limitations for submitting
              official votes on urban proposals. Each official vote is final and
              auditable.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="mb-2 text-sm font-semibold text-white">
              Data & Transparency
            </h2>
            <p className="text-xs leading-relaxed text-white/60">
              Ensures transparency in metrics, simulations, and outcomes while
              maintaining data integrity and audit trails.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="mb-2 text-sm font-semibold text-white">
              Ethical Use
            </h2>
            <p className="text-xs leading-relaxed text-white/60">
              Governs ethical deployment of AI-driven urban planning tools,
              ensuring fairness, sustainability, and responsible use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
