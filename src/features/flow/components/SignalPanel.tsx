export function SignalPanel() {
  return (
    <div className="glass-card rounded-3xl border border-white/70 bg-white/70 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <span className="badge-soft">Status</span>
          <h3 className="mt-2 text-xl font-semibold">Live Signals</h3>
        </div>
        <p className="text-xs text-neutral-500">Updated just now</p>
      </div>
      <div className="mt-4 grid gap-3">
        {[
          "Match strength is higher when availability aligns.",
          "High response rates for roles with clear shift timings.",
          "Contact unlock stays private until both sides agree.",
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm text-neutral-600"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
