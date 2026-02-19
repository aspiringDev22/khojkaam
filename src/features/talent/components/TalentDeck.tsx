import type { Applicant } from "../model/types";

type TalentDeckProps = {
  applicants: Applicant[];
};

export function TalentDeck({ applicants }: TalentDeckProps) {
  return (
    <div className="card border border-sky-100/70 bg-gradient-to-br from-white via-white to-sky-50/70 shadow-[0_18px_36px_rgba(15,23,42,0.08)]">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Talent Deck
          </h2>
          <span className="badge badge-outline border-sky-200 text-neutral-700">
            Top matches today
          </span>
        </div>
        <div className="stagger mt-4 grid gap-4">
          {applicants.map((applicant) => (
            <article
              key={applicant.name}
              className="rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {applicant.name}
                  </h3>
                  <p className="text-sm text-neutral-500">
                    {applicant.role} · {applicant.location}
                  </p>
                </div>
                <span className="badge badge-neutral">
                  {applicant.availability}
                </span>
              </div>
              <p className="mt-3 text-sm text-neutral-700">
                {applicant.highlight}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-neutral-500">
                  Match confidence: High
                </span>
                <button className="cta-button">Request Intro</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
