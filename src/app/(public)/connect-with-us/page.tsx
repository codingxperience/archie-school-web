import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { siteSettings } from "@/lib/content/site";
import { ContactForm } from "@/features/contact/ContactForm";
import { MapEmbedLazy } from "@/components/content/MapEmbedLazy";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Connect With Us",
  "Contact Archie International School, schedule a visit, call directly, or chat on WhatsApp.",
  "/connect-with-us"
);

export default function ConnectWithUsPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Campus Connection</p>
            <h1>Connect With Us</h1>
            <p>
              Reach our team to schedule visits, ask admissions questions, or get support through phone, WhatsApp, and
              direct message.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className={shellStyles.split}>
            <div className={shellStyles.stack}>
              <article className="card">
                <h2>Contact Details</h2>
                <p>
                  <strong>Phone:</strong>{" "}
                  <a href={`tel:${siteSettings.phoneIntl}`} style={{ textDecoration: "underline" }}>
                    {siteSettings.phoneDisplay}
                  </a>
                </p>
                <p>
                  <strong>Address:</strong> {siteSettings.address}
                </p>
                <p>
                  <strong>Postal:</strong> {siteSettings.postal}
                </p>
                <a href={siteSettings.whatsappUrl} target="_blank" rel="noreferrer" className="button-primary">
                  Chat on WhatsApp
                </a>
              </article>
              <MapEmbedLazy embedUrl={siteSettings.mapEmbedUrl} />
            </div>
            <div>
              <p className="eyebrow">Send Message</p>
              <h2 className="section-title">Contact Form</h2>
              <p className="section-description">
                Submit your message and our team will respond with relevant details.
              </p>
              <div style={{ marginTop: "1rem" }}>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
