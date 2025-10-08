"use client";

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import QuestionCard from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { MadeWithDyad } from "@/components/made-with-dyad";

interface QuestionOption {
  [key: string]: string;
}

interface Question {
  id: number;
  question: string;
  options: QuestionOption;
  correct_answer: string;
}

interface QuestionsData {
  topic: string;
  difficulty: string;
  questions: Question[];
}

const QuestionsDisplay = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const questionsData: QuestionsData | undefined = location.state?.questionsData;

  if (!questionsData || questionsData.questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4 text-center">
        <h1 className="text-2xl font-bold mb-4">No Questions Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          It seems no questions were generated. Please go back and try again.
        </p>
        <Button onClick={() => navigate("/")}>Create New Questions</Button>
        <MadeWithDyad />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="w-full max-w-2xl text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {questionsData.topic} Questions
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Difficulty: <span className="capitalize">{questionsData.difficulty}</span>
        </p>
      </div>

      <div className="w-full flex flex-col items-center">
        {questionsData.questions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
      </div>

      <div className="mt-8 mb-4">
        <Button onClick={() => navigate("/")}>Create New Questions</Button>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default QuestionsDisplay;