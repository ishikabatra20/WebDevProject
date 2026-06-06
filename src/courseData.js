import {
  Binary,
  BookOpen,
  Brain,
  Braces,
  Calculator,
  CheckCircle2,
  Code2,
  GitBranch,
  History,
  Lock,
  Repeat2,
  Shield,
  Sparkles,
  Type,
  Variable,
} from "lucide-react";

const lesson = (id, title, moduleId, options = {}) => ({
  id,
  title,
  moduleId,

  minutes: options.minutes ?? 6,
  difficulty: options.difficulty ?? "Beginner",

  overview: options.overview ?? "",
  analogy: options.analogy ?? "",

  commonMistakes: options.commonMistakes ?? [],
  bestPractices: options.bestPractices ?? [],
  practice: options.practice ?? [],
  interviewQuestions: options.interviewQuestions ?? [],
  summary: options.summary ?? "",

  code: options.code ?? "",
  output: options.output ?? "",

  challenge: options.challenge ?? "Complete the lesson exercise.",

  quiz: options.quiz ?? {
    question: `What is the best beginner mindset for ${title}?`,
    options: [
      "Understand the idea first",
      "Memorize syntax only",
      "Skip examples",
    ],
    answer: "Understand the idea first",
  },

 visual: options.visual ?? "",
 visualExplanation: options.visualExplanation ?? "",
});

