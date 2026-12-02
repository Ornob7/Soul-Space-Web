"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { IAPIResponse, IQuiz } from "@/types";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import toast from "react-hot-toast";

type Props = {
  quizzes: IQuiz[];
  previousAnswers?: Record<
    string,
    { selected_answer: string; is_correct: boolean }
  >;
  onFinish: () => void;
};

const QuizUI: React.FC<Props> = ({ quizzes, previousAnswers, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<
    Record<string, { selected_answer: string; is_correct: boolean }>
  >({});
  const [finished, setFinished] = useState(false);

  // Load previous answers into feedback (not current answers)
  useEffect(() => {
    if (previousAnswers) {
      setFeedback(previousAnswers);
    }
  }, [previousAnswers]);

  if (!quizzes || quizzes.length === 0) {
    return <p>No quizzes available.</p>;
  }

  const currentQuiz = quizzes[currentIndex];

  const handleSelect = (option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuiz.id]: option,
    }));
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    const answersArray = Object.entries(answers).map(
      ([quiz_id, selected_answer]) => ({
        quiz_id,
        selected_answer,
      })
    );

    try {
      setLoading(true);
      const res = await api.post<IAPIResponse<void>>(
        apiRoutes.quiz.submitAnswer,
        { answers: answersArray }
      );
      const data = await res.data;

      if (data?.success) {
        toast.success(data.message);

        // Update feedback from current answers and backend correctness
        // (Assume backend updates `is_correct` in DB)
        const updatedFeedback: Record<
          string,
          { selected_answer: string; is_correct: boolean }
        > = {};
        Object.entries(answers).forEach(([quiz_id, selected_answer]) => {
          const prevCorrect = feedback[quiz_id]?.is_correct ?? false;
          // Optimistically mark as correct if prev was correct
          // backend will actually update DB
          updatedFeedback[quiz_id] = {
            selected_answer,
            is_correct: prevCorrect,
          };
        });
        setFeedback(updatedFeedback);
        setAnswers({});
        setFinished(true);
        onFinish();
      } else {
        toast.error(data.message);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-2">
        Question {currentIndex + 1} / {quizzes.length}
      </h3>

      <p className="mb-5 text-gray-700">{currentQuiz.question}</p>

      <div className="space-y-3">
        {currentQuiz.options.map((option, idx) => {
          const selected = answers[currentQuiz.id] === option; // current selection
          const prev = feedback[currentQuiz.id]; // previous submission
          const isPrevSelected = prev?.selected_answer === option;
          const isCorrect = prev?.is_correct;

          let bgColor = "bg-white hover:bg-gray-100";

          // Current active selection
          if (selected) bgColor = "bg-[#2BB673] text-white border-[#2BB673]";

          // Show previous submission feedback
          if (isPrevSelected) {
            bgColor = isCorrect
              ? "bg-green-500 text-white border-green-500"
              : "bg-red-500 text-white border-red-500";
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(option)}
              className={`w-full text-left px-4 py-2 border rounded transition ${bgColor}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {!finished && (
        <div className="mt-6 flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={
              loading ||
              (!answers[currentQuiz.id] && !previousAnswers?.[currentQuiz.id])
            }
          >
            {currentIndex === quizzes.length - 1
              ? `${loading ? "Submitting..." : "Submit"}`
              : "Next"}
          </Button>
        </div>
      )}

      {finished && (
        <div className="mt-6 text-center">
          <h3 className="text-xl font-semibold text-green-600">
            Congratulations 🎉
          </h3>
        </div>
      )}
    </div>
  );
};

export default QuizUI;
