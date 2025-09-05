import React, { useState, useEffect } from "react";
import questionsData from "../utils/questions.json";
import QuestionCard from "../components/QuestionCard";

const QuizPage = ({ onFinish, difficulty }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    fetch(
      `https://opentdb.com/api.php?amount=5&difficulty=${difficulty}&type=multiple`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.results && data.results.length > 0) {
          const formatted = data.results.map((q) => ({
            question: q.question,
            options: [...q.incorrect_answers, q.correct_answer].sort(
              () => Math.random() - 0.5
            ),
            answer: q.correct_answer,
          }));
          setQuestions(formatted);
        } else {
          setQuestions(questionsData);
        }
        setLoading(false);
      })
      .catch(() => {
        setQuestions(questionsData);
        setLoading(false);
      });
  }, [difficulty]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  useEffect(() => {
    setTimeLeft(30);
  }, [currentQ]);

  const handleSelect = (selected) => {
    const newAnswers = [...answers];
    newAnswers[currentQ] = selected;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const handleFinish = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) score++;
    });
    onFinish(score, answers, questions);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
        <p className="text-lg font-semibold text-white animate-pulse">
          Loading questions...
        </p>
      </div>
    );

  return (
    <div className="flex items-center justify-center w-screen min-h-screen p-4 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      {/* Quiz Card */}
      <div className="w-full max-w-xl p-8 text-center bg-white shadow-2xl rounded-2xl">
        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          Question {currentQ + 1} of {questions.length}
        </h1>
        <p className="mb-6 text-sm font-medium text-red-500">
          ⏳ Time left: {timeLeft}s
        </p>

        <QuestionCard
          question={questions[currentQ].question}
          options={questions[currentQ].options}
          selected={answers[currentQ]}
          onSelect={handleSelect}
        />

       <div className="flex justify-between mt-6">
 <button
  onClick={handlePrev}
  disabled={currentQ === 0}
  className={`px-5 py-2 min-w-[100px] rounded-lg font-medium transition border ${
    currentQ === 0
      ? "bg-black text-white cursor-not-allowed"
      : "bg-black text-white hover:bg-gray-800"
  }`}
>
  Previous
</button>




  {currentQ === questions.length - 1 ? (
    <button
      onClick={handleFinish}
      disabled={!answers[currentQ]}
      className="px-5 py-2 font-medium text-white bg-green-500 rounded-lg shadow-md hover:bg-green-600 disabled:opacity-50"
    >
      Finish
    </button>
  ) : (
    <button
  onClick={handleNext}
  disabled={!answers[currentQ]}
  className="px-5 py-2 min-w-[100px] font-medium text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-600 disabled:opacity-50"
>
  Next
</button>

  )}
</div>

      </div>
    </div>
  );
};

export default QuizPage;
