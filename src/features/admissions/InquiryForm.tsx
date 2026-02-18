"use client";

import { useMemo, useState } from "react";
import { inquirySchema } from "@/lib/validation/forms";
import styles from "./InquiryForm.module.css";

type InquiryFields = {
  guardianName: string;
  phone: string;
  email: string;
  childName: string;
  childAge: string;
  desiredStage: "Early Years" | "Lower Primary" | "Upper Primary";
  message: string;
  website: string;
};

const defaultState: InquiryFields = {
  guardianName: "",
  phone: "",
  email: "",
  childName: "",
  childAge: "",
  desiredStage: "Early Years",
  message: "",
  website: ""
};

type ErrorMap = Partial<Record<keyof InquiryFields, string>>;

export function InquiryForm() {
  const [form, setForm] = useState<InquiryFields>(defaultState);
  const [errors, setErrors] = useState<ErrorMap>({});
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  function onFieldChange<K extends keyof InquiryFields>(field: K, value: InquiryFields[K]) {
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

    const parsed = inquirySchema.safeParse({
      ...form,
      childAge: Number(form.childAge)
    });

    if (!parsed.success) {
      const nextErrors: ErrorMap = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !nextErrors[field as keyof InquiryFields]) {
          nextErrors[field as keyof InquiryFields] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus("Please correct the highlighted fields and submit again.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        setStatus("Could not send inquiry right now. Please call the school directly.");
        return;
      }

      setStatus("Inquiry submitted. Our admissions team will contact you shortly.");
      setForm(defaultState);
      setErrors({});
    } catch {
      setStatus("Network error while sending inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.grid}>
        <div>
          <label htmlFor="guardianName">Guardian Name</label>
          <input
            id="guardianName"
            value={form.guardianName}
            onChange={(e) => onFieldChange("guardianName", e.target.value)}
            aria-invalid={Boolean(errors.guardianName)}
          />
          {errors.guardianName ? <p className={styles.error}>{errors.guardianName}</p> : null}
        </div>
        <div>
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => onFieldChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className={styles.error}>{errors.phone}</p> : null}
        </div>
        <div>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => onFieldChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <p className={styles.error}>{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="childName">Child Name</label>
          <input
            id="childName"
            value={form.childName}
            onChange={(e) => onFieldChange("childName", e.target.value)}
            aria-invalid={Boolean(errors.childName)}
          />
          {errors.childName ? <p className={styles.error}>{errors.childName}</p> : null}
        </div>
        <div>
          <label htmlFor="childAge">Child Age</label>
          <input
            id="childAge"
            type="number"
            min={3}
            max={12}
            value={form.childAge}
            onChange={(e) => onFieldChange("childAge", e.target.value)}
            aria-invalid={Boolean(errors.childAge)}
          />
          {errors.childAge ? <p className={styles.error}>{errors.childAge}</p> : null}
        </div>
        <div>
          <label htmlFor="desiredStage">Desired Stage</label>
          <select
            id="desiredStage"
            value={form.desiredStage}
            onChange={(e) => onFieldChange("desiredStage", e.target.value as InquiryFields["desiredStage"])}
          >
            <option>Early Years</option>
            <option>Lower Primary</option>
            <option>Upper Primary</option>
          </select>
        </div>
      </div>

      <div className={styles.messageWrap}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => onFieldChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className={styles.error}>{errors.message}</p> : null}
      </div>

      {/* Honeypot field is hidden from users but visible to bots. */}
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
          {isSubmitting ? "Submitting..." : "Submit Inquiry"}
        </button>
        <p role="status" aria-live="polite" className={hasErrors ? styles.error : styles.status}>
          {status}
        </p>
      </div>
    </form>
  );
}
