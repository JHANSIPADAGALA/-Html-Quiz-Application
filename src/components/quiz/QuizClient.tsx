
'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, LoaderCircle, ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';

import type { Question } from '@/lib/definitions';
import { submitQuiz } from '@/lib/actions';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { QuizSkeleton } from './QuizSkeleton';
import { useActionState } from 'react';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

const QUIZ_DURATION_MINUTES = 30;

export function QuizClient({ questions }: { questions: Question[] }) {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_MINUTES * 60);
  const formRef = useRef<HTMLFormElement>(null);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [showExitAlert, setShowExitAlert] = useState(false);

  const [state, formAction, isPending] = useActionState(submitQuiz, null);
  
  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);
  const isLastQuestion = useMemo(() => currentQuestionIndex === questions.length - 1, [currentQuestionIndex, questions.length]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      const quizTakerEmail = localStorage.getItem('quizTakerEmail');
      const completedData = localStorage.getItem(`quizCompleted_${quizTakerEmail}`);
      if (completedData) {
        const { score, total, answers } = JSON.parse(completedData);
        router.replace(`/quiz/results?score=${score}&total=${total}&answers=${encodeURIComponent(JSON.stringify(answers))}&stale=true`);
      }
    }
  }, [hydrated, router]);

   useEffect(() => {
    if ((isTimeUp || showExitAlert) && !isPending) {
        formRef.current?.requestSubmit();
    }
  }, [isTimeUp, showExitAlert, isPending]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setIsTimeUp(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    const preventRightClick = (e: MouseEvent) => e.preventDefault();
    const preventCopyPaste = (e: ClipboardEvent) => e.preventDefault();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && !isPending && !state) {
        setShowExitAlert(true);
      }
    };

    document.addEventListener('contextmenu', preventRightClick);
    document.addEventListener('copy', preventCopyPaste);
    document.addEventListener('paste', preventCopyPaste);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('contextmenu', preventRightClick);
      document.removeEventListener('copy', preventCopyPaste);
      document.removeEventListener('paste', preventCopyPaste);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isPending, state]);

  const progress = useMemo(() => ((currentQuestionIndex + 1) / questions.length) * 100, [currentQuestionIndex, questions.length]);
  
  const handleAnswerSelect = (optionIndex: number) => {
    if (isTimeUp || isPending) return;
    
    const newAnswers = { ...answers, [currentQuestion.id]: optionIndex };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (!isPending) {
      formRef.current?.requestSubmit();
    }
  }

  if (!hydrated) {
    return <QuizSkeleton />;
  }

  const formattedTime = `${Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, '0')}:${(timeLeft % 60).toString().padStart(2, '0')}`;

  const collectedAnswers = Object.entries(answers).map(([questionId, selectedOption]) => ({
    questionId: parseInt(questionId, 10),
    selectedOption,
  }));

  return (
    <>
       <AlertDialog open={(isTimeUp || showExitAlert || isPending) && !state}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
                {isTimeUp && "Time's Up!"}
                {showExitAlert && (
                  <div className='flex items-center gap-2'>
                    <ShieldAlert className="h-6 w-6 text-destructive" />
                    Rule Violation
                  </div>
                )}
                {!isTimeUp && !showExitAlert && 'Submitting Quiz'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isTimeUp && "Your time for the quiz has expired."}
              {showExitAlert && "You have switched tabs, which is not permitted during the quiz."}
              {!isTimeUp && !showExitAlert && "You've completed the quiz!"}
              {' '}Your answers are being submitted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
             <div className="flex items-center justify-center w-full">
                <LoaderCircle className="animate-spin mr-2" />
                Submitting...
             </div>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <CardTitle>Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
            <div className="flex items-center gap-2 text-lg font-medium text-destructive">
              <Clock className="h-5 w-5" />
              <span>{formattedTime}</span>
            </div>
          </div>
          <Progress value={progress} className="w-full" />
        </CardHeader>
        <form ref={formRef} action={formAction}>
          <input type="hidden" name="answers" value={JSON.stringify(collectedAnswers)} />
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <CardContent className="min-h-[350px]">
                <p className="text-xl font-semibold mb-6">{currentQuestion.question}</p>
                <RadioGroup
                  value={answers[currentQuestion.id]?.toString()}
                  onValueChange={(value) => handleAnswerSelect(parseInt(value))}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  disabled={isTimeUp || isPending || showExitAlert}
                >
                  {currentQuestion.options.map((option, index) => (
                    <div key={index}>
                       <RadioGroupItem value={index.toString()} id={`q${currentQuestion.id}-o${index}`} className="sr-only" />
                      <Label
                        htmlFor={`q${currentQuestion.id}-o${index}`}
                        className={`flex items-center p-4 rounded-lg border-2 transition-all cursor-pointer text-base h-full
                          ${answers[currentQuestion.id] === index ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}
                          ${isTimeUp || isPending || showExitAlert ? 'cursor-not-allowed opacity-60' : ''}`}
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </motion.div>
          </AnimatePresence>
        </form>
         <CardFooter className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0 || isPending || showExitAlert}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          {!isLastQuestion ? (
            <Button onClick={handleNext} disabled={isPending || showExitAlert}>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isPending || showExitAlert} className="bg-accent hover:bg-accent/90">
              {isPending ? <LoaderCircle className="animate-spin" /> : 'Submit'}
            </Button>
          )}
        </CardFooter>
      </Card>
    </>
  );
}
