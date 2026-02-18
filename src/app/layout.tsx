import type { Metadata } from "next";
import { Alegreya, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { defaultMetadata } from "@/lib/seo/metadata";
import { siteSettings } from "@/lib/content/site";
import { InstitutionalTopbar } from "@/components/layout/InstitutionalTopbar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FooterInstitutional } from "@/components/layout/FooterInstitutional";
import { MobileActionDock } from "@/components/layout/MobileActionDock";

const headingFont = Alegreya({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schoolLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: siteSettings.schoolName,
    telephone: siteSettings.phoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lweza Estate 2nd Close",
      addressLocality: "Kampala",
      addressCountry: "UG"
    }
  };

  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(schoolLd)}
        </script>
        <div className="site-shell">
          <InstitutionalTopbar />
          <SiteHeader />
          <main className="content-shell">{children}</main>
          <FooterInstitutional />
          <MobileActionDock />
        </div>
      </body>
    </html>
  );
}
