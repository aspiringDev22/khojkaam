type JourneyPanelProps = {
  isSeeker: boolean;
};

const seekerSteps = [
  {
    title: "Build Profile",
    text: "Tell us role, location, and availability.",
  },
  {
    title: "Match Deck",
    text: "Swipe-like cards show your strongest fits.",
  },
  {
    title: "Request Contact",
    text: "Unlock details once it is a mutual match.",
  },
];

const hirerSteps = [
  {
    title: "Post Role",
    text: "Define title, shop type, and shift needs.",
  },
  {
    title: "Review Interest",
    text: "See candidate highlights and match signals.",
  },
  {
    title: "Unlock Outreach",
    text: "Request contact when the fit is clear.",
  },
];

export function JourneyPanel({ isSeeker }: JourneyPanelProps) {
  const steps = isSeeker ? seekerSteps : hirerSteps;

  return (
    <div className="glass-card rounded-3xl border border-white/70 bg-white/70 p-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="badge-soft">Flow</span>
          <h2 className="mt-2 text-2xl font-semibold">
            {isSeeker ? "Seeker Journey" : "Hirer Journey"}
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            {isSeeker
              ? "Show your fit, browse matches, request contact."
              : "Publish a role, review interest, unlock outreach."}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span className="rounded-full border border-neutral-200 bg-white px-3 py-1">
            3 steps
          </span>
          <span className="rounded-full border border-neutral-200 bg-white px-3 py-1">
            Safe contact unlock
          </span>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-2xl border border-neutral-200 bg-white/80 p-4"
          >
            <div className="flex items-center gap-3">
              <span className="step-dot">{index + 1}</span>
              <h3 className="font-semibold">{step.title}</h3>
            </div>
            <p className="mt-2 text-sm text-neutral-600">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
