import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function TutorialView() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">
          Welcome to the Java Playground!
        </CardTitle>
        <CardDescription>
          Learn Java by experimenting with code right here in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent className="prose prose-stone dark:prose-invert max-w-none">
        <p>
          This is an interactive Java tutorial. You can read the lessons, see
          code examples, and then modify and run the code yourself in the editor
          below.
        </p>
        <p>
          Let's start with the classic "Hello, World!" example. This is the
          simplest program you can write in Java. It just prints a message to
          the console.
        </p>
        <div className="rounded-md bg-secondary p-4 font-code text-sm">
          <pre className="!bg-transparent !p-0">
            <code>
              {`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`}
            </code>
          </pre>
        </div>
        <p>
          Try running the code in the editor below. Then, try changing the
          message inside the quotes and run it again to see your changes!
        </p>
      </CardContent>
    </Card>
  );
}
