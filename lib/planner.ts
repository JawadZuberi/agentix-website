export const plans = [
  {
    id: "routing", title: "Lead routing", service: "ai-automation", hours: 44,
    scope: "Match prospects to existing accounts, suggest an owner and flag duplicate submissions.",
    test: "Replay a duplicate enquiry and check that only one follow-up is proposed.",
    measure: "Median time from enquiry to assignment"
  },
  {
    id: "quality", title: "Sales call review", service: "ai-agent-development", hours: 64,
    scope: "Compare sales transcripts with approved offers and collect flagged quotes for a manager.",
    test: "Compare flagged promises with a supervisor’s independent review.",
    measure: "Share of flags confirmed by a supervisor"
  },
  {
    id: "support", title: "Customer support", service: "ai-agent-development", hours: 56,
    scope: "Group incoming tickets, draft answers from approved material and route exceptions to staff.",
    test: "Submit an out-of-policy request and verify that the draft waits for review.",
    measure: "Time to a staff-approved first response"
  },
  {
    id: "reporting", title: "Operations reporting", service: "crm-dashboard-development", hours: 60,
    scope: "Combine source records into a weekly dashboard and surface discrepancies for review.",
    test: "Reconcile a week of dashboard totals against the original records.",
    measure: "Hours spent reconciling each weekly report"
  },
  {
    id: "sync", title: "System integration", service: "api-integration", hours: 48,
    scope: "Map one record type between systems, log each transfer and isolate failed updates.",
    test: "Replay an interrupted transfer and confirm that it creates no duplicate record.",
    measure: "Number of duplicate records per batch"
  }
];

export const criteria = [
  ["A named person owns this workflow.", "Assign an owner who can approve the pilot."],
  ["The steps and exceptions are documented.", "Map the normal path and two common exceptions."],
  ["We can access approved sample records.", "Prepare anonymized examples and confirm usage permissions."],
  ["A reviewer can stop or correct an action.", "Agree on a human review and rollback process."],
  ["We have a baseline for success.", "Measure the current process before testing changes."]
];

export function readiness(checks: string) {
  const gaps = criteria.filter((_, i) => checks[i] !== "1");
  const points = 100 - gaps.length * 20;
  const stage = points === 100 ? "Plan a supervised pilot" : points >= 60 ? "Close the remaining gaps" : "Start with discovery";
  const next = gaps[0]?.[1] ?? "Run a limited test with sample records and review the results together.";
  return { gaps, points, stage, next };
}

export function plannerBrief(params: Record<string, string | string[] | undefined>, service?: string) {
  const { plan, checks, connections } = params;
  const item = plans.find(p => p.id === plan && p.service === service);
  if (!item || typeof checks !== "string" || !/^[01]{5}$/.test(checks) ||
    typeof connections !== "string" || !/^[0-5]$/.test(connections)) return "";
  const { points, next } = readiness(checks);
  return [
    `I’d like to discuss a pilot for ${item.title.toLowerCase()}. ${item.scope}`,
    connections === "0" ? "Start with sample files." : `Systems to connect · ${connections}`,
    `Self-assessed readiness · ${points}/100`,
    `Suggested next step · ${next}`,
    `Success measure · ${item.measure}`
  ].join("\n");
}
