"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface QuestionOption {
  [key: string]: string;
}

interface Question {
  id: number;
  question: string;
  options: QuestionOption;
  correct_answer: string;
}

interface QuestionCardProps {
  question: Question;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  return (
    <Card className="w-full max-w-2xl mb-6">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          {question.id}. {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          {Object.entries(question.options).map(([key, value]) => (
            <div
              key={key}
              className={cn(
                "flex items-center p-3 rounded-md border",
                key === question.correct_answer
                  ? "bg-green-100 border-green-500 text-green-800 dark:bg-green-900 dark:border-green-700 dark:text-green-200"
                  : "bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700",
              )}
            >
              <span className="font-medium mr-2">{key}:</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-blue-50 border-blue-200 text-blue-800 rounded-md dark:bg-blue-900 dark:border-blue-700 dark:text-blue-200">
          <p className="font-semibold">Explanation:</p>
          <p>
            The correct answer is option{" "}
            <span className="font-bold">{question.correct_answer}</span>.
            {/* Placeholder for explanation as it's not in the API response */}
            <br />
            <span className="text-sm italic">
              (Explanation not provided by the API for this question.)
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuestionCard;