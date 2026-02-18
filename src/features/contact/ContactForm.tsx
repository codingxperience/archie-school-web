"use client";

import { useMemo, useState } from "react";
import { contactSchema } from "@/lib/validation/forms";
import styles from "./ContactForm.module.css";

type ContactFields = {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  website: string;
};

const defaultState: ContactFields = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
  website: ""
};

type ErrorMap = Partial<Record<keyof ContactFields, string>>;

export function ContactForm() {
  const [form, setForm] = useState<ContactFields>(defaultState);
  const [errors, setErrors] = useState<ErrorMap>({});
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  function onFieldChange<K extends keyof ContactFields>(field: K, value: ContactFields[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: ErrorMap = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !nextErrors[field as keyof ContactFields]) {
          nextErrors[field as keyof ContactFields] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus("Please review the highlighted fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        setStatus("Unable to send message now. Please try again shortly.");
        return;
      }

      setStatus("Message sent successfully.");
      setForm(defaultState);
      setErrors({});
    } catch {
      setStatus("Network error while sending message.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.grid}>
        <div>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            value={form.fullName}
            onChange={(e) => onFieldChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName ? <p className={styles.error}>{errors.fullName}</p> : null}
        </div>
        <div>
          <label htmlFor="phoneContact">Phone Number</label>
          <input
            id="phoneContact"
            value={form.phone}
            onChange={(e) => onFieldChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className={styles.error}>{errors.phone}</p> : null}
        </div>
      </div>
      <div className={styles.gridSingle}>
        <label htmlFor="emailContact">Email Address</label>
        <input
          id="emailContact"
          type="email"
          value={form.email}
          onChange={(e) => onFieldChange("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <p className={styles.error}>{errors.email}</p> : null}
      </div>
      <div className={styles.gridSingle}>
        <label htmlFor="messageContact">Message</label>
        <textarea
          id="messageContact"
          rows={5}
          value={form.message}
          onChange={(e) => onFieldChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className={styles.error}>{errors.message}</p> : null}
      </div>
      <input
        className="visually-hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.website}
        onChange={(e) => onFieldChange("website", e.target.value)}
      />
      <div className={styles.actions}>
        <button type="submit" className="button-primary" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
        <p role="status" aria-live="polite" className={hasErrors ? styles.error : styles.status}>
          {status}
        </p>
      </div>
    </form>
  );
}
