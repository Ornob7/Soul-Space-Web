"use client";

import { ITestGameQuestion } from "@/types";
import { useState } from "react";
import StepSlider from "./StepSlider";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  questions: ITestGameQuestion[];
};

function TestGameClient({ questions }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);

  return (
    <div className="container py-36 max-w-4xl space-y-8">
      {/* Header */}
      <div className="bg-[#2bb673] text-white p-4 rounded-md">
        <h3>{currentQuestion?.test_game?.title}</h3>
        <p>
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      {/* Question */}
      <div className="border rounded-md p-6 space-y-6">
        <p className="text-lg font-medium">{currentQuestion?.question}</p>

        <StepSlider
          options={currentQuestion?.options}
          value={answers[currentQuestion?.id] ?? 0}
          onChange={(v) => handleAnswer(currentQuestion?.id, v)}
        />
      </div>

      {/* Controls */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => i - 1)}
        >
          Previous
        </Button>

        {!isLast ? (
          <Button
            disabled={answers[currentQuestion?.id] === undefined}
            onClick={() => setCurrentIndex((i) => i + 1)}
          >
            Next
          </Button>
        ) : (
          <Link
            href={`/testAndGames/${questions?.[0]?.test_game?.id}/results?score=${totalScore}`}
          >
            <Button>Finish</Button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default TestGameClient;
