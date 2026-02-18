import type { Metadata } from "next";
import { admissionsSteps } from "@/lib/content/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JourneyStepper } from "@/features/admissions/JourneyStepper";
import { InquiryForm } from "@/features/admissions/InquiryForm";
import { ProspectusDownloadCard } from "@/features/prospectus/ProspectusDownloadCard";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Admissions Pathway",
  "Follow Archie International School's step-by-step admissions flow from inquiry to enrollment.",
  "/admissions-pathway"
);

export default function AdmissionsPathwayPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Admissions Pathway</p>
            <h1>Inquiry to Enrollment, clearly guided.</h1>
            <p>
              Our admissions journey is transparent and supportive, helping families understand each stage before
              enrollment.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <JourneyStepper items={admissionsSteps} />
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className={shellStyles.split}>
            <div>
              <p className="eyebrow">Admissions Inquiry</p>
              <h2 className="section-title">Start your child&apos;s placement process</h2>
              <p className="section-description">
                Submit this form to receive guidance on stage placement, visits, and required documents.
              </p>
              <div style={{ marginTop: "1rem" }}>
                <InquiryForm />
              </div>
            </div>
            <div className={shellStyles.stack}>
              <article className="card">
                <h2>Required Documents</h2>
                <ul>
                  <li>Child birth certificate copy</li>
                  <li>Recent passport photo</li>
                  <li>Previous school report (if applicable)</li>
                  <li>Guardian identification details</li>
                </ul>
              </article>
              <ProspectusDownloadCard sourcePage="/admissions-pathway" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
