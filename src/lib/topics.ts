export interface Topic {
  title: string;
  description: string;
  content: string;
  exampleCode: string;
}

export const topics: Topic[] = [
  {
    title: 'Introduction',
    description: 'Learn the basics of Java by starting with a "Hello, World!" program.',
    content: `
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
      <p>
        In Java, every application begins with a class definition. Here, our class is named <code>Main</code>.
        The <code>main</code> method is a special method that serves as the entry point for the program.
        <code>System.out.println()</code> is used to print text to the console.
      </p>
    `,
    exampleCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  },
  {
    title: 'Variables & Data Types',
    description: 'Understand how to store and manage data using variables and different data types.',
    content: `
      <p>
        Variables are containers for storing data values. In Java, there are different types of variables, for example:
      </p>
      <ul>
        <li><code>String</code> - stores text, such as "Hello". String values are surrounded by double quotes.</li>
        <li><code>int</code> - stores integers (whole numbers), without decimals, such as 123 or -123.</li>
        <li><code>double</code> - stores floating-point numbers, with decimals, such as 19.99 or -19.99.</li>
        <li><code>char</code> - stores single characters, such as 'a' or 'B'. Char values are surrounded by single quotes.</li>
        <li><code>boolean</code> - stores values with two states: true or false.</li>
      </ul>
      <p>
        To create a variable, you must specify the type and assign it a value.
      </p>
    `,
    exampleCode: `public class Main {
    public static void main(String[] args) {
        // Create variables of different types
        String name = "Java";
        int version = 21;
        double learningHours = 2.5;
        char grade = 'A';
        boolean isFun = true;

        System.out.println("Studying: " + name);
        System.out.println("Current Version: " + version);
        System.out.println("Hours spent: " + learningHours);
        System.out.println("My grade: " + grade);
        System.out.println("Is it fun? " + isFun);
    }
}`,
  },
  {
    title: 'Loops',
    description: 'Learn how to execute a block of code repeatedly using loops.',
    content: `
      <p>
        Loops can execute a block of code as long as a specified condition is reached.
        Loops are handy because they save time, reduce errors, and they make code more readable.
      </p>
      <h4>For Loop</h4>
      <p>
        A <code>for</code> loop is used when you know exactly how many times you want to loop through a block of code.
      </p>
      <h4>While Loop</h4>
      <p>
        A <code>while</code> loop iterates through a block of code as long as a specified condition is true.
      </p>
    `,
    exampleCode: `public class Main {
    public static void main(String[] args) {
        System.out.println("Using a for loop:");
        // This for loop will print numbers from 0 to 4
        for (int i = 0; i < 5; i++) {
            System.out.println("i = " + i);
        }

        System.out.println("\\nUsing a while loop:");
        int count = 0;
        // This while loop will do the same thing
        while (count < 5) {
            System.out.println("count = " + count);
            count++; // Don't forget to increment, or the loop will run forever!
        }
    }
}`,
  },
  {
    title: 'Methods',
    description: 'Learn to create and use methods to organize your code into reusable blocks.',
    content: `
      <p>
        A method is a block of code which only runs when it is called.
        You can pass data, known as parameters, into a method.
        Methods are used to perform certain actions, and they are also known as functions.
      </p>
      <p>
        Why use methods? To reuse code: define the code once, and use it many times.
        You declare a method by specifying the method name, a return type, and any parameters.
      </p>
    `,
    exampleCode: `public class Main {

    // This is a method named 'greet' that takes one String parameter
    static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }

    // This method calculates the sum of two integers and returns the result
    static int add(int x, int y) {
        return x + y;
    }

    public static void main(String[] args) {
        // Call the greet method
        greet("Alice");
        greet("Bob");

        // Call the add method and store the result
        int sum = add(5, 10);
        System.out.println("The sum is: " + sum);
    }
}`,
  },
  {
    title: 'OOP',
    description: 'Explore the core principles of Object-Oriented Programming (OOP) in Java.',
    content: `
      <p>
        Object-Oriented Programming (OOP) is about creating objects that contain both data and methods.
        The two main components of OOP are classes and objects.
      </p>
      <ul>
        <li><strong>Class:</strong> A blueprint for creating objects. For example, a <code>Car</code> class can define properties like color and methods like <code>drive()</code>.</li>
        <li><strong>Object:</strong> An instance of a class. You can create multiple objects from a single class, like <code>blueCar</code> or <code>redCar</code>.</li>
      </ul>
      <p>
        This example shows a simple <code>Dog</code> class with a method <code>bark()</code>. In the <code>main</code> method, we create an instance of the <code>Dog</code> class (an object) and call its method.
      </p>
    `,
    exampleCode: `// Define a class named 'Dog'
class Dog {
    String name;

    // This is the constructor
    public Dog(String dogName) {
        name = dogName;
        System.out.println(name + " has been born!");
    }

    public void bark() {
        System.out.println(name + " says: Woof! Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        // Create an object (an instance) of the Dog class
        Dog myDog = new Dog("Buddy");
        Dog anotherDog = new Dog("Lucy");

        // Call the bark method on the objects
        myDog.bark();
        anotherDog.bark();
    }
}`,
  },
];
