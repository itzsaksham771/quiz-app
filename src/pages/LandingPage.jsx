import React, { useState } from "react";

const LandingPage = ({ onStart }) => {
  const [difficulty, setDifficulty] = useState("easy");

  const handleStart = () => {
    onStart(difficulty);
  };

  return (
    <div className="flex items-center justify-center w-screen min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="w-full max-w-md p-8 text-center text-gray-800 bg-white shadow-lg dark:bg-gray-800 dark:text-gray-100 rounded-2xl">
        <h1 className="mb-6 text-3xl font-extrabold sm:text-4xl">
          🎉 Welcome to Quiz App
        </h1>
        <p className="mb-6 text-base sm:text-lg">
          Select difficulty level to begin:
        </p>

        {/* Custom Difficulty Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setDifficulty("easy")}
            className={`py-2 rounded-lg font-semibold transition ${
              difficulty === "easy"
                ? "bg-green-500 text-white"
                : "bg-green-100 text-green-700"
            }`}
          >
            🟢 Easy
          </button>
          <button
            onClick={() => setDifficulty("medium")}
            className={`py-2 rounded-lg font-semibold transition ${
              difficulty === "medium"
                ? "bg-yellow-500 text-white"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            🟡 Medium
          </button>
          <button
            onClick={() => setDifficulty("hard")}
            className={`py-2 rounded-lg font-semibold transition ${
              difficulty === "hard"
                ? "bg-red-500 text-white"
                : "bg-red-100 text-red-700"
            }`}
          >
            🔴 Hard
          </button>
        </div>

        <button
          onClick={handleStart}
          className="w-full py-3 font-bold text-white transition duration-300 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
        >
          🚀 Start Quiz
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
