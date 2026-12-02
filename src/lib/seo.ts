import type { Metadata } from "next";

export const SITE_NAME = "Soul Space";
export const SITE_DESCRIPTION =
  "Mental wellness support, counselling, courses, blogs, and tools for individuals and organizations.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://soulspaceltd.com";
export const DEFAULT_OG_IMAGE = "/greenlogo.png";

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function stripHtml(content: string) {
  return content
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function excerpt(content: string, maxLength = 160) {
  const text = stripHtml(content);

  if (text.length <= maxLength) return text;

  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

export const noIndexMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

type CreateMetadataInput = {
  title: string;
  description?: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}: CreateMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    robots: noIndex ? noIndexMetadata.robots : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
