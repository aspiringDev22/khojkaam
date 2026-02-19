import type { FlowType } from "../model/types";

type FlowToggleProps = {
  activeFlow: FlowType;
  onChange: (flow: FlowType) => void;
};

export function FlowToggle({ activeFlow, onChange }: FlowToggleProps) {
  const isSeeker = activeFlow === "seeker";

  return (
    <div className="flow-toggle flex items-center gap-2 rounded-full bg-white/80 p-1 shadow-sm">
      <button
        className={`flow-pill ${isSeeker ? "is-active" : ""}`}
        onClick={() => onChange("seeker")}
      >
        Find Work
      </button>
      <button
        className={`flow-pill ${!isSeeker ? "is-active" : ""}`}
        onClick={() => onChange("hirer")}
      >
        Hire Talent
      </button>
    </div>
  );
}
