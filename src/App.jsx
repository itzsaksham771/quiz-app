import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import QuizPage from "./pages/QuizPage";
import ResultPage from "./pages/ResultPage";

function App() {
  const [step, setStep] = useState("landing"); // landing, quiz, results
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");

  const startQuiz = (selectedDifficulty) => {
    setDifficulty(selectedDifficulty);
    setStep("quiz");
  };

  const handleFinish = (finalScore, userAnswers, qs) => {
    setScore(finalScore);
    setAnswers(userAnswers);
    setAllQuestions(qs);
    setStep("results");
  };

  const restartQuiz = () => {
    setScore(0);
    setAnswers([]);
    setAllQuestions([]);
    setStep("landing");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {step === "landing" && <LandingPage onStart={startQuiz} />}
      {step === "quiz" && (
        <QuizPage onFinish={handleFinish} difficulty={difficulty} />
      )}
      {step === "results" && (
        <ResultPage
          score={score}
          total={allQuestions.length}
          answers={answers}
          questions={allQuestions}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
}

export default App;
