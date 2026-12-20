export type Playbook = {
  problem: string;
  before: string;
  after: string;
  tools: string[];
  deliverables: string[];
  faq: [string, string][];
  unit: string;
  volume: number;
  minutes: number;
};

// Calculator starting values are editable examples, not client benchmarks.
export const playbooks: Record<string, Playbook> = {
  "ai-automation": {
    problem: "Two sales teams can contact the same buyer when a web enquiry lands in a shared inbox.",
    before: "A coordinator searches the CRM, checks territory rules and forwards each enquiry by email.",
    after: "The agent proposes one owner, explains the match and sends conflicting records to a coordinator.",
    tools: ["HubSpot", "n8n", "PostgreSQL", "Slack"],
    deliverables: ["Lead routing rules and field map", "Configured assignment and exception queues", "Manual routing and recovery guide"],
    faq: [
      ["Can we keep our existing CRM?", "We check its API, permissions and available fields first. If direct updates are restricted, the agent can prepare a review queue for your team."],
      ["What if a rep is unavailable?", "You can nominate a backup by territory or route the lead to a shared queue. We test both absence and reassignment rules before launch."],
    ],
    unit: "Leads", volume: 500, minutes: 3,
  },
  "ai-agent-development": {
    problem: "A manager reviewing a handful of calls can miss a promise that goes beyond the signed package.",
    before: "Reviewers replay recordings, search policy documents and type coaching notes from scratch.",
    after: "The agent highlights the exact words, links the relevant policy and prepares a correction for manager review.",
    tools: ["Python", "FastAPI", "PostgreSQL", "pgvector"],
    deliverables: ["Versioned policy library and scoring rubric", "Transcript review interface with evidence links", "Evaluation cases and release checklist"],
    faq: [
      ["Do we need to share call recordings?", "A pilot can start with approved, redacted transcripts. Audio is only needed if transcription is part of the agreed scope."],
      ["How do we challenge an incorrect flag?", "A reviewer can dismiss the flag and record a reason. We use reviewed examples to test future changes against the same scoring rubric."],
    ],
    unit: "Calls reviewed", volume: 300, minutes: 8,
  },
  "website-development": {
    problem: "A single contact form mixes new opportunities with urgent support requests and leaves staff guessing what visitors need.",
    before: "Someone reads each submission, chooses a department and emails the visitor for missing details.",
    after: "The agent separates sales from support, prepares a structured brief and suggests one useful follow-up question.",
    tools: ["Next.js", "TypeScript", "Sanity", "HubSpot"],
    deliverables: ["Responsive page templates and CMS access", "Enquiry forms with tested routing rules", "Editor handbook and conversion tracking plan"],
    faq: [
      ["Can visitors submit a form without using chat?", "Yes. A standard contact form can remain the primary route, with the agent helping staff after submission."],
      ["How do we protect existing search traffic during a rebuild?", "We inventory current URLs, map redirects and check titles, canonical links and the sitemap. After launch we monitor missing pages and indexing changes."],
    ],
    unit: "Enquiries", volume: 180, minutes: 4,
  },
  "software-development": {
    problem: "A duplicate receipt can reach approval when expense records live in separate spreadsheets.",
    before: "Finance retypes receipt totals, checks past claims and emails managers for approval.",
    after: "The agent extracts receipt details and flags possible matches. Your approval rules determine who reviews each claim.",
    tools: [".NET", "React", "PostgreSQL", "Azure Blob Storage"],
    deliverables: ["Application source code and database migrations", "Role and approval matrix", "Reconciliation report and administrator guide"],
    faq: [
      ["Can we migrate historical spreadsheets?", "We map columns, isolate inconsistent rows and reconcile a trial import against your totals before moving the remaining records."],
      ["Can the agent authorize a payment?", "In this design, only designated approvers can authorize payment. The agent prepares evidence and flags exceptions for review."],
    ],
    unit: "Expense claims", volume: 240, minutes: 5,
  },
  "mobile-app-development": {
    problem: "A technician can leave a job site before the office notices a missing photo or customer signature.",
    before: "Dispatchers piece together messages, photos and notes, then call the technician to fill gaps.",
    after: "The app checks evidence at the visit and the agent drafts a report. Dispatch sees which attachments still need to sync.",
    tools: ["React Native", "TypeScript", "SQLite", "Firebase Cloud Messaging"],
    deliverables: ["Mobile app source and build instructions", "Offline checklist and sync controls", "Device test report and release guide"],
    faq: [
      ["What works without a signal?", "Technicians can save notes and pending uploads locally. Features that need a server, including remote report generation, resume after reconnection."],
      ["Can we pilot with one field team?", "Yes. We can distribute a test build to selected devices, collect feedback from dispatch and verify real job records before wider release."],
    ],
    unit: "Field visits", volume: 320, minutes: 6,
  },
  "saas-development": {
    problem: "Trial users can invite a team and still leave before creating their first project.",
    before: "Customer success manually checks activity logs and sends the same onboarding email to every trial.",
    after: "The agent identifies the missing milestone and drafts guidance that matches the user’s role and workspace activity.",
    tools: ["Next.js", "PostgreSQL", "Stripe Billing", "PostHog"],
    deliverables: ["Workspace and permissions model", "Subscription and onboarding flows", "Activation dashboard and event dictionary"],
    faq: [
      ["Can each subscription plan have different guidance?", "Yes. We map features to plan entitlements so the agent can suggest steps available to that customer."],
      ["How do you prevent one workspace from seeing another’s activity?", "The application checks membership and workspace permissions before retrieving data. We test cross-workspace access attempts before releasing the pilot."],
    ],
    unit: "Trial accounts", volume: 150, minutes: 7,
  },
  "crm-dashboard-development": {
    problem: "A stale proposal and a deal with a meeting booked tomorrow can look equally overdue in a sales report.",
    before: "Reps compare calendar entries with deal records and build a follow-up list before each pipeline meeting.",
    after: "The agent checks upcoming meetings and open tasks, then highlights deals that still need a clear next action.",
    tools: ["Salesforce", "Microsoft Graph", "PostgreSQL", "Power BI"],
    deliverables: ["Pipeline stage and ownership definitions", "Role-based dashboards and reminder rules", "Metric dictionary and data refresh guide"],
    faq: [
      ["What counts as an overdue opportunity?", "Your sales lead sets the threshold for each stage. A confirmed meeting or open follow-up can suppress a duplicate reminder."],
      ["Can managers trace a number back to a deal?", "We can link each dashboard total to the underlying records, subject to the viewer’s CRM permissions."],
    ],
    unit: "Deals checked", volume: 400, minutes: 3,
  },
  "api-integration": {
    problem: "A mismatched product code can stall fulfillment, while replaying an order can reserve stock twice.",
    before: "An operator compares order and inventory exports, searches logs and manually resubmits failed updates.",
    after: "The integration checks event IDs and exact item matches. The agent explains failures and prepares exceptions for safe review.",
    tools: ["Node.js", "OpenAPI", "Amazon SQS", "PostgreSQL"],
    deliverables: ["API contract and field mappings", "Connectors with retry and duplicate controls", "Monitoring dashboard and event replay guide"],
    faq: [
      ["What happens if the inventory system goes offline?", "A queue retains pending updates for controlled retries. Persistent failures go to an operator with the original event reference."],
      ["Can an agent substitute a similar product code?", "This workflow requires an exact mapping. An operator must confirm a new mapping before the event can be replayed."],
    ],
    unit: "Sync exceptions", volume: 90, minutes: 9,
  },
  "digital-marketing": {
    problem: "Campaign reports can overstate lead quality when duplicate forms or missing tracking codes receive conversion credit.",
    before: "An analyst combines ad exports and CRM records by hand, then investigates conflicting sources.",
    after: "The agent compares campaign identifiers and qualification status, separating verified matches from enquiries that need investigation.",
    tools: ["Google Ads", "Google Analytics 4", "Google Tag Manager", "Looker Studio"],
    deliverables: ["Campaign naming and conversion event plan", "Tracking checks and attribution rules", "Qualified lead dashboard and reporting guide"],
    faq: [
      ["Will the agent change our ad budgets?", "This workflow prepares recommendations only. A designated marketer reviews the evidence and authorizes any spending changes."],
      ["How are leads handled when tracking is unavailable?", "The enquiry remains visible as unattributed. We respect consent settings and avoid assigning campaign credit without supporting evidence."],
    ],
    unit: "Leads reconciled", volume: 350, minutes: 2,
  },
  "ecommerce-development": {
    problem: "Support teams need order dates, product conditions and policy details before they can give a consistent answer about a return.",
    before: "Staff open several systems, find the relevant policy and write each reply manually.",
    after: "The agent compares order details with the applicable policy, drafts instructions and routes damaged or unusual items to a specialist.",
    tools: ["Shopify", "GraphQL", "Stripe", "Zendesk"],
    deliverables: ["Storefront and order integration code", "Returns policy rules and reply templates", "Refund review checklist and staff training guide"],
    faq: [
      ["Can return rules vary by product?", "Yes. We map eligible items, condition requirements and return windows by category, then test mixed orders and partial returns."],
      ["Does an approved request trigger a refund?", "In this example, approval prepares the return instructions. An authorized staff member reviews the returned item before releasing funds."],
    ],
    unit: "Return requests", volume: 200, minutes: 5,
  },
};
