import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="items-center text-center">
            <Logo className="w-20 h-20 mb-4 text-primary" />
            <CardTitle className="text-3xl font-bold tracking-tight">HTML Quiz Master</CardTitle>
            <CardDescription className="pt-2">
              Test your knowledge of fundamental HTML tags. <br />
              30 questions, 10 minutes. Are you ready?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/quiz" className="w-full">
              <Button size="lg" className="w-full text-lg h-12 bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>Built for a world-class quizzing experience.</p>
        </footer>
      </div>
    </main>
  );
}
