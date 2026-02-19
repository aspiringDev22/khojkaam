import type { Availability, Job } from "./types";

export const availabilityOptions: Availability[] = [
  "Full-time",
  "Part-time",
  "Night",
  "Flexible",
];

export const categories = [
  "Cashier",
  "Helper",
  "Cook",
  "Delivery",
  "Sales",
  "Cleaning",
];

export const locations = [
  "Andheri East",
  "Andheri West",
  "Bandra",
  "Borivali West",
  "Dadar",
  "Ghatkopar",
  "Kurla",
  "Malad",
];

export const initialJobs: Job[] = [
  {
    id: "job-1",
    title: "Counter Helper",
    category: "Cashier",
    location: "Andheri East",
    shopType: "Dairy & Grocery",
    requirements: "Basic billing, polite communication, 1+ year experience.",
    availability: "Full-time",
    contactName: "Rakesh Gupta",
    contactPhone: "+91 99876 11223",
    createdAt: "2026-02-06",
  },
  {
    id: "job-2",
    title: "Evening Cook",
    category: "Cook",
    location: "Borivali West",
    shopType: "Small Restaurant",
    requirements: "North Indian dishes, 5-10 pm shift.",
    availability: "Night",
    contactName: "Shalini Desai",
    contactPhone: "+91 98331 33445",
    createdAt: "2026-02-05",
  },
  {
    id: "job-3",
    title: "Delivery Runner",
    category: "Delivery",
    location: "Dadar",
    shopType: "Pharmacy",
    requirements: "Two-wheeler + license, local area knowledge.",
    availability: "Part-time",
    contactName: "Iqbal Khan",
    contactPhone: "+91 98920 77889",
    createdAt: "2026-02-04",
  },
];
