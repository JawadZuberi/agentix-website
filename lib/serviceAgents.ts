type Example = {
  label: string;
  input: string;
  finding: string;
  proposal: string;
  outcome: string;
};

export type ServiceAgent = {
  name: string;
  benefit: string;
  measure: string;
  owner: string;
  examples: [Example, Example];
  stages: [string, string, string, string];
};

export const serviceAgents: Record<string, ServiceAgent> = {
  "ai-automation": {
    name: "Lead routing agent",
    benefit: "The agent reads inbound requests, identifies the territory and prepares an assignment. Sales coordinators can focus on ambiguous leads while every enquiry has a visible owner.",
    measure: "Track time to first assignment and the share of leads reassigned by staff.",
    owner: "Sales coordinator",
    examples: [
      {label:"New enquiry", input:"A Bristol retailer wants a demo for 12 stores. The UK sales queue is open.", finding:"The territory and request type match the UK retail team.", proposal:"Assign the lead to UK retail and add a demo follow-up.", outcome:"UK retail owns the lead. A demo task is ready for the next available rep."},
      {label:"Existing account", input:"A London buyer requests pricing. The CRM lists an active account with the same email domain in Dublin.", finding:"The territory rule conflicts with an existing account relationship.", proposal:"Ask the current account owner to verify the buyer before creating another record.", outcome:"An ownership check is queued. The existing account stays intact."}
    ],
    stages:[
      "Trace one enquiry from form submission to first reply. Document territories, existing-account rules and escalation contacts with sales operations.",
      "Map form fields to the CRM and build a routing prototype. Use account IDs and email domains to identify potential duplicates.",
      "Replay anonymized leads with missing locations, overlapping territories and unavailable reps. Compare proposed owners with coordinator decisions.",
      "Pilot one queue in suggestion mode. Review misroutes, agree on which assignments may run automatically and hand over the routing rules and manual fallback."
    ]
  },
  "ai-agent-development": {
    name: "Sales quality agent",
    benefit: "The agent compares sales conversations with approved offers and quotes the lines that need attention. Managers can coach from evidence and correct promises before a customer relies on them.",
    measure: "Compare review time per call and the share of flags managers confirm.",
    owner: "Sales manager",
    examples:[
      {label:"Clear commitment",input:"Rep: “I’ll email the revised quote by Thursday at 3 pm.” The rep owns the account.",finding:"The rep named a deliverable, an owner and a deadline.",proposal:"Prepare a quote reminder for the account owner.",outcome:"The follow-up appears in the rep’s task list with the quoted commitment."},
      {label:"Unsupported promise",input:"Rep: “We guarantee a bestseller ranking.” The package includes a campaign and reporting.",finding:"The offer covers promotion. It contains no ranking guarantee.",proposal:"Flag the quote for coaching and draft a clarification for the manager.",outcome:"The manager receives the quote and policy comparison. The clarification stays unsent."}
    ],
    stages:[
      "Define the decisions the agent may suggest. Collect approved offers, escalation rules and permissioned examples of good and poor calls.",
      "Index the approved documents and build a review screen that links each flag to transcript evidence and a policy version.",
      "Have managers independently label a test set. Check missed commitments, false alarms and cases where the agent should request more information.",
      "Release to a small review team. Record overrides, retest on policy changes and give the team a versioned evaluation set and rollback procedure."
    ]
  },
  "website-development": {
    name: "Website enquiry agent",
    benefit: "The agent turns a free-text website enquiry into a structured project brief. Visitors can describe what they need in their own words, and sales gets a useful first question.",
    measure: "Compare time to first response and the percentage of briefs complete enough to quote.",
    owner: "Enquiry coordinator",
    examples:[
      {label:"Project brief",input:"We need a bilingual website for three clinics, with appointment requests and a September launch.",finding:"The scope includes two languages, three locations and an appointment form.",proposal:"Prepare a website lead and ask which scheduling system the clinics use.",outcome:"A website brief and a scheduling question are ready for sales review."},
      {label:"Support request",input:"Our existing site stopped receiving booking confirmations this morning.",finding:"This describes an incident on an existing website.",proposal:"Route to support and request the affected page URL. Exclude it from the sales queue.",outcome:"A support ticket is prepared with the reported start time."}
    ],
    stages:[
      "Map visitor goals, page hierarchy and conversion paths. Agree which questions the site should answer and which enquiries need staff.",
      "Prototype mobile pages and accessible forms. Connect the CMS and map visitor messages to CRM fields, with consent and a direct contact option.",
      "Test keyboard navigation, slow connections, search metadata and form delivery. Replay sales, support and ambiguous messages against the routing rules.",
      "Publish with redirects and analytics checks. Verify submissions in the destination inbox, review misclassified requests and train editors to update pages and answers."
    ]
  },
  "software-development": {
    name: "Expense review agent",
    benefit: "The agent extracts receipt details and checks them against spending rules before a reviewer opens the expense. Finance sees missing evidence and possible duplicates together.",
    measure: "Monitor review time, returned submissions and confirmed duplicate claims.",
    owner: "Finance reviewer",
    examples:[
      {label:"Complete receipt",input:"Travel receipt for $84. The claim matches the receipt and the team’s review threshold is $100.",finding:"The amount matches and falls below the escalation threshold.",proposal:"Prepare the standard manager review with the receipt attached.",outcome:"The manager sees a complete claim. Payment still requires authorization."},
      {label:"Possible duplicate",input:"A $235 hotel receipt has the same invoice number as a claim submitted yesterday.",finding:"The invoice matches an earlier claim and exceeds the team threshold.",proposal:"Send both claims to finance for comparison and pause reimbursement.",outcome:"Finance receives a linked exception. No payment is released."}
    ],
    stages:[
      "Walk through the current spreadsheet and approval chain with finance. Define roles, thresholds, audit requirements and who can release payment.",
      "Design the claim form, receipt storage and access controls. Use the agent for extraction and explicit software rules for limits and approvals.",
      "Test duplicate invoices, unreadable receipts and unauthorized access in staging. Reconcile sample totals with the finance team before acceptance.",
      "Migrate a pilot department, verify balances and retain the previous process for rollback. Deliver operating instructions, audit exports and support ownership."
    ]
  },
  "mobile-app-development": {
    name: "Field service agent",
    benefit: "The agent turns technician notes into a structured work report and checks for missing evidence. Dispatchers can resolve incomplete visits while the technician is still nearby.",
    measure: "Track time from visit to sign-off and jobs reopened for missing documentation.",
    owner: "Dispatcher",
    examples:[
      {label:"Completed visit",input:"Job 218. Replaced the filter and tested the unit. Two photos and a customer sign-off are attached.",finding:"The visit includes a repair note, test result, photos and sign-off.",proposal:"Prepare the completion report for dispatch review.",outcome:"Job 218 moves to the completion review queue with a summary and attachment links."},
      {label:"Offline upload",input:"Job 219. Repair complete. The device reports two photos waiting to sync.",finding:"The central job record is missing the required photos.",proposal:"Keep the visit open and request a sync retry when the device reconnects.",outcome:"The technician sees a pending upload task. The visit remains open."}
    ],
    stages:[
      "Observe a field visit and map the tasks technicians need offline. Define device support, permissions, required evidence and sign-off rules.",
      "Prototype the mobile checklist and camera flow. Build local drafts, reliable upload retries and a report generator linked to work orders.",
      "Test on representative devices with interrupted connections, denied permissions and repeated uploads. Ask dispatchers to verify generated reports.",
      "Roll out to a small field team, review sync failures and prepare store releases. Provide release notes, device support guidance and a manual completion path."
    ]
  },
  "saas-development": {
    name: "Onboarding agent",
    benefit: "The agent identifies where a trial customer stopped and suggests the next useful step. Customer success teams can distinguish setup questions from permission issues.",
    measure: "Compare time to first completed setup and the share of trials that reach the activation milestone.",
    owner: "Customer success lead",
    examples:[
      {label:"Stalled trial",input:"A trial owner created a workspace and invited two colleagues. No project has been created in four days.",finding:"The team has collaborators but has not reached its first project milestone.",proposal:"Draft a guided first-project checklist for the workspace owner.",outcome:"The success team receives a draft checklist with a link to a starter template."},
      {label:"Access request",input:"A viewer asks for billing access in a workspace owned by another user.",finding:"The viewer lacks permission to change billing settings.",proposal:"Send a permission request to the workspace administrator.",outcome:"A review request is prepared. The viewer’s permissions stay unchanged."}
    ],
    stages:[
      "Define the first useful customer outcome and map trial events, subscription tiers and workspace roles. Agree which events may trigger assistance.",
      "Build tenant-isolated records, invitations and billing events. Connect the agent to approved help content and the current workspace’s permitted activity.",
      "Test cross-workspace isolation, expired trials, billing retries and permission changes. Verify guidance for each role with customer success.",
      "Release to a trial cohort, compare activation paths and review support tickets. Hand over event definitions, onboarding copy and release controls."
    ]
  },
  "crm-dashboard-development": {
    name: "Pipeline follow-up agent",
    benefit: "The agent compares deal activity with the agreed follow-up schedule. Sales managers see which deals need attention and why, without reading every activity log.",
    measure: "Track overdue follow-ups, duplicate reminders and time spent preparing pipeline reviews.",
    owner: "Sales operations lead",
    examples:[
      {label:"Stalled proposal",input:"A proposal worth $8,400 was sent eight days ago. Follow-up is due after five days. No task is open.",finding:"The proposal is three days overdue and has no scheduled action.",proposal:"Create a draft follow-up for the deal owner and flag it on the weekly dashboard.",outcome:"One overdue item appears in the owner’s queue with the proposal date."},
      {label:"Scheduled meeting",input:"A proposal is eight days old. The buyer accepted a review meeting for tomorrow.",finding:"A confirmed next step already exists in the calendar.",proposal:"Suppress the duplicate reminder and show tomorrow’s meeting instead.",outcome:"The meeting appears as the next action. No extra reminder is created."}
    ],
    stages:[
      "Agree on deal stages, ownership rules and the meaning of overdue with sales managers. Audit duplicate contacts and missing activity dates.",
      "Map CRM and calendar events to a shared deal record. Build role-specific views and link each suggested action to its source activity.",
      "Reconcile dashboard totals against a sample export. Test reassigned deals, time zones, existing tasks and closed opportunities with sales reps.",
      "Start with one pipeline, review false reminders weekly and document the metric definitions, refresh schedule and rules for adjusting thresholds."
    ]
  },
  "api-integration": {
    name: "Order reconciliation agent",
    benefit: "The agent compares order events with inventory records and explains mismatches. Operations can investigate the specific item that failed while valid orders continue through the integration.",
    measure: "Track unmatched events, duplicate updates and time to resolve sync failures.",
    owner: "Integration operator",
    examples:[
      {label:"Matched order",input:"Order 714 requests two units of SKU B12. Inventory shows 18 units and no prior event for this order.",finding:"The code matches one item. Reserving two units would leave 16 available.",proposal:"Prepare a two-unit reservation using the order ID as the duplicate check.",outcome:"The simulated ledger shows 16 units available and one reservation for order 714."},
      {label:"Unknown item",input:"Order 715 contains SKU B12-X. The inventory catalog contains only B12.",finding:"No exact match exists. A similar code may represent a different product.",proposal:"Hold the item for catalog mapping and preserve the original event for replay.",outcome:"The mapping queue receives order 715. Inventory quantities do not change."}
    ],
    stages:[
      "Document source and destination systems, ownership of each field, API limits and failure handling. Agree which system is authoritative for stock.",
      "Build authenticated connectors, schema checks and duplicate protection. Give the agent a limited view of failed events to draft explanations.",
      "Replay repeated, delayed and malformed events in a sandbox. Verify that retries preserve quantities and unmatched codes enter a review queue.",
      "Run a small batch alongside the existing sync and reconcile totals. Deliver monitoring, alert ownership, replay instructions and a rollback plan."
    ]
  },
  "digital-marketing": {
    name: "Campaign attribution agent",
    benefit: "The agent links enquiries to available campaign evidence and separates unknown sources. Marketing teams can review lead quality without giving an ad credit for an unverified conversion.",
    measure: "Monitor the proportion of attributable qualified leads and cost per qualified enquiry by campaign.",
    owner: "Marketing analyst",
    examples:[
      {label:"Tracked enquiry",input:"A quote request came from the spring search campaign. The landing page and CRM contain the same campaign ID.",finding:"The campaign identifiers agree and the visitor submitted a quote request.",proposal:"Attribute the enquiry to spring search and send it to sales for qualification.",outcome:"One enquiry appears under spring search. Revenue remains unconfirmed."},
      {label:"Missing source",input:"A visitor requested a demo. The form has no campaign identifier and the CRM lists two earlier sources.",finding:"The available evidence does not establish which campaign generated this request.",proposal:"Mark attribution as unknown and queue the tracking gap for review.",outcome:"The enquiry remains visible without assigning paid campaign credit."}
    ],
    stages:[
      "Define qualified enquiries with sales. Map ad channels, landing pages, consent choices and the CRM events that indicate genuine opportunities.",
      "Set campaign naming rules and instrument approved conversion events. Configure the agent to summarize source evidence and flag missing identifiers.",
      "Submit test leads across channels and compare analytics with CRM records. Verify duplicate prevention, consent handling and unattributed visits.",
      "Launch a limited campaign, review lead quality with sales and document reporting assumptions. Keep spend changes subject to marketer approval."
    ]
  },
  "ecommerce-development": {
    name: "Returns assistant",
    benefit: "The agent checks requests against order details and store policy, then prepares a response. Support staff can handle standard returns consistently and send unusual cases to a specialist.",
    measure: "Track time to first reply, reopened returns and exceptions corrected by reviewers.",
    owner: "Returns specialist",
    examples:[
      {label:"Within policy",input:"An unopened item arrived nine days ago. The sample store accepts unopened returns within 30 days.",finding:"The reported condition and delivery date meet the standard review criteria.",proposal:"Prepare a return label request and draft packing instructions.",outcome:"The specialist sees a label request and reply draft. No refund has been issued."},
      {label:"Damaged item",input:"A buyer reports a damaged delivery after 35 days and includes a photo.",finding:"The standard return window has passed. A damage claim needs separate review.",proposal:"Send the photo and order history to a specialist without automatically rejecting the claim.",outcome:"A damage review is queued. The customer’s refund decision remains open."}
    ],
    stages:[
      "Map checkout, fulfillment and returns with store staff. Document policy variations by product, delivery date, condition and payment method.",
      "Connect the storefront to order history, inventory and shipping tools. Prepare policy-based reply drafts and restrict refunds to authorized staff.",
      "Test partial orders, expired windows, damaged goods and duplicate requests using sandbox payments. Check each suggested response with support.",
      "Pilot one product category and review exceptions before expanding. Deliver policy update instructions, return reconciliation checks and support training."
    ]
  }
};
