"use client";

import { useMemo } from "react";

import Link from "next/link";

import { MatchDeck } from "../features/jobs/components/MatchDeck";
import { useJobStore } from "../features/jobs/store/useJobStore";
import { TalentDeck } from "../features/talent/components/TalentDeck";
import { sampleApplicants } from "../features/talent/data/sampleApplicants";

export default function HomePage() {
  const { jobs, profile, revealContact, isAuthenticated } = useJobStore();

  const role = profile.role?.toLowerCase() ?? "";
  const isShopkeeper = role.includes("shop");
  const headline = isShopkeeper ? "Nearby helpers" : "Nearby job postings";

  const matchableJobs = useMemo(() => jobs, [jobs]);

  return (
    <div className="home-page flex flex-col gap-6">
      <section className="rounded-[28px] border border-white/80 bg-gradient-to-br from-white via-white/90 to-amber-50/70 p-6 shadow-[0_18px_40px_rgba(17,24,39,0.08)] backdrop-blur">
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          KhojKaam
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-semibold text-neutral-900">
            {isAuthenticated ? headline : "Welcome to KhojKaam"}
          </h1>
        </div>
        <p className="mt-2 text-sm text-neutral-600">
          {isAuthenticated
            ? isShopkeeper
              ? "Browse verified helpers active near your shop today."
              : "Swipe through roles that match your availability and skills."
            : "Login or sign up to start matching with local shops and helpers."}
        </p>
        {isAuthenticated ? (
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-neutral-600">
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-white shadow-sm">
              {profile.location}
            </span>
            <span className="rounded-full border border-amber-100 bg-white px-3 py-1 text-neutral-700 shadow-sm">
              {profile.availability}
            </span>
            <span className="rounded-full border border-sky-100 bg-white px-3 py-1 text-neutral-700 shadow-sm">
              Role: {profile.role}
            </span>
          </div>
        ) : (
          <div className="mt-5 flex gap-3">
            <Link href="/auth" className="cta-button">
              Get started
            </Link>
          </div>
        )}
      </section>

      {isAuthenticated && (
        <section className="flex flex-col gap-4">
          {isShopkeeper ? (
            <TalentDeck applicants={sampleApplicants} />
          ) : (
            <MatchDeck
              jobs={matchableJobs}
              profile={profile}
              onRevealContact={revealContact}
            />
          )}
        </section>
      )}
    </div>
  );
}
