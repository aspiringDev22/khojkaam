import { create } from "zustand";

import { categories, initialJobs, locations } from "../model/constants";
import type { Job, JobDraft, SeekerProfile } from "../model/types";

type JobStore = {
  categories: string[];
  locations: string[];
  jobs: Job[];
  profile: SeekerProfile;
  isAuthenticated: boolean;
  addJob: (job: JobDraft) => void;
  updateProfile: (patch: Partial<SeekerProfile>) => void;
  revealContact: (jobId: string) => void;
  setAuthenticated: (value: boolean) => void;
  setRole: (role: "Helper" | "Shopkeeper") => void;
};

export const useJobStore = create<JobStore>((set) => ({
  categories,
  locations,
  jobs: initialJobs,
  profile: {
    name: "Aman Verma",
    role: "",
    location: "Dadar",
    availability: "Full-time",
  },
  isAuthenticated: false,
  addJob: (job) =>
    set((state) => ({
      jobs: [
        {
          ...job,
          id: `job-${state.jobs.length + 1}`,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...state.jobs,
      ],
    })),
  updateProfile: (patch) =>
    set((state) => ({ profile: { ...state.profile, ...patch } })),
  revealContact: (jobId) =>
    set((state) => ({
      jobs: state.jobs.map((job) =>
        job.id === jobId ? { ...job, revealContact: true } : job
      ),
    })),
  setAuthenticated: (value) => set(() => ({ isAuthenticated: value })),
  setRole: (role) =>
    set((state) => ({
      profile: { ...state.profile, role },
    })),
}));
