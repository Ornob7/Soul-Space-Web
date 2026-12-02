"use client";

import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const WORD_LIST = [
  "acceptance",
  "letter",
  "puzzle",
  "challenge",
  "example",
  "random",
  "learning",
  "computer",
  "internet",
  "keyboard",
  "javascript",
  "function",
  "variable",
  "component",
  "interface",
  "development",
  "frontend",
  "backend",
  "database",
  "education",
  "programming",
  "algorithm",
  "application",
  "technology",
  "software",
  "engineering",
  "innovation",
  "solution",
  "performance",
  "security",
  "optimization",
  "communication",
  "network",
  "framework",
  "integration",
  "analytics",
  "deployment",
  "testing",
  "documentation",
  "design",
  "architecture",
  "process",
  "strategy",
  "productivity",
  "teamwork",
  "collaboration",
  "creativity",
  "motivation",
  "achievement",
  "success",
  "experience",
];

const shuffleArray = (array: string[]) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const getRandomWord = () => {
  const index = Math.floor(Math.random() * WORD_LIST.length);
  return WORD_LIST[index].toUpperCase();
};

export default function WordPuzzle4x4() {
  const [word, setWord] = useState("");
  const [grid, setGrid] = useState<string[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showRules, setShowRules] = useState(true);

  const generateGrid = (word: string) => {
    const letters = word.split("");
    while (letters.length < 16)
      letters.push(String.fromCharCode(65 + Math.floor(Math.random() * 26)));
    return shuffleArray(letters);
  };

  const nextWord = () => {
    // Skip game-over check if this is the first word
    if (word) {
      if (!completed) {
        if (selectedIndices.length === 0) {
          setGameOver(true); // skipped word
          return;
        }
        const selectedWord = selectedIndices.map((i) => grid[i]).join("");
        if (selectedWord !== word) {
          setGameOver(true); // selected but incorrect
          return;
        }
      }
    }

    // Generate new word
    const newWord = getRandomWord();
    setWord(newWord);
    setGrid(generateGrid(newWord));
    setSelectedIndices([]);
    setCompleted(false);
  };

  useEffect(() => {
    nextWord();
  }, []);

  const handleClick = (letter: string, index: number) => {
    if (completed || selectedIndices.includes(index) || gameOver) return;

    const newSelected = [...selectedIndices, index];
    setSelectedIndices(newSelected);

    const selectedWord = newSelected.map((i) => grid[i]).join("");
    if (newSelected.length === word.length) {
      if (selectedWord === word) {
        setScore(score + 1);
        setCompleted(true);
      } else {
        setGameOver(true);
      }
    }
  };

  if (gameOver) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Game Over!</h1>
        <p className="text-lg mb-4">Score: {score}</p>
        <Button
          className="w-[120px] rounded"
          onClick={() => window.location.reload()}
        >
          Play Again
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-3xl mx-auto relative">
      {showRules && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 shadow">
          <div className="bg-white rounded-lg p-8 max-w-lg w-full">
            <p className="text-base font-medium mb-1">Rules:</p>
            <ul className="list-disc list-inside ml-5 space-y-1 text-xs">
              <li>Choose letters in the correct order to spell the word.</li>
              <li>Click on the letters to spell the word.</li>
              <li>
                Press &quot;Next&quot; to move on to the next word after
                spelling it correctly.
              </li>
              <li>If you skip a word or spell it wrong, the game is over.</li>
            </ul>
            <Button
              className="mt-4 rounded"
              onClick={() => setShowRules(false)}
            >
              Play
            </Button>
          </div>
        </div>
      )}

      <div className="text-center mb-4 space-y-2">
        <p className="text-4xl font-medium">{word}</p>
        <p className="text-lg">Score: {score}</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {grid.map((letter, i) => (
          <button
            key={i}
            onClick={() => handleClick(letter, i)}
            className={`w-[75px] h-[75px] rounded text-xl font-bold border-2 border-gray-800 cursor-pointer ${
              selectedIndices.includes(i)
                ? "bg-[#2BB673] text-white"
                : "text-gray-800 hover:bg-gray-100 hover:text-gray-500"
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      <Button className="w-[100px] rounded" onClick={nextWord}>
        Next
      </Button>
    </div>
  );
}
