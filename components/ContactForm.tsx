"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, budgets, type ContactInput } from "@/lib/contactSchema";
import { site } from "@/lib/site";
import { services } from "@/lib/content";

const serviceOptions = [...services.map((s) => s.title), "Not sure yet"];

const trim = (value: string = "") => value.trim();

const field =
  "w-full min-w-0 scroll-mt-32 rounded-xl border border-line bg-surface/60 px-4 py-3 text-fg placeholder:text-faint outline-none transition-colors focus:border-line-strong focus:ring-2 focus:ring-accent/40";
const labelCls = "mb-2 block text-sm font-medium text-fg";
const errorCls = "mt-1.5 text-sm text-[var(--color-error-text)]";

export function ContactForm({initialService = "", initialMessage = ""}: {
  initialService?: string;
  initialMessage?: string;
} = {}) {
  const lastBrief = useRef(initialMessage);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const returning = useRef(false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema),
    defaultValues: { service: initialService, message: initialMessage },
  });

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
    if (status === "idle" && returning.current) {
      returning.current = false;
      setFocus("name");
    }
  }, [status, setFocus]);

  useEffect(() => {
    function handleBrief(event: Event) {
      const payload = (event as CustomEvent<string | {message?:string;service?:string}>).detail;
      const brief = typeof payload === "string" ? payload : payload?.message;
      const selected = typeof payload === "object" && payload
        ? services.find(item=>item.slug===payload.service) : undefined;
      if (typeof brief !== "string" || !brief.trim() || status === "sending") return;
      if (status === "success") setStatus("idle");
      const message = getValues("message");
      if (!message?.trim() || message === lastBrief.current) {
        if(selected) setValue("service",selected.title,{shouldValidate:true});
        lastBrief.current = brief.trim();
        setValue("message", brief.trim(), { shouldDirty: true, shouldValidate: true });
      }
      window.requestAnimationFrame(() => setFocus("message"));
    }
    window.addEventListener("agentix:brief", handleBrief);
    return () => window.removeEventListener("agentix:brief", handleBrief);
  }, [getValues, setFocus, setValue, status]);

  async function onSubmit(data: ContactInput) {
    setStatus("sending");
    setServerError(null);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => null);
      if (res.status===429 || res.status===503){
        setStatus("error");
        setServerError(res.status===429
          ? "Please wait a minute before retrying. Your draft is still here. You can also email"
          : "The form is temporarily unavailable. Your draft is still here. Please email");
        return;
      }
      if (!res.ok || result?.ok !== true || result?.delivered !== true) {
        throw new Error("Unconfirmed submission");
      }
      window.dispatchEvent(new Event("agentix:enquiry-accepted"));
      setStatus("success");
      lastBrief.current = "";
      reset({ service: "", message: "", name: "", email: "", phone: "", company: "", budget: "", website: "" });
    } catch {
      setStatus("error");
      setServerError(controller.signal.aborted
        ? "Confirmation timed out. Your message may have been sent. To check, email"
        : "We couldn’t confirm your message. Your details are still here. Try again or email");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex h-full flex-col items-center justify-center rounded-3xl border-grad bg-surface/40 p-10 text-center"
      >
        <div className="grid size-14 place-items-center rounded-full bg-grad text-2xl text-white">
          ✓
        </div>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="display scroll-mt-32 mt-5 text-2xl font-semibold focus-visible:outline-none"
        >
          Enquiry submitted.
        </h3>
        <p className="mt-2 max-w-sm text-muted">
          We’ll review your request and email you to arrange a call.
        </p>
        <button
          onClick={() => { returning.current = true; setStatus("idle"); }}
          className="mt-6 text-sm font-medium text-gradient"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () => setServerError(null))}
      aria-busy={status === "sending"}
      className="rounded-3xl border border-line bg-surface/40 p-5 sm:p-9"
      noValidate
    >
      {/* Honeypot — visually hidden, off-screen, not tab-focusable. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <fieldset className="min-w-0" disabled={status === "sending"}>
        <legend className="sr-only">Your enquiry</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="name">
              Name
            </label>
            <input
              id="name"
              maxLength={120}
              autoComplete="name"
              className={field}
              placeholder="Jane Doe"
              aria-required="true"
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name", { setValueAs: trim })}
            />
            {errors.name && (
              <p id="name-error" className={errorCls}>
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <label className={labelCls} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              maxLength={254}
              autoComplete="email"
              type="email"
              className={field}
              placeholder="jane@company.com"
              aria-required="true"
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email", { setValueAs: trim })}
            />
            {errors.email && (
              <p id="email-error" className={errorCls}>
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label className={labelCls} htmlFor="message">
            What would you like to improve?
          </label>
          <textarea
            id="message"
            rows={initialMessage ? 7 : 4}
            maxLength={5000}
            className={`${field} resize-y`}
            placeholder="We use HubSpot and want a follow-up task after each sales call."
            aria-required="true"
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            {...register("message", { setValueAs: trim })}
          />
          {!errors.message && (
            <p id="message-hint" className="mt-1 text-sm text-muted">
              Mention a task, the tools you use and the result you want. At least 10 characters.
            </p>
          )}
          {errors.message && (
            <p id="message-error" className={errorCls}>
              {errors.message.message}
            </p>
          )}
        </div>

            <div className="mt-4">
              <label className={labelCls} htmlFor="service">
                Service
              </label>
              <select id="service" className={field}  {...register("service", {
                onChange(event) {
                  const selected = event.target.value;
                  const previous = lastBrief.current;
                  if (!previous || getValues("message") !== previous) return;
                  const draft = selected === initialService && initialMessage ? initialMessage
                    : selected && selected !== "Not sure yet"
                      ? `I’m interested in ${selected}. I’d like to discuss the scope and next steps for our team.`
                      : "I’d like help choosing the right service for our project.";
                  lastBrief.current = draft;
                  setValue("message", draft, { shouldValidate: true });
                },
              })}>
                <option value="">
                  Select a service
                </option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s} className="bg-surface text-fg">
                    {s}
                  </option>
                ))}
              </select>
            </div>
        <details className="mt-4 border-t border-line">
          <summary className="cursor-pointer py-3 text-sm font-medium text-fg focus-visible:outline-2">
            More details (optional)
          </summary>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                maxLength={50}
                autoComplete="tel"
                type="tel"
                className={field}
                placeholder="+92 3XX XXXXXXX"
                {...register("phone")}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="company">
                Company
              </label>
              <input
                id="company"
                maxLength={180}
                autoComplete="organization"
                className={field}
                placeholder="Company Inc."
                {...register("company")}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="budget">
                Budget (USD)
              </label>
              <select id="budget" className={field} defaultValue="" {...register("budget")}>
                <option value="">
                  Select a range
                </option>
                {budgets.map((b) => (
                  <option key={b} value={b} className="bg-surface text-fg">
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </details>
      </fieldset>

      <p className="mt-4 text-sm text-muted">Use business contact details and omit confidential records. <a className="underline" href="/trust#enquiries" target="_blank" rel="noopener noreferrer">How we handle enquiries ↗</a></p>
      {serverError && (
        <p
          role="alert"
          aria-live="assertive"
          className="mt-4 rounded-lg border border-accent-red/40 bg-accent-red/10 px-4 py-3 text-sm text-[var(--color-error-text)]"
        >
          {serverError}{" "}<a className="underline break-all" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-grad px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_50px_-20px_#7a2e8f] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send enquiry →"}
      </button>
    </form>
  );
}
