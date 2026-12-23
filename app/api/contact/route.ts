import { after, NextResponse } from "next/server";
import { checkJsonRequest, httpsEndpoint, overLimit, readBoundedJson } from "@/lib/intake";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contactSchema";
import { site } from "@/lib/site";

/**
 * Contact form handler.
 * - Validates with the shared zod schema.
 * - Sends email via Resend when RESEND_API_KEY is set.
 * - Rejects requests if email is unavailable. Do not log enquiry details.
 *
 * Env: RESEND_API_KEY, CONTACT_TO (optional, defaults to site.email),
 *      CONTACT_FROM (optional, must be a Resend-verified sender).
 */
export async function POST(request: Request) {
  const rejected = checkJsonRequest(request);
  if (rejected) return rejected;
  if(overLimit(request,"contact",6)) return NextResponse.json({error:"Try again later."},{status:429});
  const body = await readBoundedJson(request, 40000);
  if (!body.ok) {
    return NextResponse.json({ error: body.status === 413 ? "Input too long." : "Invalid request." }, { status: body.status });
  }

  const parsed = contactSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const { name, email, phone, company, service, budget, message, website } = parsed.data;

  // Honeypot tripped — pretend success, drop silently.
  if (website) return NextResponse.json({ ok: true });

  // Only the message may contain line breaks. Keep enquiry fields on
  // individual lines in the notification and in the CRM record.
  if ([name, email, phone, company, service, budget].some(field => field && /[\r\n\u2028\u2029]/.test(field))) {
    return NextResponse.json({ error: "Invalid line break." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO || site.email;
  const from = process.env.CONTACT_FROM || "Agentix Solution <onboarding@resend.dev>";

  const text = [
    `New enquiry via ${site.name}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "—"}`,
    `Company: ${company || "—"}`,
    `Service Interested In: ${service || "—"}`,
    `Budget: ${budget || "—"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  if (!apiKey) {
    return NextResponse.json({ error: "Email unavailable.", delivered: false }, { status: 503 });
  }

  try {
    const resend = new Resend(apiKey);
    const { data: receipt, error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` · ${company}` : ""}`,
      text,
    });
    if (error || !receipt?.id) {
      console.error("[contact] Email was not accepted.");
      return NextResponse.json({ error: "Could not send. Try email instead." }, { status: 502 });
    }
    const receiptId = receipt.id;
    const webhook=httpsEndpoint(process.env.AGENTIX_CRM_URL);
    const token=process.env.AGENTIX_CRM_TOKEN;
    const confirm=process.env.AGENTIX_CONFIRMATIONS==="enabled";
    if ((process.env.AGENTIX_CRM_URL || token) && !(webhook && token)) {
      console.error("[contact] Incomplete CRM configuration.");
    }
    if ((webhook && token) || confirm) {
      // The provider has accepted the enquiry. A follow-up error must not
      // make the browser retry an already accepted primary email.
      try {
        after(async () => {
          async function forwardLead() {
            if (!webhook || !token) return;
            const result = await fetch(webhook, {
              method: "POST", signal: AbortSignal.timeout(6000), redirect: "error", cache: "no-store",
              headers: { "Content-Type": "application/json", Authorization: "Bearer " + token, "Idempotency-Key": receiptId },
              body: JSON.stringify({ id: receiptId, source: "agentix", name, email, phone, company, service, budget, message })
            });
            void result.body?.cancel().catch(() => {});
            if (!result.ok) throw Error("CRM unavailable");
          }

          async function acknowledge() {
            if (!confirm) return;
            const result = await resend.emails.send({
              from, to: email, replyTo: site.email, subject: "Your enquiry reached Agentix",
              text: "Thank you for contacting Agentix Solution. Our team will review your request and follow up by email. This message confirms receipt only. No appointment has been booked."
            });
            if (result.error || !result.data?.id) throw Error("Confirmation failed");
          }

          const [crm, confirmation] = await Promise.allSettled([forwardLead(), acknowledge()]);
          if (crm.status === "rejected") console.error("[contact] CRM forwarding failed.");
          if (confirmation.status === "rejected") console.error("[contact] Confirmation failed.");
        });
      } catch {
        console.error("[contact] Unable to schedule follow-up.");
      }
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    console.error("[contact] Provider unavailable.");
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
