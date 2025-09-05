import React, { useEffect, useState } from "react";

const ResultPage = ({ score, total, answers, questions, onRestart }) => {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const storedHighScore = localStorage.getItem("quizHighScore") || 0;
    const newHighScore = Math.max(score, storedHighScore);
    setHighScore(newHighScore);
    localStorage.setItem("quizHighScore", newHighScore);
  }, [score]);

  return (
    <div className="flex items-center justify-center w-screen h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="w-full max-w-2xl p-6 text-center bg-white shadow-xl rounded-2xl sm:p-8">
        {/* Title */}
        <h1 className="mb-4 text-3xl font-bold text-blue-700">
          Quiz Finished!
        </h1>

        {/* Score */}
        <p className="mb-2 text-lg">
          You scored <span className="font-semibold">{score}</span> out of {total}
        </p>
        <p className="mb-6 font-medium text-green-600 text-md">
          🏆 High Score: {highScore}
        </p>

        {/* Answers */}
        <div className="pr-2 mb-6 space-y-3 overflow-y-auto text-left max-h-80">
          {questions.map((q, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg text-gray-800 ${
                answers[idx] === q.answer ? "bg-green-100" : "bg-red-100"
              }`}
            >
              <p className="mb-1 font-semibold">{q.question}</p>
              <p className="text-sm">
                <span className="font-medium">Your answer:</span>{" "}
                {answers[idx] || "Not answered"}
              </p>
              <p className="text-sm">
                <span className="font-medium">Correct answer:</span> {q.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="w-full px-6 py-2 text-white transition bg-blue-500 rounded-lg shadow sm:w-auto hover:bg-blue-600"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultPage;