import { after } from "next/server";
import { httpsEndpoint, overLimit } from "@/lib/intake";
import { NextResponse } from "next/server";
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
  if(overLimit(request,"contact",6)) return NextResponse.json({error:"Try again later."},{status:429});
  if(Number(request.headers.get("content-length"))>40000) return NextResponse.json({error:"Input too long."},{status:413});
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const { name, email, phone, company, service, budget, message, website } = parsed.data;

  // Honeypot tripped — pretend success, drop silently.
  if (website) return NextResponse.json({ ok: true });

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
    const webhook=httpsEndpoint(process.env.AGENTIX_CRM_URL);
    const token=process.env.AGENTIX_CRM_TOKEN;
    const confirm=process.env.AGENTIX_CONFIRMATIONS==="enabled";
    if((webhook && token) || confirm){
      after(async()=>{
        const tasks:Promise<unknown>[]=[];
        if(webhook && token) tasks.push(fetch(webhook,{
          method:"POST",signal:AbortSignal.timeout(6000),redirect:"error",
          headers:{"Content-Type":"application/json",Authorization:"Bearer "+token,"Idempotency-Key":receipt.id},
          body:JSON.stringify({id:receipt.id,source:"agentix",name,email,phone,company,service,budget,message})
        }).then(r=>{if(!r.ok) throw Error("CRM unavailable");}));
        if(confirm) tasks.push(resend.emails.send({
          from,to:email,replyTo:site.email,subject:"Your enquiry reached Agentix",
          text:"Thank you for contacting Agentix Solution. Our team will review your request and follow up by email. This message confirms receipt only. No appointment has been booked."
        }).then(r=>{if(r.error || !r.data?.id) throw Error("Confirmation failed");}));
        const results=await Promise.allSettled(tasks);
        for(const result of results) if(result.status==="rejected") console.error("[contact] Follow-up integration failed.");
      });
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    console.error("[contact] Provider unavailable.");
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
