import TestGameClient from "@/components/testandgame/TestGameClient";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, ITestGameQuestion } from "@/types";
import { noIndexMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/fetcher";

export const metadata = noIndexMetadata;

interface PageProps {
  params: Promise<{ id: string }>;
}

async function page({ params }: PageProps) {
  const { id } = await params;

  let testGameQuestions: ITestGameQuestion[] = [];

  try {
    const res = await fetchApi.get<IAPIResponse<ITestGameQuestion[]>>(
      `${apiRoutes.testAndGame.getTestGameQuestionByTestGameId}/${id}`,
    );
    testGameQuestions = res.data?.data ?? [];
  } catch {
    testGameQuestions = [];
  }

  if (!testGameQuestions.length) {
    return (
      <div className="container py-36 flex items-center justify-center">
        <h3>Test/Game Questions Not Found</h3>
      </div>
    );
  }

  return <TestGameClient questions={testGameQuestions} />;
}

export default page;
