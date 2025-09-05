export default function ResultCard({ score, total, answers, onRestart }) {
  return (
    <div className="w-full max-w-lg p-6 mx-4 bg-white shadow-xl rounded-2xl sm:mx-6 md:mx-0">
      {/* Title */}
      <h2 className="mb-4 text-2xl font-bold text-center text-blue-600">
        Quiz Finished!
      </h2>

      {/* Score */}
      <p className="mb-2 text-lg text-center text-gray-900">
        You scored <span className="font-semibold">{score}</span> out of {total}
      </p>
      <p className="mb-6 font-medium text-center text-green-600">
        🏆 High Score: {score}
      </p>

      {/* Answer list */}
      <div className="pr-2 space-y-4 overflow-y-auto max-h-60">
        {answers.map((answer, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg ${
              answer.isCorrect ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <p className="font-semibold text-gray-900">{answer.question}</p>
            <p className="text-gray-900">
              <span className="font-medium">Your answer:</span>{" "}
              <span
                className={
                  answer.isCorrect
                    ? "text-green-800 font-bold"
                    : "text-red-800 font-bold"
                }
              >
                {answer.userAnswer || "Not answered"}
              </span>
            </p>
            <p className="text-gray-900">
              <span className="font-medium">Correct answer:</span>{" "}
              <span className="font-bold text-blue-800">
                {answer.correctAnswer}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Restart button */}
      <div className="mt-6 text-center">
        <button
          onClick={onRestart}
          className="w-full px-6 py-2 text-white transition bg-blue-500 rounded-lg hover:bg-blue-600 sm:w-auto"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
