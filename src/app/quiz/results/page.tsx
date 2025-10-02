
'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Award, Home } from 'lucide-react';

function Results() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const scoreStr = searchParams.get('score');
  const totalStr = searchParams.get('total');
  const isStale = searchParams.get('stale');

  const score = scoreStr ? parseInt(scoreStr, 10) : 0;
  const total = totalStr ? parseInt(totalStr, 10) : 30;

  useEffect(() => {
    const storedEmail = localStorage.getItem('quizTakerEmail');
    if (storedEmail) {
      setEmail(storedEmail);
      // Only save to localStorage if it's a new result
      if (scoreStr !== null && totalStr !== null && !isStale) {
        localStorage.setItem(`quizCompleted_${storedEmail}`, JSON.stringify({ score, total }));
      }
    }
  }, [score, total, scoreStr, totalStr, isStale]);

  const percentage = useMemo(() => (total > 0 ? (score / total) * 100 : 0), [score, total]);

  const getFeedback = () => {
    if (percentage === 100) return { message: "Perfect Score! You're an HTML Master!", color: "bg-green-500" };
    if (percentage >= 80) return { message: "Excellent! You really know your stuff.", color: "bg-blue-500" };
    if (percentage >= 60) return { message: "Good job! A little more practice and you'll be an expert.", color: "bg-yellow-500" };
    return { message: "Keep trying! Practice makes perfect.", color: "bg-red-500" };
  };

  const feedback = getFeedback();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader>
          <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
            <Award className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl font-bold">Quiz Complete{email ? `, ${email}`: ''}!</CardTitle>
          {isStale && (
             <CardDescription className="pt-2 text-sm text-amber-600 dark:text-amber-400">
               You have already completed this quiz. Here are your previous results.
             </CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <p className="text-5xl font-bold tracking-tighter">{score}<span className="text-2xl text-muted-foreground">/{total}</span></p>
            <p className="text-lg font-medium text-muted-foreground">That's {percentage.toFixed(0)}%!</p>
          </div>
          <Badge className={`${feedback.color} text-white hover:${feedback.color}`}>{feedback.message}</Badge>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button size="lg" className="w-full" onClick={() => router.push('/')}>
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}


export default function ResultsPage() {
    return (
        <Suspense fallback={<div>Loading results...</div>}>
            <Results />
        </Suspense>
    )
}
