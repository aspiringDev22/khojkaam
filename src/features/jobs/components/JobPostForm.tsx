import type { Availability, JobDraft } from "../model/types";

type JobPostFormProps = {
  jobForm: JobDraft;
  categories: string[];
  locations: string[];
  availabilityOptions: Availability[];
  canPost: boolean;
  onChange: (patch: Partial<JobDraft>) => void;
  onSubmit: () => void;
};

export function JobPostForm({
  jobForm,
  categories,
  locations,
  availabilityOptions,
  canPost,
  onChange,
  onSubmit,
}: JobPostFormProps) {
  return (
    <div className="card border border-neutral-200 bg-white shadow-sm">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Post a Role</h2>
          <span className="badge badge-outline">Shopkeepers</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="form-control sm:col-span-2">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Job Title
            </span>
            <input
              className="input input-bordered bg-white"
              placeholder="e.g. Evening Cashier"
              value={jobForm.title}
              onChange={(event) => onChange({ title: event.target.value })}
            />
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Category
            </span>
            <select
              className="select select-bordered bg-white"
              value={jobForm.category}
              onChange={(event) => onChange({ category: event.target.value })}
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
              value={jobForm.location}
              onChange={(event) => onChange({ location: event.target.value })}
            >
              {locations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Shop Type
            </span>
            <input
              className="input input-bordered bg-white"
              placeholder="e.g. Kirana / Salon"
              value={jobForm.shopType}
              onChange={(event) => onChange({ shopType: event.target.value })}
            />
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Availability
            </span>
            <select
              className="select select-bordered bg-white"
              value={jobForm.availability}
              onChange={(event) =>
                onChange({ availability: event.target.value as Availability })
              }
            >
              {availabilityOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="form-control sm:col-span-2">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Requirements
            </span>
            <textarea
              className="textarea textarea-bordered h-24 bg-white"
              placeholder="Skills, shift timings, language preferences"
              value={jobForm.requirements}
              onChange={(event) =>
                onChange({ requirements: event.target.value })
              }
            />
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Contact Name
            </span>
            <input
              className="input input-bordered bg-white"
              value={jobForm.contactName}
              onChange={(event) => onChange({ contactName: event.target.value })}
            />
          </label>
          <label className="form-control">
            <span className="label-text text-xs uppercase tracking-widest text-neutral-500">
              Contact Phone
            </span>
            <input
              className="input input-bordered bg-white"
              placeholder="+91 98xxx xxxxx"
              value={jobForm.contactPhone}
              onChange={(event) => onChange({ contactPhone: event.target.value })}
            />
          </label>
        </div>
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-neutral-500">
            Matching uses role, location, and availability.
          </p>
          <button className="btn btn-neutral" disabled={!canPost} onClick={onSubmit}>
            Post Job
          </button>
        </div>
      </div>
    </div>
  );
}
