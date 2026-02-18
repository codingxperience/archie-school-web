import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Safeguarding",
  "Archie International School safeguarding posture for student safety and supervised learning environments.",
  "/safeguarding"
);

const safeguards = [
  "Supervised movement and secured classroom transitions",
  "Child pick-up and guardian verification routines",
  "Escalation protocol for health and behavior concerns",
  "Regular staff safeguarding orientation"
];

export default function SafeguardingPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Student Safety</p>
            <h1>Safeguarding</h1>
            <p>Student wellbeing is embedded in routines, supervision, environment design, and staff conduct.</p>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <article className="card">
            <h2>Safety Commitments</h2>
            <ul>
              {safeguards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