export const modules = [
  {
    id: "foundations",
    title: "JavaScript Foundations",
    icon: History,

    lessons: [


       lesson("history", "History of JavaScript", "foundations", {
        overview: `
In the early 1990s, websites were completely static. They could show text and images, but they could not react to user actions. Netscape wanted websites to become interactive and needed a lightweight language that could run directly inside the browser. Brendan Eich created JavaScript in just 10 days in 1995, and it has since evolved to power websites, servers, mobile apps, desktop apps, and even smart devices.
        `,
        analogy: `
Think of old websites like a printed newspaper - you could read information but could not interact with it. JavaScript transformed websites into interactive applications where users can click buttons, submit forms, watch videos, chat with others, and receive instant feedback.
        `,
      
visual: "timeline",

visualExplanation: `
1990 → Static Websites

1995 → Brendan Eich Creates JavaScript

2000s → Dynamic Websites

Today → Web Apps, Mobile Apps, Servers, IoT
`,
quiz: {
    question: "Who created JavaScript?",
    options: ["James Gosling", "Brendan Eich", "Guido van Rossum", "Dennis Ritchie"],
    answer: "Brendan Eich"
  },
        commonMistakes: [
          "Assuming JavaScript was always a powerful language",
          "Confusing JavaScript with Java",
          "Not understanding the security constraints that shaped JavaScript's design"
        ],
        bestPractices: [
          "Understand JavaScript's humble beginnings to appreciate its evolution",
          "Recognize that JavaScript was designed for browser security from day one",
          "Appreciate how constraints led to innovation in the language"
        ],
        practice: [
          "Research three major milestones in JavaScript's evolution",
          "Compare static websites from the 1990s with modern web applications",
          "Identify three ways JavaScript has expanded beyond the browser"
        ],
        interviewQuestions: [
          "Why was JavaScript created when other languages already existed?",
          "How did browser security concerns influence JavaScript's design?",
          "What were the key factors in JavaScript's widespread adoption?"
        ],
        summary: `
JavaScript was created by Brendan Eich in 1995 to make websites interactive and is now one of the most popular programming languages.
`
,        code: `const yearCreated = 1995;
const creator = "Brendan Eich";
console.log(\`JavaScript was created in \${yearCreated} by \${creator}\`);`,
        output: "JavaScript was created in 1995 by Brendan Eich",
        challenge: "Create a timeline showing 5 key events in JavaScript's history with brief descriptions."
      }),

      lesson("why-js-exists", "Why JavaScript Exists", "foundations", {
        overview: `
JavaScript was created specifically for the web environment. While languages like C++, Java, and Python existed, browsers needed something lightweight, secure, and beginner-friendly that could run directly inside the browser without heavy dependencies or security risks.
        `,
        analogy: `
Using Java for simple web interactions was like starting a huge truck to deliver a single letter. JavaScript was designed to be the lightweight scooter that gets the job done quickly and efficiently.
        `,
        commonMistakes: [
          "Thinking JavaScript is just a simplified version of Java",
          "Believing any language could have served the same purpose",
          "Underestimating the importance of security in browser-based execution"
        ],
        bestPractices: [
          "Recognize JavaScript's unique position in web development",
          "Understand the trade-offs that make JavaScript suitable for browsers",
          "Appreciate how constraints can lead to elegant solutions"
        ],
        practice: [
          "List three advantages JavaScript has over Java for browser-based tasks",
          "Explain why C++ wasn't suitable for browser scripting",
          "Compare the resource requirements of Java vs JavaScript applications"
        ],
        interviewQuestions: [
          "What unique problems did JavaScript solve for web development?",
          "Why couldn't existing languages like Java replace JavaScript?",
          "How does JavaScript's design reflect its browser-based origins?"
        ],
        summary: "JavaScript exists because browsers needed a lightweight, secure language specifically designed for web interactions, not because other languages were inadequate for their intended purposes.",
        visual: "browser",
        code: `console.log("Hello World");`,
        output: "Hello World",
        challenge: "Write a paragraph explaining why JavaScript was necessary despite other languages existing."
      }),

      // Additional lessons would follow the same pattern...
      lesson("netscape-story", "Netscape Story", "foundations", {
        overview: `
In the mid-1990s, Netscape Navigator dominated the browser market. Partnering with Sun Microsystems, Netscape aimed to challenge Microsoft's dominance by enabling applications to run inside browsers. While Java was suitable for complex applications, it was too heavy for simple page interactions, leading to JavaScript's creation as a lightweight alternative.
        `,
        analogy: `
Think of Java as a construction crane - powerful but cumbersome. JavaScript was the small toolbox that developers could use everywhere on a page for quick, everyday tasks.
        `,
        commonMistakes: [
          "Confusing Netscape's role with other browser companies",
          "Thinking JavaScript was always intended to be a full application language",
          "Underestimating the competitive dynamics that drove JavaScript's creation"
        ],
        bestPractices: [
          "Understand the business context behind technology decisions",
          "Recognize how competition drives innovation",
          "Appreciate incremental improvement in technology evolution"
        ],
        practice: [
          "Research Netscape's market position in the 1990s",
          "Compare Netscape Navigator with modern browsers",
          "Analyze how business competition influences technology development"
        ],
        interviewQuestions: [
          "What role did Netscape play in JavaScript's creation?",
          "How did the competition with Microsoft influence JavaScript?",
          "Why did Netscape choose to create a new language rather than extend Java?"
        ],
        summary: "Netscape created JavaScript as part of a strategic effort to make the web more interactive and competitive, with Java handling complex applications while JavaScript managed lightweight interactions.",
        visual: "browser",
        code: `const browser = "Netscape";
const language = "JavaScript";
console.log(\`\${browser} introduced \${language}\`);`,
        output: "Netscape introduced JavaScript",
        challenge: "Create a short presentation about Netscape's contribution to web development."
      }),

      lesson("browser-evolution", "Browser Evolution", "foundations", {
        overview: `
Early browsers were simple document viewers whose main purpose was displaying text and images.

As the internet evolved, users wanted videos, games, animations, storage, notifications and real-time communication.

Modern browsers became complete application platforms.

Today's browsers contain JavaScript engines, rendering engines, graphics APIs, networking systems, storage mechanisms and security layers.

Many applications that once required installation can now run directly inside a browser.
`,
        analogy: `
Think of early browsers as simple calculators.

Modern browsers are more like smartphones that can run powerful applications.
`,
        visual: "browser",
      }),

      lesson("java-vs-javascript", "Java vs JavaScript", "foundations", {
        overview: `
Many beginners think Java and JavaScript are the same language because their names sound similar.

In reality they are completely different technologies.

Java is commonly used for enterprise applications, Android development and backend systems.

JavaScript is mainly used to make websites interactive and dynamic.

The name JavaScript was chosen largely for marketing reasons when Java was very popular.

A famous joke says: Java and JavaScript are as related as Car and Carpet.
`,
        analogy: `
Imagine two people having similar names.

Their names may sound related but they can have completely different careers and personalities.
`,
        visual: "comparison",
      }),

      lesson("why-not-cpp", "Why Not C++", "foundations", {
        overview: `
Many people ask why browsers did not simply use C++.

The answer is security, complexity and performance.

C++ can directly access memory, files and operating system resources.

If browsers executed raw C++ code from websites, malicious websites could delete files, install malware or crash computers.

Computers in 1995 also had very limited RAM and storage.

Browsers needed something lightweight, safe and beginner-friendly.

JavaScript solved these problems through a controlled execution environment.
`,
        analogy: `
Giving websites raw C++ access would be like giving every stranger the master key to your house.

JavaScript only gives limited access inside the browser.
`,
        visual: "security",
      }),

      lesson("security-challenges", "Security Challenges", "foundations", {
        overview: `
One reason JavaScript became successful is its security model.

JavaScript runs inside a sandbox.

A sandbox is a restricted environment that prevents websites from freely accessing your computer.

Without sandboxing, websites could read personal files, install software or execute dangerous system commands.

Modern browsers carefully control what JavaScript can and cannot do.
`,
        analogy: `
Think of a playground sandbox.

Children can play freely inside it but cannot suddenly run into dangerous areas.

JavaScript gets freedom inside the browser while remaining restricted from sensitive system resources.
`,
        visual: "security",
      }),

      lesson("garbage-collection", "Garbage Collection", "foundations", {
        overview: `
Programs constantly create data in memory.

When data is no longer needed, memory should be freed so it can be reused.

Languages like C++ often require developers to manually manage memory.

JavaScript uses automatic garbage collection.

The JavaScript engine automatically finds data that is no longer reachable and removes it from memory.

This reduces programming mistakes and allows developers to focus on solving problems instead of managing memory.
`,
        analogy: `
Imagine a cleaning robot in your room.

Whenever you throw away something and no longer need it, the robot automatically removes it.

Garbage collection works similarly for memory management.
`,
        visual: "memory",
      }),

    ],
  },
  {
    id: "variables",
    title: "Variables & Data Types",
    icon: Variable,

    lessons: [
      lesson("variables-intro", "Variables Introduction", "variables", {
        overview: `
A computer's memory is nothing but billions of tiny storage locations.

Whenever we want to store information such as a name, age, score, or email, we need a way to give that memory location a meaningful name.

That is exactly what a variable is.

A variable is a named container used to store data so that we can access and reuse it later.

Instead of writing the same value everywhere, we store it once in a variable and use the variable name whenever needed.

JavaScript is dynamically typed, which means a variable can hold different types of values at different times.
`,
        analogy: `
Think of a variable as a labeled storage box.

The label helps you find the value later.

Instead of remembering where the value is stored inside the computer's memory, you simply use the variable's name.
`,
        visual: "variable",
        code: `let age = 20;
age = 21;

console.log(age);`,
        output: "21",
        challenge:
          "Create variables for your name, age, and favorite programming language and print them.",
        quiz: {
          question: "What is the main purpose of a variable?",
          options: [
            "Store data",
            "Style websites",
            "Create servers",
            "Speed up internet",
          ],
          answer: "Store data",
        },
      }),

      lesson("var", "var", "variables", {
        overview: `
Before ES6, JavaScript developers used var to create variables.

The biggest problem with var is that it is function-scoped instead of block-scoped.

A variable declared inside an if block can still be accessed outside that block.

This behavior often caused bugs in large applications.

Because of these issues, modern JavaScript rarely uses var.
`,
        analogy: `
Imagine keeping all your clothes in one huge room.

Everything is accessible from everywhere, making it easy to accidentally use the wrong thing.

That is similar to how var behaves.
`,
        visual: "scope",
        code: `if(true){
  var score = 10;
}

console.log(score);`,
        output: "10",
      }),

      lesson("let", "let", "variables", {
        overview: `
let was introduced in ES6 to solve many problems caused by var.

Variables declared with let are block-scoped.

They can be reassigned whenever needed, but they cannot be redeclared within the same scope.

Whenever you expect a value to change later, let is usually the correct choice.
`,
        analogy: `
Think of let as a whiteboard.

You can erase old content and write new content whenever required.
`,
        visual: "variable",
        code: `let level = "Beginner";

level = "Intermediate";

console.log(level);`,
        output: "Intermediate",
      }),

      lesson("const", "const", "variables", {
        overview: `
const creates a variable whose reference cannot be changed after initialization.

A const variable must be assigned a value immediately.

You cannot reassign it later.

Modern JavaScript developers prefer const by default and switch to let only when reassignment is needed.

For objects and arrays, const prevents changing the reference but does not prevent modifying internal values.
`,
        analogy: `
Think of const as a permanent nameplate attached to a box.

You cannot replace the box, but you may still change items stored inside it.
`,
        visual: "variable",
        code: `const language = "JavaScript";

console.log(language);`,
        output: "JavaScript",
      }),

      lesson("scope", "Scope", "variables", {
        overview: `
Scope determines where a variable can be accessed.

JavaScript mainly uses:

1. Global Scope
2. Function Scope
3. Block Scope

Variables declared with let and const respect block scope.

Variables declared with var ignore block scope and use function scope.

Understanding scope helps prevent accidental bugs and variable conflicts.
`,
        analogy: `
Think of scope as room access.

Some keys open every room while others only work in specific rooms.
`,
        visual: "scope",
      }),

      lesson("hoisting", "Hoisting", "variables", {
        overview: `
Before JavaScript executes your code, it performs a setup phase.

During this phase declarations are registered in memory.

This behavior is called hoisting.

var is hoisted and initialized with undefined.

let and const are hoisted too, but remain uninitialized until execution reaches their declaration.
`,
        analogy: `
Imagine reserving seats before people arrive.

The seats exist, but nobody is sitting there yet.
`,
        visual: "hoisting",
        code: `console.log(message);

var message = "Hello";`,
        output: "undefined",
      }),

      lesson("tdz", "Temporal Dead Zone", "variables", {
        overview: `
The Temporal Dead Zone (TDZ) is the period between entering a scope and executing a let or const declaration.

During this time the variable exists but cannot be accessed.

Trying to use it produces a ReferenceError.
`,
        analogy: `
Think of ordering food at a restaurant.

The order exists in the system but cannot be served until the kitchen prepares it.
`,
        visual: "tdz",
        code: `// console.log(name);

let name = "Priya";

console.log(name);`,
        output: "Priya",
      }),

      lesson("primitive-data-types", "Primitive Data Types", "variables", {
        overview: `
Primitive types are the simplest data types in JavaScript.

There are seven primitive types:

String
Number
Boolean
Undefined
Null
BigInt
Symbol

Primitives are immutable.

Whenever a primitive changes, JavaScript creates a new value instead of modifying the old one.
`,
        analogy: `
Think of primitive values as printed photographs.

If you want changes, you create a new photo instead of editing the original.
`,
        visual: "types",
      }),

      lesson(
        "non-primitive-data-types",
        "Non Primitive Data Types",
        "variables",
        {
          overview: `
Objects are non-primitive values.

Arrays, Functions, Objects, Maps and Sets all belong to this category.

Instead of storing actual values directly, variables store references to where the object lives in memory.

Objects are mutable and can be modified after creation.
`,
          analogy: `
Imagine saving someone's address instead of carrying their entire house.

You only store a reference to the location.
`,
          visual: "reference",
        },
      ),

      lesson("typeof-operator", "typeof Operator", "variables", {
        overview: `
typeof helps determine the type of a value during runtime.

It is commonly used for debugging and validation.

One famous JavaScript bug is:

typeof null === "object"

This behavior exists for historical reasons.
`,
        visual: "types",
        code: `console.log(typeof 42);
console.log(typeof "JavaScript");
console.log(typeof true);`,
        output: `number
string
boolean`,
      }),

      lesson("value-vs-reference", "Value vs Reference", "variables", {
        overview: `
Primitive values are copied by value.

Objects are copied by reference.

When you copy a primitive, JavaScript creates an independent copy.

When you copy an object, both variables point to the same memory location.

Changing one reference affects the original object.
`,
        analogy: `
Copying a primitive is like photocopying a document.

Copying an object is like giving two people directions to the same house.
`,
        visual: "reference",
        code: `let obj1 = { score: 10 };

let obj2 = obj1;

obj2.score = 20;

console.log(obj1.score);`,
        output: "20",
      }),
    ],
  },
  {
    id: "operators",
    title: "Operators & Logic",
    icon: Binary,

    lessons: [
      lesson("arithmetic", "Arithmetic Operators", "operators", {
        overview: `
Arithmetic operators basic maths operations perform karte hain.

JavaScript numbers ke saath addition, subtraction, multiplication, division, remainder aur power calculate kar sakta hai.

Most common operators:

+  Addition
-  Subtraction
*  Multiplication
/  Division
%  Modulus (Remainder)
** Exponent (Power)

Modulus operator interviews aur coding questions mein bahut use hota hai. Isse hum even-odd check kar sakte hain.
`,
        analogy: `
Calculator mein jaise buttons hote hain (+, -, ×, ÷), JavaScript mein bhi exactly waise hi operators hote hain.
`,
        visual: "calculator",
        code: `console.log(8 + 2);
console.log(8 - 2);
console.log(8 * 2);
console.log(8 / 2);
console.log(10 % 3);
console.log(2 ** 3);`,
        output: `10
6
16
4
1
8`,
        challenge: "Find whether 24 is even or odd using modulus operator.",
        quiz: {
          question: "Which operator gives the remainder after division?",
          options: ["+", "%", "/", "*"],
          answer: "%",
        },
      }),

      lesson("comparison", "Comparison Operators", "operators", {
        overview: `
Comparison operators do values ko compare karte hain aur result hamesha true ya false hota hai.

Operators:

>   Greater Than
<   Less Than
>=  Greater Than Equal
<=  Less Than Equal
==  Loose Equality
=== Strict Equality

Comparison operators mostly conditions aur if statements ke andar use hote hain.
`,
        analogy: `
Jaise exam mein compare karte ho ki marks passing marks se zyada hain ya nahi.

Waise hi JavaScript values compare karta hai.
`,
        visual: "comparison",
        code: `console.log(10 > 5);
console.log(10 < 5);
console.log(10 >= 10);
console.log(5 <= 3);`,
        output: `true
false
true
false`,
        challenge: "Predict output of 15 > 20 and 15 <= 20.",
        quiz: {
          question: "Comparison operators return?",
          options: ["String", "Boolean", "Number", "Object"],
          answer: "Boolean",
        },
      }),

      lesson("assignment", "Assignment Operators", "operators", {
        overview: `
Assignment operators variables ko values assign karte hain.

=   Assign Value
+=  Add and Assign
-=  Subtract and Assign
*=  Multiply and Assign
/=  Divide and Assign

Ye shorthand operators code ko short aur readable banate hain.
`,
        analogy: `
Jaise bank account mein paise add karte ho.

balance += 100

matlab balance = balance + 100
`,
        visual: "calculator",
        code: `let score = 10;

score += 5;
score *= 2;

console.log(score);`,
        output: "30",
        challenge: "Use -= operator to decrease a variable by 20.",
        quiz: {
          question: "x += 5 means?",
          options: ["x = x + 5", "x = 5", "x++", "x = x - 5"],
          answer: "x = x + 5",
        },
      }),

      lesson("logical", "Logical Operators", "operators", {
        overview: `
Logical operators multiple conditions ko combine karne ke liye use hote hain.

&& AND
|| OR
!  NOT

AND tabhi true hota hai jab dono conditions true ho.

OR tab true hota hai jab kam se kam ek condition true ho.

NOT true ko false aur false ko true bana deta hai.
`,
        analogy: `
Movie dekhne ke liye ticket AND free time dono chahiye.

Agar ticket ya free time dono mein se koi ek hai toh OR condition satisfy ho sakti hai.
`,
        visual: "logic",
        code: `console.log(true && true);
console.log(true && false);

console.log(true || false);

console.log(!true);`,
        output: `true
false
true
false`,
        challenge: "Predict output of false || true && true.",
        quiz: {
          question: "Which operator represents AND?",
          options: ["&&", "||", "!=", "!"],
          answer: "&&",
        },
      }),

      lesson("type-coercion", "Type Coercion", "operators", {
        overview: `
Type coercion matlab JavaScript automatically ek data type ko doosre type mein convert kar deta hai.

Ye convenience ke liye banaya gaya tha lekin kabhi-kabhi bugs create karta hai.

Example:

"5" + 2

Result 7 nahi hoga.

JavaScript number ko string bana dega aur output "52" dega.
`,
        analogy: `
Jaise kisi Hindi sentence mein suddenly English word aa jaye aur tum automatically meaning samajh lo.

JavaScript bhi values ko automatically convert kar leta hai.
`,
        visual: "comparison",
        code: `console.log("5" + 2);
console.log("5" - 2);
console.log(true + 1);`,
        output: `52
3
2`,
        challenge: "Predict output of '10' + 5 and '10' - 5.",
        quiz: {
          question: "Type coercion means?",
          options: [
            "Automatic type conversion",
            "Deleting variables",
            "Creating objects",
            "Stopping execution",
          ],
          answer: "Automatic type conversion",
        },
      }),

      lesson("equality", "== vs ===", "operators", {
        overview: `
Ye JavaScript ka sabse important interview topic hai.

== (Loose Equality)

Value compare karta hai aur zarurat pade toh type convert bhi kar deta hai.

=== (Strict Equality)

Value aur type dono compare karta hai.

Professional code mein hamesha === prefer karna chahiye.
`,
        analogy: `
Do logon ka naam same hona aur do log exactly same person hona alag baat hai.

== naam check karta hai.

=== naam + identity dono check karta hai.
`,
        visual: "comparison",
        code: `console.log(5 == "5");
console.log(5 === "5");

console.log(0 == false);
console.log(0 === false);`,
        output: `true
false
true
false`,
        challenge: "Why is 7 == '7' true but 7 === '7' false?",
        quiz: {
          question: "Which equality operator is recommended?",
          options: ["==", "===", "!=", "="],
          answer: "===",
        },
      }),

      lesson("truthy", "Truthy Values", "operators", {
        overview: `
JavaScript mein har value internally true ya false behave karti hai.

Truthy values:

"hello"
1
100
[]
{}
"false"

Ye sab if condition ke andar true behave karte hain.
`,
        analogy: `
Jaise attendance sheet mein koi bhi valid entry ho toh present maan liya jata hai.

Truthy values bhi waise hi treat hoti hain.
`,
        visual: "truthy",
        code: `if ("hello") {
  console.log("Truthy");
}`,
        output: "Truthy",
        challenge: "Which of these are truthy: [], {}, 'false', 1 ?",
        quiz: {
          question: "Is an empty array truthy or falsy?",
          options: ["Truthy", "Falsy"],
          answer: "Truthy",
        },
      }),

      lesson("falsy", "Falsy Values", "operators", {
        overview: `
JavaScript mein sirf 6 falsy values hoti hain.

false
0
""
null
undefined
NaN

Ye values if condition ke andar false behave karti hain.
`,
        analogy: `
Jaise attendance sheet mein blank entry ho toh absent maana jata hai.

Falsy values bhi waise hi behave karti hain.
`,
        visual: "truthy",
        code: `console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));`,
        output: `false
false
false
false
false
false`,
        challenge: "Memorize all 6 falsy values.",
        quiz: {
          question: "Which of the following is falsy?",
          options: ["[]", "{}", "'hello'", "null"],
          answer: "null",
        },
      }),
    ],
  },
  {
    id: "decision-making",
    title: "Decision Making",
    icon: GitBranch,

    lessons: [
      lesson("if", "if", "decision-making", {
        overview: `
The if statement is the most basic decision-making tool in JavaScript.

It checks a condition.

If the condition is true, the code inside the block runs.

If the condition is false, JavaScript simply skips that block.

This is useful when you want something to happen only under a specific condition.
`,
        analogy: `
Imagine your mom says:

"If it is raining, take an umbrella."

If rain exists → umbrella.

If not → do nothing.

Exactly how if works.
`,
        visual: "decision",
        code: `let temperature = 30;

if (temperature > 25) {
  console.log("It's a hot day!");
}`,
        output: "It's a hot day!",
        challenge:
          "Write an if statement that prints 'Adult' when age is greater than 18.",
        quiz: {
          question: "When does an if block execute?",
          options: [
            "When condition is true",
            "When condition is false",
            "Always",
            "Never",
          ],
          answer: "When condition is true",
        },
      }),

      lesson("if-else", "if else", "decision-making", {
        overview: `
Sometimes we need two possible outcomes.

If condition is true → run first block.

Otherwise → run else block.

One of the two blocks is always executed.
`,
        analogy: `
Think of an exam result.

If marks >= 40 → Pass

Else → Fail

There are only two possibilities.
`,
        visual: "decision",
        code: `let age = 16;

if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("You cannot vote");
}`,
        output: "You cannot vote",
        challenge:
          "Create an if-else statement to check whether a number is even or odd.",
        quiz: {
          question: "Which block runs when the if condition is false?",
          options: ["if block", "else block", "both", "none"],
          answer: "else block",
        },
      }),

      lesson("else-if", "else if", "decision-making", {
        overview: `
When there are multiple conditions, we use else if.

JavaScript checks conditions from top to bottom.

The first true condition executes.

After finding a match, the rest of the conditions are skipped.

Order matters a lot.
`,
        analogy: `
Imagine choosing clothes.

Is it raining?
→ Raincoat

Otherwise, is it sunny?
→ Sunglasses

Otherwise
→ Normal clothes

The first matching condition wins.
`,
        visual: "decision",
        code: `let score = 85;
let grade;

if (score >= 90) {
  grade = "A";
}
else if (score >= 80) {
  grade = "B";
}
else if (score >= 70) {
  grade = "C";
}
else {
  grade = "F";
}

console.log(grade);`,
        output: "B",
        challenge: "Create a grading system using else if.",
        quiz: {
          question:
            "What happens after JavaScript finds the first true condition?",
          options: [
            "Checks all conditions",
            "Stops checking further conditions",
            "Throws error",
            "Runs else block",
          ],
          answer: "Stops checking further conditions",
        },
      }),

      lesson("switch", "switch", "decision-making", {
        overview: `
switch is used when we need to compare one value against many possible values.

Instead of writing many else if conditions, switch makes code cleaner and easier to read.

Each case represents one possible value.

break is used to stop execution after a match is found.
`,
        analogy: `
Imagine selecting a day number.

1 → Monday

2 → Tuesday

3 → Wednesday

Instead of many else if statements, switch handles it neatly.
`,
        visual: "decision",
        code: `let day = 2;

switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  case 3:
    console.log("Wednesday");
    break;

  default:
    console.log("Invalid Day");
}`,
        output: "Tuesday",
        challenge: "Create a switch statement for months (1-12).",
        quiz: {
          question: "What is the purpose of break in switch?",
          options: [
            "Stop execution",
            "Start execution",
            "Create a loop",
            "Declare variable",
          ],
          answer: "Stop execution",
        },
      }),
    ],
  },
  {
    id: "loops",
    title: "Loops",
    icon: Repeat2,

    lessons: [
      lesson("for-loop", "for loop", "loops", {
        overview: `
The for loop is the most commonly used loop in JavaScript.

It is useful when you already know how many times you want to repeat something.

A for loop has three parts:

1. Initialization → Starting point
2. Condition → Until when to continue
3. Increment/Decrement → How to move towards stopping

The loop keeps running until the condition becomes false.
`,
        analogy: `
Imagine your teacher says:

"Write your name 5 times."

Instead of writing the same instruction 5 times, a for loop repeats it automatically.
`,
        visual: "loop",
        code: `for (let i = 1; i <= 5; i++) {
  console.log("Repetition:", i);
}`,
        output: `Repetition: 1
Repetition: 2
Repetition: 3
Repetition: 4
Repetition: 5`,
        challenge: "Use a for loop to print numbers from 1 to 10.",
        quiz: {
          question: "Which part of a for loop runs after every iteration?",
          options: [
            "Initialization",
            "Condition",
            "Increment/Decrement",
            "None",
          ],
          answer: "Increment/Decrement",
        },
      }),

      lesson("while-loop", "while loop", "loops", {
        overview: `
A while loop keeps running as long as a condition remains true.

Unlike a for loop, we don't always know how many times it will execute.

The condition is checked before every iteration.

If the condition becomes false, the loop stops.
`,
        analogy: `
Imagine charging your phone.

While battery is less than 100%, keep charging.

Once battery reaches 100%, stop charging.
`,
        visual: "loop",
        code: `let count = 1;

while (count <= 3) {
  console.log("Count:", count);
  count++;
}`,
        output: `Count: 1
Count: 2
Count: 3`,
        challenge: "Print numbers from 10 to 1 using a while loop.",
        quiz: {
          question: "When is the while condition checked?",
          options: [
            "Before every iteration",
            "After every iteration",
            "Only once",
            "Never",
          ],
          answer: "Before every iteration",
        },
      }),

      lesson("do-while", "do while", "loops", {
        overview: `
The do...while loop is similar to a while loop.

The biggest difference is:

The code executes first.

Then the condition is checked.

This guarantees that the loop body runs at least one time.
`,
        analogy: `
Imagine a restaurant.

You place at least one order first.

After eating, you decide whether to order again.

One order is guaranteed.
`,
        visual: "loop",
        code: `let num = 1;

do {
  console.log(num);
  num++;
} while (num <= 3);`,
        output: `1
2
3`,
        challenge: "Create a do...while loop that prints numbers from 5 to 1.",
        quiz: {
          question:
            "How many times is a do...while loop guaranteed to execute?",
          options: ["0", "1", "Infinite", "Depends on browser"],
          answer: "1",
        },
      }),

      lesson("infinite-loops", "Infinite Loops", "loops", {
        overview: `
An infinite loop is a loop that never stops.

This happens when the condition never becomes false.

Infinite loops can freeze your browser, crash programs, and consume CPU resources.

Always make sure your loop eventually changes the condition.
`,
        analogy: `
Imagine running on a treadmill that has no stop button.

You keep running forever.

That's exactly what an infinite loop does.
`,
        visual: "loop",
        code: `let i = 1;

while (i > 0) {
  console.log(i);
}`,
        output: `1
1
1
... forever`,
        challenge:
          "Find the mistake in a loop that never updates its counter variable.",
        quiz: {
          question: "What usually causes an infinite loop?",
          options: [
            "Condition never becomes false",
            "Using console.log",
            "Using let",
            "Using numbers",
          ],
          answer: "Condition never becomes false",
        },
      }),
    ],
  },
  {
    id: "numbers-math",
    title: "Numbers & Math",
    icon: Calculator,

    lessons: [
      lesson("number-intro", "Introduction to Numbers", "numbers-math", {
        overview:
          "JavaScript uses a single number type for both integers and decimal values. Internally it follows the IEEE 754 double-precision floating point standard.",
        visual: "number",
        code: `let integer = 100;
let decimal = 99.5;

console.log(typeof integer);
console.log(typeof decimal);`,
        output: `number
number`,
      }),

      lesson("number-literals", "Creating Numbers", "numbers-math", {
        overview:
          "Numbers can be created using decimal, binary, octal, hexadecimal, and exponential notation.",
        visual: "number",
        code: `let decimal = 25;
let binary = 0b1010;
let octal = 0o77;
let hex = 0xFF;
let billion = 1e9;

console.log(decimal, binary, octal, hex, billion);`,
        output: "25 10 63 255 1000000000",
      }),

      lesson("floating-point", "Floating Point Precision", "numbers-math", {
        overview:
          "Decimal numbers cannot always be represented exactly in binary, leading to small precision errors.",
        visual: "number",
        code: `console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);`,
        output: `0.30000000000000004
false`,
      }),

      lesson("infinity", "Infinity & -Infinity", "numbers-math", {
        overview:
          "Infinity represents values larger than JavaScript can store.",
        visual: "number",
        code: `console.log(1 / 0);
console.log(-1 / 0);`,
        output: `Infinity
-Infinity`,
      }),

      lesson("nan", "NaN (Not a Number)", "numbers-math", {
        overview: "NaN represents failed mathematical operations.",
        visual: "number",
        code: `console.log("hello" / 2);
console.log(NaN === NaN);`,
        output: `NaN
false`,
      }),

      lesson("safe-integers", "Safe Integers", "numbers-math", {
        overview:
          "JavaScript can safely represent integers only up to Number.MAX_SAFE_INTEGER.",
        visual: "number",
        code: `console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);`,
        output: `9007199254740991
-9007199254740991`,
      }),

      lesson("number-epsilon", "Number.EPSILON", "numbers-math", {
        overview: "EPSILON helps compare floating-point numbers safely.",
        visual: "number",
        code: `const result = Math.abs((0.1 + 0.2) - 0.3);

console.log(result < Number.EPSILON);`,
        output: "true",
      }),

      lesson("isnan", "isNaN vs Number.isNaN", "numbers-math", {
        overview:
          "Number.isNaN is preferred because it does not perform type coercion.",
        visual: "number",
        code: `console.log(isNaN("blue"));
console.log(Number.isNaN("blue"));`,
        output: `true
false`,
      }),

      lesson("isfinite", "Number.isFinite", "numbers-math", {
        overview: "Checks whether a value is a finite number.",
        visual: "number",
        code: `console.log(Number.isFinite(100));
console.log(Number.isFinite(Infinity));`,
        output: `true
false`,
      }),

      lesson("isinteger", "Number.isInteger", "numbers-math", {
        overview: "Checks if a value is an integer.",
        visual: "number",
        code: `console.log(Number.isInteger(10));
console.log(Number.isInteger(10.5));`,
        output: `true
false`,
      }),

      lesson("tostring", "toString()", "numbers-math", {
        overview:
          "Converts a number into a string and can represent numbers in different bases.",
        visual: "number",
        code: `let num = 255;

console.log(num.toString());
console.log(num.toString(16));
console.log(num.toString(2));`,
        output: `255
ff
11111111`,
      }),

      lesson("tofixed", "toFixed()", "numbers-math", {
        overview: "Formats a number with a fixed number of decimal places.",
        visual: "number",
        code: `let price = 19.991234;

console.log(price.toFixed(2));`,
        output: "19.99",
      }),

      lesson("toprecision", "toPrecision()", "numbers-math", {
        overview:
          "Formats a number using a specific number of significant digits.",
        visual: "number",
        code: `let value = 123.456;

console.log(value.toPrecision(4));`,
        output: "123.5",
      }),

      lesson("math-object", "Math Object", "numbers-math", {
        overview: "Math provides constants and mathematical utility functions.",
        visual: "math",
        code: `console.log(Math.PI);
console.log(Math.E);`,
        output: `3.141592653589793
2.718281828459045`,
      }),

      lesson("math-rounding", "Math Rounding Methods", "numbers-math", {
        overview:
          "Round, floor, ceil and trunc are commonly used number helpers.",
        visual: "math",
        code: `console.log(Math.round(4.7));
console.log(Math.floor(4.7));
console.log(Math.ceil(4.2));
console.log(Math.trunc(4.9));`,
        output: `5
4
5
4`,
      }),

      lesson("math-common-methods", "Common Math Methods", "numbers-math", {
        overview:
          "Useful math methods for absolute values, powers, roots, max and min.",
        visual: "math",
        code: `console.log(Math.abs(-10));
console.log(Math.pow(2, 3));
console.log(Math.sqrt(64));
console.log(Math.max(1, 5, 10));
console.log(Math.min(1, 5, 10));`,
        output: `10
8
8
10
1`,
      }),

      lesson("math-random", "Math.random()", "numbers-math", {
        overview:
          "Returns a pseudo-random decimal between 0 (inclusive) and 1 (exclusive).",
        visual: "math",
        code: `console.log(Math.random());`,
        output: "Random number between 0 and 1",
      }),

      lesson("random-integer", "Random Integer Generator", "numbers-math", {
        overview: "Generate random integers within a custom range.",
        visual: "math",
        code: `function getRandomInt(min, max) {
  return Math.floor(
    Math.random() * (max - min + 1)
  ) + min;
}

console.log(getRandomInt(1, 10));`,
        output: "Random integer between 1 and 10",
      }),
    ],
  },
  {
    id: "strings",
    title: "Strings",
    icon: Type,

    lessons: [
      lesson("string-basics", "String Basics", "strings", {
        overview:
          "A string is a primitive data type used to represent textual data.",
        visual: "string",
        code: `let name = "JavaScript";
console.log(typeof name);`,
        output: "string",
      }),

      lesson("creating-strings", "Creating Strings", "strings", {
        overview:
          "Strings can be created using single quotes, double quotes, or template literals.",
        visual: "string",
        code: `let a = 'Hello';
let b = "World";
let c = \`JavaScript\`;

console.log(a, b, c);`,
        output: "Hello World JavaScript",
      }),

      lesson("string-length", "String Length", "strings", {
        overview:
          "The length property returns the total number of characters in a string.",
        visual: "string",
        code: `console.log("JavaScript".length);`,
        output: "10",
      }),

      lesson("string-indexing", "String Indexing", "strings", {
        overview:
          "Strings are zero-indexed, meaning the first character is at position 0.",
        visual: "string",
        code: `let word = "JavaScript";

console.log(word[0]);
console.log(word[4]);
console.log(word[word.length - 1]);`,
        output: `J
S
t`,
      }),

      lesson("string-immutability", "String Immutability", "strings", {
        overview:
          "Strings cannot be modified directly. Methods always return new strings.",
        visual: "string",
        code: `let name = "alex";

name[0] = "A";

console.log(name);`,
        output: "alex",
      }),

      lesson("uppercase-lowercase", "toUpperCase & toLowerCase", "strings", {
        visual: "string",
        code: `let text = "JavaScript";

console.log(text.toUpperCase());
console.log(text.toLowerCase());`,
        output: `JAVASCRIPT
javascript`,
      }),

      lesson("indexof", "indexOf & lastIndexOf", "strings", {
        visual: "string",
        code: `let str = "hello world hello";

console.log(str.indexOf("hello"));
console.log(str.lastIndexOf("hello"));`,
        output: `0
12`,
      }),

      lesson("includes", "includes()", "strings", {
        overview: "Checks whether a substring exists inside a string.",
        visual: "string",
        code: `let sentence = "JavaScript is awesome";

console.log(sentence.includes("awesome"));
console.log(sentence.includes("Python"));`,
        output: `true
false`,
      }),

      lesson("slice", "slice()", "strings", {
        overview: "Extracts a portion of a string and returns a new string.",
        visual: "string",
        code: `let text = "JavaScript";

console.log(text.slice(0, 4));
console.log(text.slice(4));
console.log(text.slice(-6));`,
        output: `Java
Script
Script`,
      }),

      lesson("substring", "substring()", "strings", {
        overview: "Similar to slice but does not support negative indexes.",
        visual: "string",
        code: `let text = "JavaScript";

console.log(text.substring(0, 4));
console.log(text.substring(4));`,
        output: `Java
Script`,
      }),

      lesson("replace", "replace()", "strings", {
        overview: "Replaces the first matching occurrence in a string.",
        visual: "string",
        code: `let text = "hello world hello";

console.log(text.replace("hello", "hi"));`,
        output: "hi world hello",
      }),

      lesson("replaceall", "replaceAll()", "strings", {
        overview: "Replaces all matching occurrences in a string.",
        visual: "string",
        code: `let text = "hello world hello";

console.log(text.replaceAll("hello", "hi"));`,
        output: "hi world hi",
      }),

      lesson("trim", "trim()", "strings", {
        overview: "Removes whitespace from the beginning and end of a string.",
        visual: "string",
        code: `let email = "   user@gmail.com   ";

console.log(email.trim());`,
        output: "user@gmail.com",
      }),

      lesson("trim-start-end", "trimStart & trimEnd", "strings", {
        visual: "string",
        code: `let text = "   JavaScript   ";

console.log(text.trimStart());
console.log(text.trimEnd());`,
        output: `JavaScript   
   JavaScript`,
      }),

      lesson("split", "split()", "strings", {
        overview: "Splits a string into an array using a separator.",
        visual: "string",
        code: `let fruits = "apple,banana,mango";

console.log(fruits.split(","));`,
        output: `["apple","banana","mango"]`,
      }),

      lesson("concat", "String Concatenation", "strings", {
        overview: "Strings can be joined using the + operator.",
        visual: "string",
        code: `let first = "Hello";
let second = "World";

console.log(first + " " + second);`,
        output: "Hello World",
      }),

      lesson("template-literals", "Template Literals", "strings", {
        overview:
          "Template literals allow embedding variables and expressions inside strings.",
        visual: "string",
        code: `const name = "Maya";

console.log(\`Hello, \${name}!\`);`,
        output: "Hello, Maya!",
      }),

      lesson("template-expressions", "Template Expressions", "strings", {
        visual: "string",
        code: `let age = 20;

console.log(\`Next year I will be \${age + 1}\`);`,
        output: "Next year I will be 21",
      }),

      lesson("multiline-strings", "Multi-line Strings", "strings", {
        overview:
          "Template literals support multi-line strings without special characters.",
        visual: "string",
        code: `const html = \`
<div>
  <h1>Hello</h1>
</div>
\`;

console.log(html);`,
        output: `<div>
  <h1>Hello</h1>
</div>`,
      }),
    ],
  },
];




// export const modules = [
//   {
//     id: "foundations",
//     title: "JavaScript Foundations",
//     icon: History,
//     lessons: [
//       lesson("history", "History of JavaScript", "foundations", {
//         overview: `
// In the early 1990s, websites were completely static. They could show text and images, but they could not react to user actions. Netscape wanted websites to become interactive and needed a lightweight language that could run directly inside the browser. Brendan Eich created JavaScript in just 10 days in 1995, and it has since evolved to power websites, servers, mobile apps, desktop apps, and even smart devices.
//         `,
//         analogy: `
// Think of old websites like a printed newspaper - you could read information but could not interact with it. JavaScript transformed websites into interactive applications where users can click buttons, submit forms, watch videos, chat with others, and receive instant feedback.
//         `,
//         commonMistakes: [
//           "Assuming JavaScript was always a powerful language",
//           "Confusing JavaScript with Java",
//           "Not understanding the security constraints that shaped JavaScript's design"
//         ],
//         bestPractices: [
//           "Understand JavaScript's humble beginnings to appreciate its evolution",
//           "Recognize that JavaScript was designed for browser security from day one",
//           "Appreciate how constraints led to innovation in the language"
//         ],
//         practice: [
//           "Research three major milestones in JavaScript's evolution",
//           "Compare static websites from the 1990s with modern web applications",
//           "Identify three ways JavaScript has expanded beyond the browser"
//         ],
//         interviewQuestions: [
//           "Why was JavaScript created when other languages already existed?",
//           "How did browser security concerns influence JavaScript's design?",
//           "What were the key factors in JavaScript's widespread adoption?"
//         ],
//         summary: "JavaScript began as a simple scripting language for adding interactivity to static web pages and has evolved into a versatile language powering applications across multiple platforms.",
//         visual: "timeline",
//         code: `const yearCreated = 1995;
// const creator = "Brendan Eich";
// console.log(\`JavaScript was created in \${yearCreated} by \${creator}\`);`,
//         output: "JavaScript was created in 1995 by Brendan Eich",
//         challenge: "Create a timeline showing 5 key events in JavaScript's history with brief descriptions."
//       }),

//       lesson("why-js-exists", "Why JavaScript Exists", "foundations", {
//         overview: `
// JavaScript was created specifically for the web environment. While languages like C++, Java, and Python existed, browsers needed something lightweight, secure, and beginner-friendly that could run directly inside the browser without heavy dependencies or security risks.
//         `,
//         analogy: `
// Using Java for simple web interactions was like starting a huge truck to deliver a single letter. JavaScript was designed to be the lightweight scooter that gets the job done quickly and efficiently.
//         `,
//         commonMistakes: [
//           "Thinking JavaScript is just a simplified version of Java",
//           "Believing any language could have served the same purpose",
//           "Underestimating the importance of security in browser-based execution"
//         ],
//         bestPractices: [
//           "Recognize JavaScript's unique position in web development",
//           "Understand the trade-offs that make JavaScript suitable for browsers",
//           "Appreciate how constraints can lead to elegant solutions"
//         ],
//         practice: [
//           "List three advantages JavaScript has over Java for browser-based tasks",
//           "Explain why C++ wasn't suitable for browser scripting",
//           "Compare the resource requirements of Java vs JavaScript applications"
//         ],
//         interviewQuestions: [
//           "What unique problems did JavaScript solve for web development?",
//           "Why couldn't existing languages like Java replace JavaScript?",
//           "How does JavaScript's design reflect its browser-based origins?"
//         ],
//         summary: "JavaScript exists because browsers needed a lightweight, secure language specifically designed for web interactions, not because other languages were inadequate for their intended purposes.",
//         visual: "browser",
//         code: `console.log("Hello World");`,
//         output: "Hello World",
//         challenge: "Write a paragraph explaining why JavaScript was necessary despite other languages existing."
//       }),

//       // Additional lessons would follow the same pattern...
//       lesson("netscape-story", "Netscape Story", "foundations", {
//         overview: `
// In the mid-1990s, Netscape Navigator dominated the browser market. Partnering with Sun Microsystems, Netscape aimed to challenge Microsoft's dominance by enabling applications to run inside browsers. While Java was suitable for complex applications, it was too heavy for simple page interactions, leading to JavaScript's creation as a lightweight alternative.
//         `,
//         analogy: `
// Think of Java as a construction crane - powerful but cumbersome. JavaScript was the small toolbox that developers could use everywhere on a page for quick, everyday tasks.
//         `,
//         commonMistakes: [
//           "Confusing Netscape's role with other browser companies",
//           "Thinking JavaScript was always intended to be a full application language",
//           "Underestimating the competitive dynamics that drove JavaScript's creation"
//         ],
//         bestPractices: [
//           "Understand the business context behind technology decisions",
//           "Recognize how competition drives innovation",
//           "Appreciate incremental improvement in technology evolution"
//         ],
//         practice: [
//           "Research Netscape's market position in the 1990s",
//           "Compare Netscape Navigator with modern browsers",
//           "Analyze how business competition influences technology development"
//         ],
//         interviewQuestions: [
//           "What role did Netscape play in JavaScript's creation?",
//           "How did the competition with Microsoft influence JavaScript?",
//           "Why did Netscape choose to create a new language rather than extend Java?"
//         ],
//         summary: "Netscape created JavaScript as part of a strategic effort to make the web more interactive and competitive, with Java handling complex applications while JavaScript managed lightweight interactions.",
//         visual: "browser",
//         code: `const browser = "Netscape";
// const language = "JavaScript";
// console.log(\`\${browser} introduced \${language}\`);`,
//         output: "Netscape introduced JavaScript",
//         challenge: "Create a short presentation about Netscape's contribution to web development."
//       })
//     ]
//   },

//   {
//     id: "variables",
//     title: "Variables & Data Types",
//     icon: Variable,
//     lessons: [
//       lesson("variables-intro", "Variables Introduction", "variables", {
//         overview: `
// Variables are named containers that store data in computer memory. Instead of repeating the same values throughout your code, variables allow you to store information once and reference it by name. JavaScript's dynamic typing means variables can hold different types of values at different times, providing flexibility while requiring careful management.
//         `,
//         analogy: `
// Think of variables as labeled storage boxes. The label (variable name) helps you find the contents (value) later without remembering the exact memory location.
//         `,
//         commonMistakes: [
//           "Using unclear or non-descriptive variable names",
//           "Reassigning variables with different data types unexpectedly",
//           "Creating global variables when local ones would suffice"
//         ],
//         bestPractices: [
//           "Use descriptive names that indicate the variable's purpose",
//           "Prefer const by default, use let only when reassignment is needed",
//           "Initialize variables when you declare them"
//         ],
//         practice: [
//           "Declare variables for user profile information (name, age, email)",
//           "Practice reassigning variables with different values",
//           "Create variables that represent real-world entities"
//         ],
//         interviewQuestions: [
//           "What are the advantages of using variables?",
//           "How does JavaScript handle variable declaration differently than statically typed languages?",
//           "What considerations should guide variable naming?"
//         ],
//         summary: "Variables provide named storage for data, making code more readable, maintainable, and efficient by allowing value reuse and clear intention communication.",
//         visual: "variable",
//         code: `let age = 20;
// age = 21;
// console.log(age);`,
//         output: "21",
//         challenge: "Create variables for your name, age, and favorite programming language and print them in a formatted sentence."
//       }),

//       lesson("var", "var", "variables", {
//         overview: `
// The var keyword was JavaScript's original variable declaration method. Its function-scoped behavior and hoisting characteristics often lead to unexpected bugs in larger applications, which is why modern JavaScript development favors let and const.
//         `,
//         analogy: `
// Using var is like keeping all your clothes in one huge room - everything is accessible from everywhere, making it easy to accidentally use the wrong item.
//         `,
//         commonMistakes: [
//           "Assuming var is block-scoped like let and const",
//           "Redeclaring variables in the same scope",
//           "Creating global variables unintentionally"
//         ],
//         bestPractices: [
//           "Avoid using var in modern JavaScript code",
//           "Understand var's behavior for maintaining legacy code",
//           "Use let or const for all new variable declarations"
//         ],
//         practice: [
//           "Demonstrate var's function-scoping with examples",
//           "Compare var and let behavior in different scopes",
//           "Refactor var declarations to use modern alternatives"
//         ],
//         interviewQuestions: [
//           "What are the main differences between var and let?",
//           "Why is var generally avoided in modern JavaScript?",
//           "How does var's hoisting behavior differ from let and const?"
//         ],
//         summary: "While var served as JavaScript's original variable declaration method, its function-scoping and hoisting behavior make it prone to errors in complex applications.",
//         visual: "scope",
//         code: `if(true){
//   var score = 10;
// }
// console.log(score);`,
//         output: "10",
//         challenge: "Create examples showing how var behaves differently from let in block scopes."
//       })

