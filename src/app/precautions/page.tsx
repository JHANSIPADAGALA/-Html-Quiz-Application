
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, ListChecks, ShieldCheck } from 'lucide-react';

export default function PrecautionsPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  useEffect(() => {
    const storedEmail = localStorage.getItem('quizTakerEmail');
    if (!storedEmail) {
      router.replace('/');
    } else {
      setEmail(storedEmail);
    }
  }, [router]);

  if (!email) {
    return null; // Or a loading spinner
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <AlertTriangle className="h-12 w-12 text-destructive" />
          </div>
          <CardTitle className="text-center text-2xl font-bold">Quiz Precautions</CardTitle>
          <CardDescription className="text-center pt-2">
            Welcome, {email}! Please read the following instructions carefully before you begin.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-left">
          <div className="flex items-start gap-4 p-4 rounded-md border bg-card">
            <ListChecks className="h-6 w-6 mt-1 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold">Quiz Rules</h3>
              <ul className="list-disc list-inside text-muted-foreground mt-1 text-sm space-y-1">
                <li>The quiz consists of 30 multiple-choice questions.</li>
                <li>You will have 30 minutes to complete the quiz.</li>
                <li>Once you start, the timer cannot be paused.</li>
              </ul>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-md border bg-card">
            <ShieldCheck className="h-6 w-6 mt-1 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold">Academic Integrity</h3>
              <ul className="list-disc list-inside text-muted-foreground mt-1 text-sm space-y-1">
                <li>Do not use any external resources (e.g., internet, notes).</li>
                <li>Do not copy, paste, or take screenshots of the questions.</li>
                <li>Right-clicking and copy/paste actions are disabled during the quiz.</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-center text-muted-foreground pt-2">
            By proceeding, you agree to abide by these rules. Good luck!
          </p>
        </CardContent>
        <div className="p-6 pt-0">
          <Link href="/quiz">
            <Button size="lg" className="w-full text-lg">
              I Understand, Continue to Quiz
            </Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}
