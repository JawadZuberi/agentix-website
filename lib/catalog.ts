export const products = [
  {
    slug: "sales-qa", title: "Sales QA", service: "ai-agent-development",
    summary: "Catch unsupported promises and vague follow-ups before they turn into customer complaints.",
    task: "Choose a call, run the analysis and inspect a deduction. Compare the original wording with the suggested correction.",
    input: "Call transcript and approved offer", output: "Evidence and coaching notes",
    boundary: "A manager checks each flagged statement against the offer in force on the call date. A score alone should never decide a performance review."
  },
  {
    slug: "customer-support", title: "Customer support", service: "ecommerce-development",
    summary: "Give support teams the order details, conversation history and next action in one place.",
    task: "Ask about a damaged proof, then request a specialist. Watch the case status and suggested action change.",
    input: "Customer message and order record", output: "Case summary and escalation route",
    boundary: "A specialist decides whether a replacement or refund is appropriate. In a live deployment we would agree on the identity checks required before showing order details."
  },
  {
    slug: "voice-agent", title: "Voice agent", service: "crm-dashboard-development",
    summary: "Turn a spoken request into a draft CRM task with a deadline, an owner and the original context.",
    task: "Play the sample call or choose text only. Follow how the requested quantity, deadline and account owner become a task.",
    input: "A recorded conversation or transcript", output: "A draft task for the account owner",
    boundary: "The rep verifies names, quantities and dates before sending a quote. Playback uses the browser’s voice when supported. No microphone access is required."
  },
  {
    slug: "lead-automation", title: "Lead automation", service: "ai-automation",
    summary: "Route a new enquiry through qualification, CRM entry and follow-up without losing the account owner.",
    task: "Run a demo request, then try a research enquiry. Inspect each stage to see why the two leads take different paths.",
    input: "Enquiry details and routing rules", output: "Proposed assignment and follow-up",
    boundary: "A coordinator resolves uncertain matches and ownership conflicts. A pilot should check existing contacts before creating new records."
  },
  {
    slug: "operations-dashboard", title: "Operations dashboard", service: "crm-dashboard-development",
    summary: "Review revenue, win rate, team output, customer feedback, dispute risk and time saved together.",
    task: "Select a metric and a month to compare changes. Look at sales performance alongside dispute flags.",
    input: "CRM, support and activity records", output: "Monthly comparisons and exceptions",
    boundary: "An analyst validates each metric against the source system. A flagged account needs review before anyone contacts a customer."
  }
];

