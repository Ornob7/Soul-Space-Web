"use client";

import React from "react";
import { IAPIResponse, IQuiz, IQuizPreviousAnswer } from "@/types";
import QuizUI from "./QuizUI";
import { apiRoutes } from "@/lib/route";
import { useFetch } from "@/lib/reactQuery";

type Props = {
  quizzes: IQuiz[];
  contentId: string;
};

const QuizContainer: React.FC<Props> = ({ quizzes, contentId }) => {
  const url = `${apiRoutes.quiz.getAllContentQuizUserAnswers}/${contentId}`;
  const { data, isLoading, refetch } = useFetch<
    IAPIResponse<IQuizPreviousAnswer[]>
  >(url, undefined, {
    queryKey: [url, undefined],
    enabled: !!contentId,
  });

  if (isLoading) return <div>loading...</div>;
  const answers = data?.data ?? [];
  const formatted: Record<
    string,
    { selected_answer: string; is_correct: boolean }
  > = {};

  answers.forEach((item: any) => {
    formatted[item.quizId] = {
      selected_answer: item.selected_answer,
      is_correct: item.is_correct,
    };
  });

  return (
    <QuizUI
      quizzes={quizzes}
      onFinish={() => refetch()}
      previousAnswers={formatted}
    />
  );
};

export default QuizContainer;
