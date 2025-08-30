'use client';

import { useState } from 'react';
import { Topic, QuizQuestion } from '@/lib/topics';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

interface QuizViewProps {
  topic: Topic;
  onComplete: (topicTitle: string) => void;
  isCompleted: boolean;
}

type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

export function QuizView({ topic, onComplete, isCompleted }: QuizViewProps) {
  const [answers, setAnswers] = useState<(string | null)[]>(
    Array(topic.quiz.length).fill(null)
  );
  // Initialize submitted state based on isCompleted to avoid showing results prematurely
  const [submitted, setSubmitted] = useState(isCompleted);
  
  const handleAnswerChange = (questionIndex: number, selectedOption: string) => {
    if (submitted) return;
    const newAnswers = [...answers];
    newAnswers[questionIndex] = selectedOption;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const allCorrect = topic.quiz.every(
      (q, i) => answers[i] === q.correctAnswer
    );
    if (allCorrect) {
      onComplete(topic.title);
    }
  };

  const handleRetry = () => {
    setAnswers(Array(topic.quiz.length).fill(null));
    setSubmitted(false);
  }

  const allQuestionsAnswered = answers.every((answer) => answer !== null);
  const score = topic.quiz.reduce((acc, q, i) => {
    return acc + (answers[i] === q.correctAnswer ? 1 : 0);
  }, 0);

  if (isCompleted && !submitted) {
     // This state occurs when a user retries a completed quiz.
     // By setting submitted to false, it lets them take the quiz again.
     // The logic below will handle the rest.
  } else if (isCompleted) {
     return (
        <Card>
            <CardHeader>
                <CardTitle>Quiz: {topic.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <Alert variant="default" className="border-green-500/50 text-green-900 dark:text-green-200 dark:border-green-500/50 [&>svg]:text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle className="text-green-800 dark:text-green-300">Congratulations!</AlertTitle>
                    <AlertDescription>
                        You have already passed this quiz.
                    </AlertDescription>
                </Alert>
                 <Button onClick={handleRetry} className="mt-4">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Again
                </Button>
            </CardContent>
        </Card>
     )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quiz: {topic.title}</CardTitle>
        <CardDescription>Test your knowledge to mark this topic as complete.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {topic.quiz.map((q, qIndex) => (
          <div key={qIndex}>
            <p className="font-medium mb-2">{qIndex + 1}. {q.question}</p>
            <RadioGroup
              value={answers[qIndex] || ''}
              onValueChange={(value) => handleAnswerChange(qIndex, value)}
              disabled={submitted}
            >
              {q.options.map((option, oIndex) => {
                const isCorrect = option === q.correctAnswer;
                const isSelected = answers[qIndex] === option;
                let state: 'correct' | 'incorrect' | 'default' = 'default';
                
                if(submitted) {
                    if (isCorrect) state = 'correct';
                    else if (isSelected && !isCorrect) state = 'incorrect';
                }

                return (
                  <div key={oIndex} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`q${qIndex}o${oIndex}`} />
                    <Label
                      htmlFor={`q${qIndex}o${oIndex}`}
                      className={`cursor-pointer ${
                        state === 'correct' ? 'text-green-600' : ''
                      } ${
                        state === 'incorrect' ? 'text-red-600' : ''
                      }`}
                    >
                      {option}
                      {submitted && state === 'correct' && <CheckCircle className="inline ml-2 h-4 w-4" />}
                      {submitted && state === 'incorrect' && <XCircle className="inline ml-2 h-4 w-4" />}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
        ))}
        
        {submitted ? (
            <div className="space-y-4">
                <Alert variant={score === topic.quiz.length ? "default" : "destructive"} className={score === topic.quiz.length ? 'border-green-500/50' : ''}>
                     {score === topic.quiz.length ? <CheckCircle className="h-4 w-4 text-green-600" /> : <XCircle className="h-4 w-4" />}
                    <AlertTitle>
                        {score === topic.quiz.length ? "Quiz Passed!" : "Quiz Failed"}
                    </AlertTitle>
                    <AlertDescription>
                        You scored {score} out of {topic.quiz.length}.
                         {score < topic.quiz.length && " Please try again to mark the topic as complete."}
                    </AlertDescription>
                </Alert>
                <Button onClick={handleRetry}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retry Quiz
                </Button>
            </div>
        ) : (
            <Button onClick={handleSubmit} disabled={!allQuestionsAnswered}>
                Submit Answers
            </Button>
        )}
      </CardContent>
    </Card>
  );
}