export const industries = [
  {
    slug:"publishing",title:"Publishing",product:"sales-qa",service:"ai-agent-development",
    summary:"Check sales promises against publishing packages and keep production changes tied to author approvals.",
    example:"An author was promised a bestseller ranking. The package covers a launch campaign and a sales report.",
    steps:["Match the transcript to the signed package and retain the exact quote.","Show the manager which deliverables are documented and where the promise goes beyond them.","Draft a clarification for the rep and track the author’s response before closing the issue."],
    metric:"Time to clarify a disputed promise and the share of flags managers confirm."
  },
  {
    slug:"real-estate",title:"Real estate",product:"voice-agent",service:"crm-dashboard-development",
    summary:"Give leasing teams a clear handoff when buyers ask about multiple properties.",
    example:"A buyer asks to view two listings after 3 pm London time, but the listings belong to different agents.",
    steps:["Extract both listing references and preserve the requested time zone.","Check ownership and availability in the CRM, then flag conflicting calendars.","Give the coordinator a draft itinerary to verify before confirming either visit."],
    metric:"Time to confirmed viewing and the number of duplicate callbacks."
  },
  {
    slug:"healthcare",title:"Healthcare",product:"customer-support",service:"ai-automation",
    summary:"Organize administrative scheduling requests while keeping patient-facing decisions with staff.",
    example:"A patient asks to move an appointment but gives no date or clinic.",
    steps:["Classify the request as scheduling and collect only the details needed for routing.","Send it to authorized staff for identity and appointment checks. Route any clinical questions to the appropriate team.","Present available times to the scheduler. Staff confirm the change through the clinic’s approved channel."],
    metric:"Scheduling turnaround and the share of requests returned for missing details."
  },
  {
    slug:"ecommerce",title:"Ecommerce",product:"customer-support",service:"ecommerce-development",
    summary:"Connect return requests to delivery records, inventory and store policy.",
    example:"A customer reports a damaged delivery after the standard return window.",
    steps:["Retrieve the order and attach the customer’s evidence to one case.","Separate the damage claim from ordinary returns and check replacement availability.","Prepare a response for the returns specialist. The specialist authorizes any refund or replacement."],
    metric:"First response time, repeat contacts and cases reopened after resolution."
  },
  {
    slug:"finance",title:"Finance",product:"operations-dashboard",service:"api-integration",
    summary:"Give finance teams a traceable queue for unmatched payments and reconciliation exceptions.",
    example:"Two invoices have the same balance and an incoming payment has no invoice number.",
    steps:["Compare amount, payer reference and transaction date with open invoices.","Show both candidates and explain why the match is ambiguous.","Keep the payment unallocated until a reviewer confirms the invoice and records the reason."],
    metric:"Age of unmatched entries and the number of corrections after posting."
  },
  {
    slug:"education",title:"Education",product:"lead-automation",service:"ai-agent-development",
    summary:"Route course enquiries to admissions with the correct intake and supporting information.",
    example:"An applicant asks about a deadline without mentioning the campus or start date.",
    steps:["Identify the course and list missing details before quoting a date.","Compare the selected intake with the published admissions calendar and flag outdated pages.","Prepare a sourced answer for admissions staff to confirm before replying."],
    metric:"Time to a complete answer and deadline corrections after the first response."
  },
  {
    slug:"legal",title:"Legal services",product:"lead-automation",service:"software-development",
    summary:"Organize initial enquiries for staff review before opening a matter.",
    example:"A prospective client mentions a company already listed in the firm’s records.",
    steps:["Capture the parties and request type in the restricted intake queue.","Highlight possible name matches without exposing existing matter details to the requester.","Leave conflict clearance and acceptance with authorized staff. Record the reviewer’s decision."],
    metric:"Time to staff review and the number of incomplete intake records."
  },
  {
    slug:"startups",title:"Startups",product:"operations-dashboard",service:"saas-development",
    summary:"See where new customers stop during onboarding and decide who needs help.",
    example:"A trial team invites colleagues but never creates its first project.",
    steps:["Compare permitted workspace events with the activation checklist.","Distinguish a missing permission from a skipped setup step.","Route a suggested checklist to customer success and check whether the team activates."],
    metric:"Time to first project and activation rate by trial cohort."
  },
  {
    slug:"local-businesses",title:"Local businesses",product:"voice-agent",service:"mobile-app-development",
    summary:"Turn service calls into dispatch tasks that technicians can act on.",
    example:"A customer asks to move tomorrow’s visit to a different address.",
    steps:["Match the caller’s request to the work order and capture the proposed address.","Check the service area and technician schedule before offering a new slot.","Ask dispatch to approve the route change and confirm the revised appointment."],
    metric:"Rescheduling time and visits missed because of incomplete information."
  },
  {
    slug:"enterprise",title:"Enterprise teams",product:"operations-dashboard",service:"api-integration",
    summary:"Keep approvals consistent as purchase requests move between internal systems.",
    example:"An approved purchase request reaches procurement twice after a connection timeout.",
    steps:["Match the approval reference to the original purchase request.","Check the destination for a completed entry before retrying the transfer.","Show the operator the existing record or queue an exception with a controlled replay option."],
    metric:"Duplicate records, failed transfers and time to reconcile exceptions."
  }
];
