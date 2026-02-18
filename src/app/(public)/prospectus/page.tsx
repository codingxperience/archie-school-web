import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ProspectusDownloadCard } from "@/features/prospectus/ProspectusDownloadCard";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Prospectus",
  "Download Archie International School's latest prospectus.",
  "/prospectus"
);

export default function ProspectusPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">School Profile</p>
            <h1>Prospectus Download</h1>
            <p>Access the most recent prospectus for program and admissions information.</p>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <ProspectusDownloadCard sourcePage="/prospectus" />
        </div>
      </section>
    </>
  );
}
