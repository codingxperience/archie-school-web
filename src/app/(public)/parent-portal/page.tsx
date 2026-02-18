import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ParentPortalGateway } from "@/components/content/ParentPortalGateway";
import { siteSettings } from "@/lib/content/site";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Parent Portal",
  "Access Archie International School's parent portal for progress reports, communication, and school records.",
  "/parent-portal"
);

export default function ParentPortalPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Family Access</p>
            <h1>Parent Portal Access</h1>
            <p>Secure access point for progress reports, school notices, attendance, and billing updates.</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <ParentPortalGateway portalUrl={siteSettings.parentPortalUrl} />
        </div>
      </section>
    </>
  );
}
