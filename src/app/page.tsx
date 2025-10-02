
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons';
import { ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Simple email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Home() {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const handleStartQuiz = () => {
    if (!emailRegex.test(email)) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please enter a valid email address.',
      });
      return;
    }
    // Clear previous quiz data for a new user
    localStorage.removeItem('quizCompleted');
    localStorage.setItem('quizTakerEmail', email);
    router.push('/precautions');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="items-center text-center">
            <Logo className="w-20 h-20 mb-4 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tight">HTML Quiz Challenge</CardTitle>
            <CardDescription className="pt-2">
              Test your knowledge of fundamental HTML tags. <br />
              30 questions, 30 minutes. Are you ready?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Enter Your Email ID</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="e.g. jane.doe@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyUp={(e) => e.key === 'Enter' && handleStartQuiz()}
                  className="text-base"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              size="lg"
              className="w-full text-lg h-12 bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={handleStartQuiz}
            >
              Start Quiz
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </CardFooter>
        </Card>
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>Built for a world-class quizzing experience.</p>
        </footer>
      </div>
    </main>
  );
}
