import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Privacy",
  "Privacy and data handling information for Archie International School website users.",
  "/privacy"
);

export default function PrivacyPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Policy</p>
            <h1>Privacy</h1>
            <p>We collect only necessary contact details for school communication and admissions response workflows.</p>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <article className="card">
            <h2>Data Handling Summary</h2>
            <p>
              Inquiry and contact submissions are processed for response purposes only and should be managed by
              authorized school personnel.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