//       // Continue with remaining lessons in similar pattern...
//     ]
//   }
// ];

// const lesson = (id, title, moduleId, options = {}) => ({
//   id,
//   title,
//   moduleId,
//   minutes: options.minutes ?? 6,
//   difficulty: options.difficulty ?? "Beginner",
//   overview: options.overview ?? "",
//   analogy: options.analogy ?? "",
//   commonMistakes: options.commonMistakes ?? [],
//   bestPractices: options.bestPractices ?? [],
//   practice: options.practice ?? [],
//   interviewQuestions: options.interviewQuestions ?? [],
//   summary: options.summary ?? "",
//   code: options.code ?? "",
//   output: options.output ?? "",
//   challenge: options.challenge ?? "Complete the lesson exercise.",
//   quiz: options.quiz ?? {
//     question: `What is the best beginner mindset for ${title}?`,
//     options: [
//       "Understand the idea first",
//       "Memorize syntax only", 
//       "Skip examples",
//     ],
//     answer: "Understand the idea first",
//   },
//   visual: options.visual ?? "concept",
// });

export const lockedTopics = [
  "Functions",
  "Arrays",
  "Objects",
  "DOM",
  "Events",
  "Async JavaScript",
  "Promises",
  "Fetch API",
];

export const allLessons = modules.flatMap((module) =>
  module.lessons.map((item) => ({
    ...item,
    moduleTitle: module.title,
    moduleIcon: module.icon,
  })),
);

export const achievements = [
  {
    id: "first-lesson",
    label: "First Lesson",
    icon: CheckCircle2,
    rule: (done) => done >= 1,
  },
  {
    id: "variable-master",
    label: "Variable Master",
    icon: Braces,
    rule: (_, completed) =>
      completed.some((id) => id.includes("var") || id.includes("let")),
  },
  {
    id: "logic-champion",
    label: "Logic Champion",
    icon: Brain,
    rule: (_, completed) =>
      completed.some((id) => ["logical", "truthy", "falsy"].includes(id)),
  },
  {
    id: "loop-warrior",
    label: "Loop Warrior",
    icon: Repeat2,
    rule: (_, completed) => completed.some((id) => id.includes("loop")),
  },
  {
    id: "js-explorer",
    label: "JS Explorer",
    icon: Sparkles,
    rule: (done) => done >= 5,
  },
];

// export const toc = ["Introduction", "Real World Analogy", "Visual Explanation", "Example", "Try It Yourself", "Practice", "Quiz"];
export const toc = [
  "Introduction",
  "Real World Analogy",
  "Visual Explanation",
  "Example",
  "Try It Yourself",
  "Common Mistakes",
  "Best Practices",
  "Practice",
  "Quiz",
  "Interview Questions",
  "Summary",
];

export const landingFeatures = [
  {
    icon: BookOpen,
    title: "Roadmap-first learning",
    text: "Navigate the beginner JavaScript path like a professional developer roadmap.",
  },
  {
    icon: Code2,
    title: "Interactive examples",
    text: "Edit tiny examples, compare outputs, and understand each line in plain English.",
  },
  {
    icon: Brain,
    title: "Visual mental models",
    text: "Memory boxes, timelines, loops, and value/reference diagrams make abstract ideas concrete.",
  },
];
