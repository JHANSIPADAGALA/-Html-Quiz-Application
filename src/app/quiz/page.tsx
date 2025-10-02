import { getQuizQuestions } from '@/lib/actions';
import { QuizClient } from '@/components/quiz/QuizClient';

export default async function QuizPage() {
  const questions = await getQuizQuestions();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <QuizClient questions={questions} />
    </main>
  );
}
