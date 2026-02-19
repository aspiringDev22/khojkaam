export type Availability = "Full-time" | "Part-time" | "Night" | "Flexible";

export type Job = {
  id: string;
  title: string;
  category: string;
  location: string;
  shopType: string;
  requirements: string;
  availability: Availability;
  contactName: string;
  contactPhone: string;
  createdAt: string;
  revealContact?: boolean;
};

export type SeekerProfile = {
  name: string;
  role: string;
  location: string;
  availability: Availability;
};

export type JobDraft = Omit<Job, "id" | "createdAt" | "revealContact">;
