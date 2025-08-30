import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Topic } from '@/lib/topics';

interface TutorialViewProps {
  topic: Topic;
}

export function TutorialView({ topic }: TutorialViewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">
          {topic.title}
        </CardTitle>
        <CardDescription>
          {topic.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="prose prose-stone dark:prose-invert max-w-none">
        <div dangerouslySetInnerHTML={{ __html: topic.content }} />
        
        <h4>Example Code:</h4>
        <div className="rounded-md bg-secondary p-4 font-code text-sm">
          <pre className="!bg-transparent !p-0">
            <code>
              {topic.exampleCode}
            </code>
          </pre>
        </div>
        <p>
          Try running the code in the editor below. Then, try changing it
          and run it again to see what happens!
        </p>
      </CardContent>
    </Card>
  );
}
