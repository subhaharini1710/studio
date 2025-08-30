import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { Github } from 'lucide-react';
import { Progress } from './ui/progress';

interface AppHeaderProps {
  progress: number;
}

export function AppHeader({ progress }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex flex-1 items-center gap-4">
        <h1 className="text-lg font-semibold md:text-xl">
          Java Compiler Playground
        </h1>
        <div className="flex w-full max-w-xs items-center gap-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap">Your Progress</span>
          <Progress value={progress} className="w-full" />
          <span className="text-sm font-semibold">{Math.round(progress)}%</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" asChild>
          <a href="https://github.com/firebase/genkit/tree/main/studio/samples/java-compiler" target="_blank">
            <Github className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </a>
        </Button>
      </div>
    </header>
  );
}
