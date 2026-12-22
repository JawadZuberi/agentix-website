export const guides = [
  {
    slug:"payment-reconciliation-exceptions", title:"When should a payment stay unmatched?", topic:"Finance operations",
    product:"operations-dashboard", industry:"finance",
    summary:"Test a reconciliation queue with two identical balances, a missing reference and a duplicate payment notification.",
    sections:[
      ["Build a deliberately difficult sample","Create two open invoices for $720 from the same customer. Give them different invoice references. Import a $720 payment with the payer name and no reference. A system that always picks the oldest invoice will look fast, even when the customer meant to pay the newer one."],
      ["Show the reason for each match","Display both invoices with the fields that agree. Mark the missing reference explicitly. Ask the reviewer to attach the remittance advice and record why they selected an invoice. Keep the original payment visible after the decision."],
      ["Replay the notification","Send the same sample event through the test queue twice. The second copy should point back to the original decision. A separate payment of the same amount with a new transaction ID needs its own review."],
      ["Measure corrections as well as speed","Count how many suggested matches reviewers overturn. Track how long ambiguous cases wait and inspect the oldest five each week. A short queue can hide mistakes if staff routinely correct entries after posting."]
    ],
    exercise:"Remove the reference from one test payment, restore it, then replay the same event. Check whether your team can explain all three outcomes from the activity history."
  },
  {
    slug:"appointment-rescheduling-workflow", title:"How to pilot an appointment scheduling assistant", topic:"Healthcare operations",
    product:"customer-support", industry:"healthcare",
    summary:"Design a scheduling handoff that keeps incomplete requests, unavailable slots and reminder updates visible to staff.",
    sections:[
      ["Start with one type of request","Use fictional bookings for a single clinic. Limit the first exercise to moving an existing visit. Give staff a separate route for anything outside scheduling. Agree on who can view the booking and who can confirm a change."],
      ["Test missing information","Try the message ‘Can I come on Friday instead?’ without a clinic name. A useful draft asks which clinic to use through the approved channel. Staff should be able to see that no appointment changed."],
      ["Make two requests compete","Have two schedulers select the same sample slot. Recheck availability at confirmation. If the slot is taken, offer alternatives and preserve the original booking until staff confirm another time."],
      ["Inspect the reminder queue","After a confirmed move, check that the previous reminder is cancelled and only one replacement remains. Review incomplete requests, duplicate reminders and staff corrections alongside response times."]
    ],
    exercise:"Run a missing-clinic request and a verified booking through the demo. Write down the point at which your scheduler needs to take control."
  },
  {
    slug:"voice-agent-pilot-costs", title:"What goes into the cost of a voice agent?", topic:"Implementation costs",
    product:"voice-agent", industry:"local-businesses",
    summary:"Separate setup, call usage and review time before comparing a voice workflow with your current dispatch process.",
    sections:[
      ["Price the complete handoff","Include the work to connect the phone system, map fields to the dispatch record and test exceptions. In an illustrative $2,500 setup budget, $900 might go to field mapping, $1,000 to integration and $600 to testing. Replace every amount with your own estimate."],
      ["Estimate monthly usage","At 300 calls averaging four minutes, plan for 1,200 minutes. At an illustrative $0.10 per minute that is $120. Add $80 for recurring support and the monthly example reaches $200. Check which charges are already bundled in your provider quote."],
      ["Subtract the time people still spend","If preparing a work order takes seven minutes and checking a draft takes two, the saving is five minutes per call. At 300 calls this releases 25 hours each month. Valued at $25 per hour, that is $625 of capacity before the $200 running cost."],
      ["Stress-test the estimate","If staff need five minutes to review each draft, monthly capacity falls to $250. Only $50 remains after running costs. That difference is why a pilot should time difficult calls as well as routine ones."]
    ],
    exercise:"Open the voice agent calculator and compare five minutes saved with two. Keep the same call volume and review how the setup payback changes."
  },
  {
    slug:"sales-call-quality-review", title:"How to review a sales call for unsupported promises", topic:"Sales QA",
    product:"sales-qa", industry:"publishing",
    summary:"A practical review method for separating a risky commitment from an ordinary sales conversation.",
    sections:[
      ["Start with the customer’s expectation","Imagine a rep saying, “Your book will be a bestseller next week.” A campaign may be included in the package, but a ranking depends on readers and retailers. A useful review captures the exact sentence and what the buyer could reasonably expect from it.","Keep the buyer’s question and the next reply alongside the quote. A rep who says “We cannot guarantee a ranking” should not be flagged simply because the word “guarantee” appears."],
      ["Check the offer that applied on the call date","Find the signed package, any approved exceptions and the version of the offer available to the rep. Record whether the promise is supported, contradicted or unresolved. If the document is missing, ask for the source before scoring the rep.","For the publishing example, a manager might suggest this reply. “Your package includes the launch campaign and a report. We can’t guarantee a ranking. I’ll send the campaign plan by Thursday.” The rep must verify that deadline before using it."],
      ["Make coaching specific","Attach one correction to one piece of evidence. Give the account owner a due date and a way to record whether the customer received clarification. A review that ends at a score leaves the original expectation unresolved.","Before expanding the pilot, have two managers assess the same calls independently. Where they disagree, clarify the rule before changing the model."]
    ],
    exercise:"Review 20 permissioned calls, including calls with no complaints. Record confirmed flags, incorrect flags and missed promises separately. A low false-alarm rate can hide missed commitments."
  },
  {
    slug:"lead-routing-automation", title:"Where automated lead routing goes wrong", topic:"Workflow design",
    product:"lead-automation",industry:"real-estate",
    summary:"Design a routing process that recognizes returning buyers, handles ambiguous ownership and avoids duplicate follow-ups.",
    sections:[
      ["One customer, two enquiries","A buyer fills in two forms for different listings. Each form creates a new lead and a separate salesperson calls the same person. Both automation runs succeeded, but the customer experienced a coordination failure.","Decide what each record represents. A contact is a person, an enquiry is a request and a task is a commitment. A returning buyer can have two enquiries without needing two introductions."],
      ["Set the order of decisions","Check whether the submission ID has already been processed. Next, check for a verified contact match and existing ownership. Only apply territory rules when the record needs a new owner.","When the contact belongs to a different branch, give the coordinator both listings and the existing account reference. Do not silently transfer ownership based on the latest postcode."],
      ["Test failure and recovery","Submit the same test event twice, use a contact with two possible matches and temporarily remove an assigned rep from the availability list. Check both the CRM and the notification queue. One CRM entry with two alerts still creates duplicate work.","Give someone responsibility for the exception queue. Define how long a request may wait and how staff can retry it without creating a second task."]
    ],
    exercise:"Map five recent enquiries from receipt to first response. For each, record the contact ID, submission ID, owner and next action. Look for the first point at which two people could act on the same request."
  },
  {
    slug:"automation-roi-and-payback",title:"Will automation pay for itself in year one?",topic:"Business planning",
    product:"operations-dashboard",industry:"enterprise",
    summary:"Estimate the value of time saved, account for recurring costs and find the monthly volume needed to break even.",
    sections:[
      ["Count the work that remains","Suppose staff currently spend five minutes checking each lead. After automation they still spend three minutes checking the source and resolving exceptions. Use the two minutes saved for your estimate.","Measure a mix of straightforward and difficult cases. Include staff time spent correcting errors, and exclude any requests the pilot cannot handle."],
      ["Work through a sample month","At 350 leads per month, saving two minutes per lead frees about 11.7 hours. At $25 per hour, that capacity is worth $3,500 over 12 months. A $2,500 setup cost and $200 per month in running costs bring the first-year cost to $4,900.","That leaves a first-year shortfall of $1,400 and an estimated return of −28.6%. The monthly value after running costs is about $91.67. If usage stays steady, recovering the setup cost takes about 27.3 months."],
      ["Find the break-even point","Every additional lead per month adds $10 in annual capacity value at these assumptions. Covering $4,900 therefore takes 490 leads per month. At that volume, first-year net value is zero.","Freed time becomes cash savings only when spending actually falls. If the team uses that time to respond faster, track response time and completed work alongside the financial estimate."]
    ],
    exercise:"In the digital marketing calculator, change monthly volume from 350 to 490. Then reduce the time saved to one minute. Notice how the break-even volume doubles to 980.",
    calculator:"digital-marketing"
  }
];
