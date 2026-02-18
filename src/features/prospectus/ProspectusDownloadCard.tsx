"use client";

import { useState } from "react";
import styles from "./ProspectusDownloadCard.module.css";

interface ProspectusDownloadCardProps {
  sourcePage: string;
}

export function ProspectusDownloadCard({ sourcePage }: ProspectusDownloadCardProps) {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function onDownload() {
    try {
      setLoading(true);
      const response = await fetch("/api/prospectus-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourcePage })
      });

      if (!response.ok) {
        setStatus("Download link unavailable right now.");
        return;
      }

      const payload = (await response.json()) as { downloadUrl: string };
      window.location.href = payload.downloadUrl;
      setStatus("Your download should start shortly.");
    } catch {
      setStatus("Unable to start download. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.card}>
      <h2>Prospectus</h2>
      <p>Download the current prospectus for program stages, routines, and admissions details.</p>
      <button type="button" className="button-primary" onClick={onDownload} disabled={loading}>
        {loading ? "Preparing..." : "Download Prospectus"}
      </button>
      <p role="status" aria-live="polite" className={styles.status}>
        {status}
      </p>
    </section>
  );
}
