import { getMatch } from "../lib/getMatch";
import type { Job, SeekerProfile } from "../model/types";

type MatchDeckProps = {
  jobs: Job[];
  profile: SeekerProfile;
  onRevealContact: (jobId: string) => void;
};

export function MatchDeck({ jobs, profile, onRevealContact }: MatchDeckProps) {
  return (
    <div className="card border border-amber-100/60 bg-gradient-to-br from-white via-white to-amber-50/70 shadow-[0_18px_36px_rgba(17,24,39,0.08)]">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-neutral-900">
            Match Deck
          </h2>
          <span className="badge badge-outline border-amber-200 text-neutral-700">
            Contact unlock ₹50 (future)
          </span>
        </div>
        <div className="stagger mt-4 flex flex-col gap-4">
          {jobs.map((job) => {
            const match = getMatch(job, profile);
            return (
              <article
                key={job.id}
                className="rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {job.title}
                    </h3>
                    <p className="text-sm text-neutral-500">
                      {job.shopType} · Posted {job.createdAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="badge badge-neutral">{job.category}</span>
                    <span className="badge badge-outline border-sky-200 text-neutral-700">
                      {job.location}
                    </span>
                    <span className="badge badge-outline border-amber-200 text-neutral-700">
                      {job.availability}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-neutral-700">
                  {job.requirements}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={`badge ${
                        match.roleMatch ? "badge-success" : "badge-ghost"
                      }`}
                    >
                      Role
                    </span>
                    <span
                      className={`badge ${
                        match.locationMatch ? "badge-success" : "badge-ghost"
                      }`}
                    >
                      Location
                    </span>
                    <span
                      className={`badge ${
                        match.availabilityMatch
                          ? "badge-success"
                          : "badge-ghost"
                      }`}
                    >
                      Availability
                    </span>
                    <span className="text-neutral-500">
                      Match score {match.score}/3
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {job.revealContact ? (
                      <div className="text-right text-sm">
                        <p className="font-medium">{job.contactName}</p>
                        <p className="text-neutral-500">{job.contactPhone}</p>
                      </div>
                    ) : (
                      <button
                        className="cta-button"
                        disabled={!match.isMatch}
                        onClick={() => onRevealContact(job.id)}
                      >
                        Request Contact
                      </button>
                    )}
                  </div>
                </div>
                {!match.isMatch && (
                  <p className="mt-2 text-xs text-neutral-500">
                    Adjust profile to unlock contact.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
