export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Topic {
  title: string;
  description: string;
  content: string;
  exampleCode: string;
  quiz: QuizQuestion[];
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
    quiz: [
      {
        question: "What is the entry point of a Java program?",
        options: ["run()", "start()", "main()", "execute()"],
        correctAnswer: "main()",
      },
      {
        question: "Which keyword is used to define a class in Java?",
        options: ["class", "void", "public", "static"],
        correctAnswer: "class",
      }
    ]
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
    quiz: [
      {
        question: "Which data type is used to store whole numbers?",
        options: ["String", "double", "int", "char"],
        correctAnswer: "int",
      },
      {
        question: "How do you store a single character like 'A'?",
        options: ["String", "char", "character", "int"],
        correctAnswer: "char",
      }
    ]
  },
  {
    title: 'Conditionals',
    description: 'Learn to control the flow of your program with if-else statements.',
    content: `
      <p>
        Conditional statements are used to perform different actions based on different conditions.
        Java supports the usual logical conditions from mathematics:
      </p>
      <ul>
        <li>Less than: <code>a < b</code></li>
        <li>Less than or equal to: <code>a <= b</code></li>
        <li>Greater than: <code>a > b</code></li>
        <li>Greater than or equal to: <code>a >= b</code></li>
        <li>Equal to <code>a == b</code></li>
        <li>Not Equal to: <code>a != b</code></li>
      </ul>
      <p>
        You can use these conditions to perform different actions for different decisions. Java has the following conditional statements:
      </p>
      <ul>
        <li>Use <code>if</code> to specify a block of code to be executed, if a specified condition is true.</li>
        <li>Use <code>else</code> to specify a block of code to be executed, if the same condition is false.</li>
        <li>Use <code>else if</code> to specify a new condition to test, if the first condition is false.</li>
        <li>Use <code>switch</code> to specify many alternative blocks of code to be executed.</li>
      </ul>
    `,
    exampleCode: `public class Main {
    public static void main(String[] args) {
        int time = 20;
        if (time < 18) {
            System.out.println("Good day.");
        } else {
            System.out.println("Good evening.");
        }
        
        int number = 0;
        if (number > 0) {
            System.out.println("The number is positive.");
        } else if (number < 0) {
            System.out.println("The number is negative.");
        } else {
            System.out.println("The number is zero.");
        }
    }
}`,
    quiz: [
        {
            question: "Which statement is used to execute a block of code if a condition is true?",
            options: ["if", "else", "while", "for"],
            correctAnswer: "if",
        },
        {
            question: "What is the correct operator for 'not equal to'?",
            options: ["<>", "!=", "==", "><"],
            correctAnswer: "!=",
        }
    ]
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
    quiz: [
        {
            question: "Which loop is best when you know the exact number of iterations?",
            options: ["while", "for", "do-while", "if"],
            correctAnswer: "for",
        },
        {
            question: "What happens if you forget to increment the counter in a while loop?",
            options: ["The loop runs once", "The code doesn't compile", "It creates an infinite loop", "The loop is skipped"],
            correctAnswer: "It creates an infinite loop",
        }
    ]
  },
  {
    title: 'Arrays',
    description: 'Discover how to store and manage collections of data using arrays.',
    content: `
      <p>
        Arrays are used to store multiple values of the same type in a single variable.
        This is useful for organizing and processing collections of data.
      </p>
      <p>
        To declare an array, define the variable type with square brackets: <code>String[] cars;</code>
        You can then initialize it with values. Array elements are accessed by their index number, starting from 0.
      </p>
    `,
    exampleCode: `public class Main {
    public static void main(String[] args) {
        // Declare and initialize an array of strings
        String[] cars = {"Volvo", "BMW", "Ford", "Mazda"};
        
        // Access an element
        System.out.println("The second car is: " + cars[1]);

        // Change an element
        cars[0] = "Opel";
        System.out.println("The first car is now: " + cars[0]);

        // Loop through an array
        System.out.println("\\nAll cars:");
        for (int i = 0; i < cars.length; i++) {
            System.out.println(cars[i]);
        }
    }
}`,
    quiz: [
        {
            question: "What is the index of the first element in a Java array?",
            options: ["1", "0", "-1", "first"],
            correctAnswer: "0",
        },
        {
            question: "How do you get the number of elements in an array named 'myArray'?",
            options: ["myArray.size()", "myArray.length()", "myArray.length", "myArray.count"],
            correctAnswer: "myArray.length",
        }
    ]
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
    quiz: [
        {
            question: "What is the main benefit of using methods?",
            options: ["Faster code", "Code reuse", "Less memory usage", "Simpler syntax"],
            correctAnswer: "Code reuse",
        },
        {
            question: "What keyword is used to return a value from a method?",
            options: ["return", "get", "void", "send"],
            correctAnswer: "return",
        }
    ]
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
    quiz: [
        {
            question: "What is a blueprint for creating objects in Java?",
            options: ["Object", "Method", "Class", "Variable"],
            correctAnswer: "Class",
        },
        {
            question: "What is an instance of a class called?",
            options: ["Object", "Blueprint", "Method", "Instance"],
            correctAnswer: "Object",
        }
    ]
  },
  {
    title: 'Inheritance',
    description: 'Understand how classes can inherit properties and methods from other classes.',
    content: `
      <p>
        In Java, it is possible to inherit attributes and methods from one class to another. We group the "inheritance concept" into two categories:
      </p>
      <ul>
        <li><strong>Subclass (child)</strong> - the class that inherits from another class.</li>
        <li><strong>Superclass (parent)</strong> - the class being inherited from.</li>
      </ul>
      <p>
        To inherit from a class, use the <code>extends</code> keyword. In the example below, the <code>Car</code> class inherits from the <code>Vehicle</code> class.
      </p>
    `,
    exampleCode: `// Superclass
class Vehicle {
    protected String brand = "Ford";
    public void honk() {
        System.out.println("Tuut, tuut!");
    }
}

// Subclass
class Car extends Vehicle {
    private String modelName = "Mustang";
    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.honk();
        System.out.println(myCar.brand + " " + myCar.modelName);
    }
}`,
    quiz: [
        {
            question: "Which keyword is used for inheritance in Java?",
            options: ["inherits", "extends", "implements", "uses"],
            correctAnswer: "extends",
        },
        {
            question: "What is the class that is being inherited from called?",
            options: ["Subclass", "Child class", "Superclass", "Derived class"],
            correctAnswer: "Superclass",
        }
    ]
  },
  {
    title: 'Polymorphism',
    description: 'Learn how objects can take on many forms with polymorphism.',
    content: `
      <p>
        Polymorphism means "many forms", and it occurs when we have many classes that are related to each other by inheritance.
      </p>
      <p>
        Inheritance lets us inherit attributes and methods from another class. Polymorphism uses those methods to perform different tasks. This allows us to perform a single action in different ways.
      </p>
      <p>For example, think of a superclass called <code>Animal</code> that has a method called <code>animalSound()</code>. Subclasses of Animals could be Pigs, Cats, Dogs, Birds - And they also have their own implementation of an animal sound (the pig oinks, and the cat meows, etc.).</p>
    `,
    exampleCode: `class Animal {
  public void animalSound() {
    System.out.println("The animal makes a sound");
  }
}

class Pig extends Animal {
  public void animalSound() {
    System.out.println("The pig says: wee wee");
  }
}

class Dog extends Animal {
  public void animalSound() {
    System.out.println("The dog says: bow wow");
  }
}

public class Main {
    public static void main(String[] args) {
        Animal myAnimal = new Animal();
        Animal myPig = new Pig();
        Animal myDog = new Dog();
        
        myAnimal.animalSound();
        myPig.animalSound();
        myDog.animalSound();
    }
}`,
    quiz: [
        {
            question: "What does Polymorphism mean?",
            options: ["One form", "Many forms", "No forms", "New form"],
            correctAnswer: "Many forms",
        },
        {
            question: "Polymorphism is closely related to which other OOP concept?",
            options: ["Encapsulation", "Abstraction", "Inheritance", "Methods"],
            correctAnswer: "Inheritance",
        }
    ]
  },
  {
    title: 'Exception Handling',
    description: 'Learn how to handle runtime errors gracefully with try-catch blocks.',
    content: `
      <p>
        When executing Java code, different errors can occur: coding errors made by the programmer, errors due to wrong input, or other unforeseeable things.
      </p>
      <p>
        When an error occurs, Java will normally stop and generate an error message. The technical term for this is: Java will throw an <strong>exception</strong> (throw an error).
      </p>
      <p>
        Java's exception handling is managed via five keywords: <code>try</code>, <code>catch</code>, <code>throw</code>, <code>throws</code>, and <code>finally</code>. The <code>try...catch</code> block is used to handle exceptions.
      </p>
      <ul>
        <li>The <code>try</code> statement allows you to define a block of code to be tested for errors while it is being executed.</li>
        <li>The <code>catch</code> statement allows you to define a block of code to be executed, if an error occurs in the try block.</li>
      </ul>
    `,
    exampleCode: `public class Main {
    public static void main(String[] args) {
        try {
            int[] myNumbers = {1, 2, 3};
            System.out.println(myNumbers[10]); // This will cause an error
        } catch (Exception e) {
            System.out.println("Something went wrong.");
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("The 'try catch' is finished.");
        }
    }
}`,
    quiz: [
        {
            question: "Which block is used to test code for errors?",
            options: ["catch", "finally", "try", "throw"],
            correctAnswer: "try",
        },
        {
            question: "Which block is executed if an error occurs in the try block?",
            options: ["catch", "finally", "error", "except"],
            correctAnswer: "catch",
        }
    ]
  },
];
