type HighlightsPanelProps = {
  isSeeker: boolean;
};

const seekerHighlights = [
  "Profiles with clear availability get 2x responses.",
  "Add a short headline to stand out in the deck.",
  "Requesting contact opens a private chat flow.",
];

const hirerHighlights = [
  "Roles with hourly range get faster matches.",
  "Specify shift timing to boost applicant quality.",
  "Respond within 24 hours for top visibility.",
];

export function HighlightsPanel({ isSeeker }: HighlightsPanelProps) {
  const items = isSeeker ? seekerHighlights : hirerHighlights;

  return (
    <div className="card border border-neutral-200 bg-white shadow-sm">
      <div className="card-body">
        <h2 className="font-display text-xl font-semibold">
          {isSeeker ? "Seeker Highlights" : "Hirer Signals"}
        </h2>
        <div className="mt-3 grid gap-3">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
