export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  status: ApplicationStatus;
  dateApplied: string;
  url?: string;
  notes?: string;
}

export interface Interview {
  id: string;
  company: string;
  role: string;
  date: string;
  type: "Online" | "Onsite";
  notes?: string;
}

export const mockApplications: JobApplication[] = [
  { id: "1", company: "Stripe", role: "Senior Frontend Engineer", location: "San Francisco, CA", status: "Interview", dateApplied: "2026-02-15", url: "https://stripe.com/careers", notes: "Referral from John" },
  { id: "2", company: "Vercel", role: "Full Stack Developer", location: "Remote", status: "Applied", dateApplied: "2026-02-20" },
  { id: "3", company: "Linear", role: "Product Engineer", location: "Remote", status: "Offer", dateApplied: "2026-01-10", notes: "TC: $185k" },
  { id: "4", company: "Figma", role: "Design Engineer", location: "New York, NY", status: "Rejected", dateApplied: "2026-01-25" },
  { id: "5", company: "Notion", role: "Software Engineer", location: "San Francisco, CA", status: "Applied", dateApplied: "2026-03-01" },
  { id: "6", company: "Supabase", role: "Backend Engineer", location: "Remote", status: "Interview", dateApplied: "2026-02-28", notes: "Technical round scheduled" },
  { id: "7", company: "Railway", role: "Platform Engineer", location: "Remote", status: "Applied", dateApplied: "2026-03-05" },
  { id: "8", company: "Planetscale", role: "Database Engineer", location: "Remote", status: "Rejected", dateApplied: "2026-01-15" },
];

export const mockInterviews: Interview[] = [
  { id: "1", company: "Stripe", role: "Senior Frontend Engineer", date: "2026-03-12T10:00:00", type: "Online", notes: "System design round" },
  { id: "2", company: "Supabase", role: "Backend Engineer", date: "2026-03-15T14:00:00", type: "Online", notes: "Technical coding round" },
  { id: "3", company: "Linear", role: "Product Engineer", date: "2026-03-10T09:00:00", type: "Onsite", notes: "Final round with founders" },
];

export const monthlyData = [
  { month: "Oct", applications: 5, interviews: 1, offers: 0 },
  { month: "Nov", applications: 8, interviews: 3, offers: 1 },
  { month: "Dec", applications: 3, interviews: 1, offers: 0 },
  { month: "Jan", applications: 12, interviews: 4, offers: 1 },
  { month: "Feb", applications: 10, interviews: 3, offers: 0 },
  { month: "Mar", applications: 6, interviews: 2, offers: 1 },
];
