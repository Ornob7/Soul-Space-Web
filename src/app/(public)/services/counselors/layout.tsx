import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Meet Our Counselors | Soul Space",
  description:
    "Find available counselors, filter by speciality, and start the booking process for confidential mental health support.",
  path: "/services/counselors",
});

export default function CounselorsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
