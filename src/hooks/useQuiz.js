import { useState, useCallback } from 'react';
import { getQuiz } from '../data/quizzes';

const PASS_THRESHOLD = 0.8;

export function useQuiz(moduleId) {
  const questions = getQuiz(moduleId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const selectOption = useCallback((optionIndex) => {
    if (!isSubmitted) {
      setSelectedOption(optionIndex);
    }
  }, [isSubmitted]);

  const submitAnswer = useCallback(() => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    setAnswers((prev) => ({ ...prev, [currentIndex]: selectedOption }));
  }, [selectedOption, currentIndex]);

  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsComplete(true);
    }
  }, [currentIndex, totalQuestions]);

  const getScore = useCallback(() => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });
    return { correct, total: totalQuestions, percentage: Math.round((correct / totalQuestions) * 100) };
  }, [answers, questions, totalQuestions]);

  const isPassed = useCallback(() => {
    const { correct } = getScore();
    return correct / totalQuestions >= PASS_THRESHOLD;
  }, [getScore, totalQuestions]);

  const retry = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsComplete(false);
  }, []);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    selectedOption,
    isSubmitted,
    isComplete,
    answers,
    selectOption,
    submitAnswer,
    nextQuestion,
    getScore,
    isPassed,
    retry,
    questions,
  };
}
