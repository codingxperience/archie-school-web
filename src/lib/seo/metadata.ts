import type { Metadata } from "next";
import { siteSettings } from "@/lib/content/site";

const baseUrl = "https://www.archieinternational.school";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteSettings.schoolName} | ${siteSettings.descriptor}`,
    template: `%s | ${siteSettings.schoolName}`
  },
  description:
    "Archie International School in Kampala offers structured, child-centered early years and primary education in a safe and growth-oriented environment.",
  openGraph: {
    title: `${siteSettings.schoolName} | ${siteSettings.descriptor}`,
    description:
      "Warm, structured education for early years and primary learners in Kampala.",
    type: "website",
    locale: "en_UG",
    siteName: siteSettings.schoolName,
    url: baseUrl
  },
  alternates: {
    canonical: "/"
  }
};

export function buildPageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path
    },
    openGraph: {
      title: `${title} | ${siteSettings.schoolName}`,
      description,
      url: path
    }
  };
}
