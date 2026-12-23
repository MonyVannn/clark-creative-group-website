"use client";

import { useState } from "react";
import { FORMS_API } from "@/app/lib/site";
import TransitionLink from "../v2/TransitionLink";

const STARTS = ["Space", "Story", "System", "All three", "Not sure yet"] as const;
const TIMES = ["Mornings", "Afternoons", "Either"] as const;

type Fields = { name: string; email: string; company: string; message: string; days: string; hp: string };
const EMPTY: Fields = { name: "", email: "", company: "", message: "", days: "", hp: "" };

/**
 * The one contact form. It posts to the forms service (the same address the footer form uses).
 * The "where to start" choice and the request for a time to meet have no fields of their own there,
 * so they ride as the first lines of the message. Nobody books a slot here: a visitor says when they
 * are usually free, and Roger and Hattie write back with a time.
 */
export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [start, setStart] = useState<string | null>(null);
  const [when, setWhen] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFailed(null);

    const missing: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) missing.name = "We'd like to know what to call you.";
    if (!fields.email.trim() || !fields.email.includes("@")) missing.email = "We need an email to write back to.";
    if (!fields.message.trim()) missing.message = "A line or two is plenty.";
    setErrors(missing);
    if (Object.keys(missing).length > 0) return;

    // One name box; the service wants two. "-" stands in when only one word was typed (the footer form does the same).
    const name = fields.name.trim();
    const gap = name.indexOf(" ");
    const firstName = gap === -1 ? name : name.slice(0, gap).trim();
    const lastName = gap === -1 ? "-" : name.slice(gap + 1).trim() || "-";
    const meet = [when, fields.days.trim()].filter(Boolean).join(", ");
    const lead = [start && `Start: ${start}`, meet && `Time to meet: ${meet}`].filter(Boolean).join("\n");
    const message = lead ? `${lead}\n\n${fields.message.trim()}` : fields.message.trim();

    setSending(true);
    try {
      const res = await fetch(`${FORMS_API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email: fields.email.trim(),
          message,
          company: fields.company.trim() || undefined,
          hp: fields.hp || undefined,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setFailed(data?.error ?? "That didn't send. Please try again.");
        return;
      }
      setSent(true);
      setFields(EMPTY);
      setStart(null);
      setWhen(null);
    } catch {
      setFailed("That didn't send. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="ct-form ct-sent" role="status">
        <h2>Sent.</h2>
        <p>We&apos;ll write back to set a time to talk.</p>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={submit} noValidate>
      <h2>Send us a note.</h2>
      <p className="ct-sub">We&apos;ll write back to set a time to talk.</p>

      <div className="ct-two">
        <div className="ct-field">
          <label htmlFor="ct-name">Your name</label>
          <input
            id="ct-name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={set("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "ct-name-why" : undefined}
          />
          {errors.name && (
            <p className="ct-why" id="ct-name-why">
              {errors.name}
            </p>
          )}
        </div>
        <div className="ct-field">
          <label htmlFor="ct-email">Email</label>
          <input
            id="ct-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={set("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "ct-email-why" : undefined}
          />
          {errors.email && (
            <p className="ct-why" id="ct-email-why">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="ct-field">
        <label htmlFor="ct-company">
          Business or organization <span className="ct-hint">(optional)</span>
        </label>
        <input id="ct-company" type="text" autoComplete="organization" value={fields.company} onChange={set("company")} />
      </div>

      <div className="ct-field">
        <span className="ct-label" id="ct-start-l">
          Where would you like to start? <span className="ct-hint">(optional)</span>
        </span>
        <div className="ct-chips" role="group" aria-labelledby="ct-start-l">
          {STARTS.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={start === s}
              onClick={() => setStart((now) => (now === s ? null : s))}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="ct-field">
        <label htmlFor="ct-message">What are you working on?</label>
        <textarea
          id="ct-message"
          rows={5}
          value={fields.message}
          onChange={set("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "ct-message-why" : undefined}
        />
        {errors.message && (
          <p className="ct-why" id="ct-message-why">
            {errors.message}
          </p>
        )}
      </div>

      <div className="ct-field ct-meet">
        <span className="ct-label" id="ct-when-l">
          Request a time to meet <span className="ct-hint">(optional)</span>
        </span>
        <div className="ct-chips" role="group" aria-labelledby="ct-when-l">
          {TIMES.map((t) => (
            <button key={t} type="button" aria-pressed={when === t} onClick={() => setWhen((now) => (now === t ? null : t))}>
              {t}
            </button>
          ))}
        </div>
        <label className="ct-sr" htmlFor="ct-days">
          Days or dates that work for you
        </label>
        <input
          id="ct-days"
          type="text"
          placeholder="Days or dates that work for you"
          value={fields.days}
          onChange={set("days")}
          maxLength={200}
        />
      </div>

      {/* Left empty by people; a filled one marks a robot (the forms service drops it). */}
      <div className="ct-hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" tabIndex={-1} autoComplete="off" value={fields.hp} onChange={set("hp")} />
        </label>
      </div>

      {failed && (
        <p className="ct-why ct-failed" role="alert">
          {failed}
        </p>
      )}

      <div className="ct-send">
        <button type="submit" className="ct-btn" disabled={sending}>
          {sending ? "Sending" : "Send"}
        </button>
        <p className="ct-fine">
          We keep your details private and never share them. <TransitionLink href="/privacy">Privacy</TransitionLink>
        </p>
      </div>
    </form>
  );
}
