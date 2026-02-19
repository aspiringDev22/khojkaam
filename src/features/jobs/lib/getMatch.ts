import type { Job, SeekerProfile } from "../model/types";

export type MatchBreakdown = {
  roleMatch: boolean;
  locationMatch: boolean;
  availabilityMatch: boolean;
  score: number;
  isMatch: boolean;
};

const normalize = (value: string) => value.trim().toLowerCase();

export function getMatch(job: Job, profile: SeekerProfile): MatchBreakdown {
  const roleMatch = normalize(job.category) === normalize(profile.role);
  const locationMatch = normalize(job.location) === normalize(profile.location);
  const availabilityMatch =
    job.availability === "Flexible" ||
    profile.availability === "Flexible" ||
    job.availability === profile.availability;

  const score = [roleMatch, locationMatch, availabilityMatch].filter(Boolean)
    .length;

  return {
    roleMatch,
    locationMatch,
    availabilityMatch,
    score,
    isMatch: roleMatch && locationMatch && availabilityMatch,
  };
}
