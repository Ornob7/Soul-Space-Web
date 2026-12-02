import { apiRoutes } from "@/lib/route";
import { IAPIResponse, ITestGameResult } from "@/types";
import React from "react";
import parser from "html-react-parser";
import { noIndexMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";

export const metadata = noIndexMetadata;

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ score?: string }>;
};

async function ResultPage({ params, searchParams }: Props) {
  const { id } = await params;
  const sp = await searchParams;
  const score = sp?.score ?? 0;

  let data: ITestGameResult | null = null;

  try {
    const res = await fetchApi.get<IAPIResponse<ITestGameResult>>(
      `${apiRoutes.testAndGame.getResultByTestGameId}/${id}/result/${score}`,
    );
    data = res.data?.data ?? null;
  } catch {
    data = null;
  }

  return (
    <div className="container py-36">
      {data ? (
        <div>{parser(data.result_text)}</div>
      ) : (
        <div className="flex justify-center items-center">
          <h3>Result Not Found</h3>
        </div>
      )}
    </div>
  );
}

export default ResultPage;
