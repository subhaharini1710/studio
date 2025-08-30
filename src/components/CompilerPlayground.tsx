'use client';

import { useState } from 'react';
import { runJavaCode } from '@/app/actions';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, Play, Terminal, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const defaultCode = `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Offline Java World!");
        // Try introducing an error, like removing a semicolon, to see the AI explanation.
    }
}`;

type RunResult = {
  output?: string;
  error?: string;
  explanation?: string;
};

export function CompilerPlayground() {
  const [code, setCode] = useState(defaultCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRunCode = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const res = await runJavaCode(code);
      setResult(res);
    } catch (e: any) {
      setResult({
        error: 'An unexpected error occurred. Please try again.',
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Code Editor</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter your Java code here"
            className="h-64 w-full font-code text-sm bg-white dark:bg-card"
            aria-label="Java code editor"
          />
          <Button
            onClick={handleRunCode}
            disabled={isLoading}
            className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}
            Run Code
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Output</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full rounded-md bg-secondary p-4 font-code text-sm min-h-[100px]">
            {isLoading && (
              <div className="flex items-center text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Compiling and running...
              </div>
            )}
            {!isLoading && !result && (
              <p className="text-muted-foreground">
                Click 'Run Code' to see the output.
              </p>
            )}
            {result?.output && (
              <pre className="whitespace-pre-wrap text-green-600 dark:text-green-400">
                {result.output}
              </pre>
            )}
            {result?.error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Compiler Error</AlertTitle>
                <AlertDescription>
                  <pre className="whitespace-pre-wrap font-code">
                    {result.error}
                  </pre>
                </AlertDescription>
              </Alert>
            )}
            {result?.explanation && (
              <Alert className="mt-4 border-blue-500/50 text-blue-900 dark:text-blue-200 dark:border-blue-500/50 [&>svg]:text-blue-600">
                <Lightbulb className="h-4 w-4" />
                <AlertTitle className="text-blue-800 dark:text-blue-300">
                  AI Explanation
                </AlertTitle>
                <AlertDescription className="prose prose-sm dark:prose-invert">
                  {result.explanation}
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
