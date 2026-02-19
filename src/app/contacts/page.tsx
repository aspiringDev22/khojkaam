"use client";

import { useMemo } from "react";

import Link from "next/link";

import { useJobStore } from "../../features/jobs/store/useJobStore";

export default function ContactsPage() {
  const { jobs, isAuthenticated } = useJobStore();

  const unlocked = useMemo(
    () => jobs.filter((job) => job.revealContact),
    [jobs]
  );

  return (
    <div className="flex flex-col gap-6">
      <header className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur">
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          Contacts
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-neutral-900">
          Unlocked matches
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Only mutual matches appear here once contact details are unlocked.
        </p>
      </header>

      {!isAuthenticated ? (
        <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-neutral-600">
            Log in to view unlocked contacts.
          </p>
          <div className="mt-4">
            <Link href="/auth" className="cta-button">
              Go to login
            </Link>
          </div>
        </div>
      ) : unlocked.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-neutral-300 bg-white/60 p-6 text-sm text-neutral-600">
          No unlocked contacts yet. Request a contact on the Home tab to see it
          here.
        </div>
      ) : (
        <div className="grid gap-4">
          {unlocked.map((job) => (
            <article
              key={job.id}
              className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-neutral-900">
                    {job.title}
                  </h2>
                  <p className="text-sm text-neutral-500">
                    {job.shopType} · {job.location}
                  </p>
                </div>
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-600">
                  {job.availability}
                </span>
              </div>
              <div className="mt-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm">
                <p className="font-semibold text-neutral-900">
                  {job.contactName}
                </p>
                <p className="text-neutral-600">{job.contactPhone}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
