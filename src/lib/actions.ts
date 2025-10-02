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
    [array[currentIndex], array[randomIndex]] = [array[currentIndex], array[randomIndex]];
  }

  return array;
}

export async function getQuizQuestions() {
  const shuffledQuestions = shuffle([...questions]);
  return shuffledQuestions;
}

export async function submitQuiz(prevState: any, formData: FormData) {
  const answersData = formData.get('answers');
  
  if (!answersData || typeof answersData !== 'string' || answersData === '[]') {
    return redirect(`/quiz/results?score=0&total=${questions.length}&answers=[]`);
  }

  const answers: Answer[] = JSON.parse(answersData);

  const totalQuestions = questions.length;
  const questionMap = new Map(questions.map((q) => [q.id, q.correctAnswer]));
  let correctAnswers = 0;

  for (const answer of answers) {
    if (questionMap.get(answer.questionId) === answer.selectedOption) {
      correctAnswers++;
    }
  }

  const answersParam = encodeURIComponent(JSON.stringify(answers));
  redirect(`/quiz/results?score=${correctAnswers}&total=${totalQuestions}&answers=${answersParam}`);
}
