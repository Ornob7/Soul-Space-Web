import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IPage } from "@/types";
import { notFound } from "next/navigation";
import React from "react";
import parser from "html-react-parser";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service | Soul Space",
  description:
    "Review the terms and conditions for using Soul Space services and website.",
  path: "/terms",
});

async function TermsPage() {
  let page: IPage | null = null;

  try {
    const { data } = await fetchApi.get<IAPIResponse<IPage>>(
      `${apiRoutes.pages.getPageBySlug}/terms`,
    );
    page = data?.data ?? null;

    if (!page) return notFound();
  } catch {
    return notFound();
  }

  return (
    <div className="container py-32 space-y-2 page">
      {parser(page.content ?? "")}
    </div>
  );
}

export default TermsPage;
