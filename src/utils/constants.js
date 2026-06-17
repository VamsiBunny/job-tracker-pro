export const APPLICATION_STATUSES = [
  "Applied",
  "Interview Scheduled",
  "Technical Round",
  "HR Round",
  "Rejected",
  "Offer Received"
];

export const STATUS_META = {
  Applied: {
    className: "status-applied",
    tone: "primary"
  },
  "Interview Scheduled": {
    className: "status-interview",
    tone: "info"
  },
  "Technical Round": {
    className: "status-technical",
    tone: "warning"
  },
  "HR Round": {
    className: "status-hr",
    tone: "secondary"
  },
  Rejected: {
    className: "status-rejected",
    tone: "danger"
  },
  "Offer Received": {
    className: "status-offer",
    tone: "success"
  }
};

export const INITIAL_APPLICATIONS = [
  {
    id: "sample-1",
    company: "Northstar Cloud",
    role: "Frontend Engineer",
    location: "Remote",
    status: "Interview Scheduled",
    appliedDate: "2026-06-03",
    salary: "120000",
    contactName: "Maya Chen",
    contactEmail: "maya.chen@northstar.example",
    jobUrl: "https://example.com/jobs/frontend-engineer",
    notes: "Recruiter screen went well. Prepare React performance examples and dashboard case studies.",
    createdAt: "2026-06-03T09:30:00.000Z",
    updatedAt: "2026-06-12T14:10:00.000Z"
  },
  {
    id: "sample-2",
    company: "BrightLayer Labs",
    role: "Product Designer",
    location: "Austin, TX",
    status: "Technical Round",
    appliedDate: "2026-05-28",
    salary: "110000",
    contactName: "Jordan Patel",
    contactEmail: "jordan.patel@brightlayer.example",
    jobUrl: "https://example.com/jobs/product-designer",
    notes: "Portfolio review scheduled. Highlight onboarding redesign and conversion metrics.",
    createdAt: "2026-05-28T12:00:00.000Z",
    updatedAt: "2026-06-14T17:25:00.000Z"
  },
  {
    id: "sample-3",
    company: "LedgerWorks",
    role: "Full Stack Developer",
    location: "New York, NY",
    status: "Offer Received",
    appliedDate: "2026-05-20",
    salary: "135000",
    contactName: "Sophia Martin",
    contactEmail: "sophia.martin@ledgerworks.example",
    jobUrl: "https://example.com/jobs/full-stack-developer",
    notes: "Offer received. Compare equity details and remote policy before responding.",
    createdAt: "2026-05-20T10:45:00.000Z",
    updatedAt: "2026-06-15T09:00:00.000Z"
  },
  {
    id: "sample-4",
    company: "Vertex Health",
    role: "UX Researcher",
    location: "Chicago, IL",
    status: "Rejected",
    appliedDate: "2026-05-18",
    salary: "98000",
    contactName: "Elena Brooks",
    contactEmail: "elena.brooks@vertex.example",
    jobUrl: "https://example.com/jobs/ux-researcher",
    notes: "Strong feedback on research plan, but team selected a candidate with healthcare domain depth.",
    createdAt: "2026-05-18T08:15:00.000Z",
    updatedAt: "2026-06-06T11:40:00.000Z"
  }
];
