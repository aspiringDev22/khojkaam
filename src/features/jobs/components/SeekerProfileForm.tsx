import type { Availability, SeekerProfile } from "../model/types";

type SeekerProfileFormProps = {
  profile: SeekerProfile;
  categories: string[];
  locations: string[];
  availabilityOptions: Availability[];
  onProfileChange: (patch: Partial<SeekerProfile>) => void;
};

export function SeekerProfileForm({
  profile,
  categories,
  locations,
  availabilityOptions,
  onProfileChange,
}: SeekerProfileFormProps) {
  return (
    <div className="card border border-neutral-200 bg-white shadow-sm">
      <div className="card-body">
        <h2 className="font-display text-xl font-semibold">Seeker Profile</h2>
        <p className="text-sm text-neutral-500">
          This drives matching. No auto-match; contact unlock is requested per
          job.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Name
            </span>
            <input
              className="input input-bordered bg-white"
              value={profile.name}
              onChange={(event) => onProfileChange({ name: event.target.value })}
            />
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Role
            </span>
            <select
              className="select select-bordered bg-white"
              value={profile.role}
              onChange={(event) => onProfileChange({ role: event.target.value })}
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Location
            </span>
            <select
              className="select select-bordered bg-white"
              value={profile.location}
              onChange={(event) =>
                onProfileChange({ location: event.target.value })
              }
            >
              {locations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Availability
            </span>
            <select
              className="select select-bordered bg-white"
              value={profile.availability}
              onChange={(event) =>
                onProfileChange({
                  availability: event.target.value as Availability,
                })
              }
            >
              {availabilityOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
