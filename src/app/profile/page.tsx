"use client";

import Link from "next/link";

import { useJobStore } from "../../features/jobs/store/useJobStore";

export default function ProfilePage() {
  const { profile, isAuthenticated } = useJobStore();

  return (
    <div className="flex flex-col gap-6">
      <header className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur">
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          Profile
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-semibold text-neutral-900">
            Your account
          </h1>
        </div>
        <p className="mt-2 text-sm text-neutral-600">
          This area is a placeholder for profile editing and preferences.
        </p>
      </header>

      {!isAuthenticated ? (
        <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-neutral-600">
            Log in to view your profile details.
          </p>
          <div className="mt-4">
            <Link href="/auth" className="cta-button">
              Go to login
            </Link>
          </div>
        </section>
      ) : (
        <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-neutral-900">
              {profile.name}
            </h2>
            <p className="text-sm text-neutral-500">{profile.role}</p>
          </div>
          <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-600">
            Active
          </span>
        </div>

        <div className="mt-5 grid gap-3 text-sm text-neutral-700">
          <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3">
            <span className="text-neutral-500">Location</span>
            <span className="font-semibold text-neutral-900">
              {profile.location}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3">
            <span className="text-neutral-500">Availability</span>
            <span className="font-semibold text-neutral-900">
              {profile.availability}
            </span>
          </div>
        </div>

        <button
          className="btn btn-outline mt-6 w-full"
          type="button"
          disabled
        >
          Edit profile (coming soon)
        </button>
      </section>
      )}
    </div>
  );
}
