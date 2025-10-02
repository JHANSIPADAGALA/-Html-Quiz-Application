'use server';

import { redirect } from 'next/navigation';
import { questions } from './questions';
import type { Answer, Question } from './definitions';

// Fisher-Yates shuffle algorithm
function shuffle(array: Question[]): Question[] {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
}

export async function getQuizQuestions() {
  const shuffledQuestions = shuffle([...questions]);
  return shuffledQuestions;
}

export async function submitQuiz(prevState: any, formData: FormData) {
  const answersData = formData.get('answers');
  const answers: Answer[] = answersData ? JSON.parse(answersData as string) : [];

  const totalQuestions = questions.length;

  if (!answers || answers.length === 0) {
    return redirect(`/quiz/results?score=0&total=${totalQuestions}`);
  }

  const questionMap = new Map(questions.map((q) => [q.id, q.correctAnswer]));
  let correctAnswers = 0;

  for (const answer of answers) {
    if (questionMap.get(answer.questionId) === answer.selectedOption) {
      correctAnswers++;
    }
  }

  redirect(`/quiz/results?score=${correctAnswers}&total=${totalQuestions}`);
}
