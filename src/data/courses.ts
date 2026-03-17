import { Course } from "@/components/courses/CourseCard";
import { EnrolledCourse } from "@/components/dashboard/ProgressCard";

export const courses: Course[] = [
  {
    id: "python-fundamentals",
    title: "Python Programming Fundamentals",
    description: "Master Python from scratch. Learn syntax, data structures, functions, and build real projects with hands-on exercises.",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    level: "beginner",
    duration: "8 weeks",
    lessons: 45,
    students: 15420,
    rating: 4.8,
    instructor: "Dr. Sarah Chen",
    category: "Python",
    curriculum: [
      {
        title: "Getting Started with Python",
        duration: "3 hours",
        content: `# Getting Started with Python

## Introduction

Python is a high-level programming language known for its simple and readable syntax. It is widely used in various fields such as web development, automation, data analysis, artificial intelligence, and software development. Python is beginner-friendly, which makes it one of the best choices for learning programming for the first time.

In this course, you will learn the basic building blocks of Python step by step with clear explanations and examples.

---

## 1. Variables

A variable is used to store data in a program. It acts like a container that holds a value which can be used later in the code.

In Python, you do not need to declare the type of a variable. You can directly assign a value.

**Example:**

\`\`\`python
name = "Navin"
age = 21
\`\`\`

Here:

* \`name\` stores text
* \`age\` stores a number

### Rules for Naming Variables

* Must start with a letter or underscore (\`_\`)
* Cannot start with a number
* Cannot use special characters like \`@\`, \`#\`, \`$\`
* Should not use Python keywords (like \`if\`, \`else\`, \`for\`)

---

## 2. Data Types

Data types define the type of value stored in a variable. Python automatically detects the data type based on the value assigned.

### 1. Integer (int)

Used to store whole numbers.

\`\`\`python
x = 10
y = -25
\`\`\`

---

### 2. Float (float)

Used to store decimal numbers.

\`\`\`python
price = 99.99
height = 5.8
\`\`\`

---

### 3. String (str)

Used to store text values. Strings must be written inside single or double quotes.

\`\`\`python
name = "Python"
message = 'Hello World'
\`\`\`

---

### 4. Boolean (bool)

Used to store only two values: True or False.

\`\`\`python
is_active = True
is_logged_in = False
\`\`\`

---

### Checking Data Type

You can check the type of a variable using \`type()\`.

\`\`\`python
x = 10
print(type(x))   # Output: <class 'int'>
\`\`\`

---

### Type Conversion

You can convert one data type into another when needed.

\`\`\`python
x = "10"
y = int(x)   # converting string to integer
\`\`\`

---

## 3. Operators

Operators are used to perform operations on variables and values.

---

### 1. Arithmetic Operators

Used for mathematical calculations.

\`\`\`python
a = 10
b = 5

print(a + b)  # Addition → 15
print(a - b)  # Subtraction → 5
print(a * b)  # Multiplication → 50
print(a / b)  # Division → 2.0
print(a % b)  # Modulus → 0
\`\`\`

---

### 2. Comparison Operators

Used to compare two values. The result will be either True or False.

\`\`\`python
a = 10
b = 5

print(a > b)   # True
print(a < b)   # False
print(a == b)  # False
print(a != b)  # True
\`\`\`

---

### 3. Logical Operators

Used to combine multiple conditions.

\`\`\`python
a = 10

print(a > 5 and a < 20)  # True
print(a > 5 or a < 5)    # True
print(not(a > 5))        # False
\`\`\`

---

## Summary

* Variables store data values
* Python automatically identifies data types
* Common data types include int, float, string, and boolean
* Operators are used to perform calculations and comparisons

This forms the foundation of Python programming. Understanding these concepts clearly is important before moving to the next topics.`,
        lessons: [
          { title: "Installing Python & Setting Up Your IDE", duration: "20 min", type: "video", content: "### Setting Up Your Environment\n\nTo start programming in Python, you need two things:\n1. **Python Interpreter**: The engine that runs your code.\n2. **IDE/Code Editor**: A tool like VS Code or PyCharm to write your code.\n\n#### Installation Steps\n- Download the latest version from python.org.\n- Ensure you check 'Add Python to PATH' during installation.\n- Install VS Code and the Python extension." },
          { title: "Your First Python Program", duration: "15 min", type: "exercise", content: "### Hello World!\n\nYour first task is to print a message to the console. In Python, this is incredibly simple.\n\n```python\nprint('Hello, SkillPath!')\n```\n\nRun this code and verify you see the output. This confirms your environment is ready for more complex tasks." },
          { title: "Variables, Data Types & Operators", duration: "30 min", type: "video", content: "### Python Building Blocks\n\n#### Variables\nVariables are containers for storing data values. You don't need to declare types explicitly.\n\n#### Basic Data Types\n- **int**: Whole numbers (e.g., 5)\n- **float**: Decimals (e.g., 5.5)\n- **str**: Text (e.g., 'Hello')\n- **bool**: True/False\n\n#### Operators\nUse `+`, `-`, `*`, `/` for math, and `==`, `!=`, `<`, `>` for comparisons." },
          { title: "Practice: Variables & Expressions", duration: "25 min", type: "exercise", content: "### Calculation Challenge\n\nWrite a program that:\n1. Stores the price of an item in a variable.\n2. Stores the quantity in another.\n3. Calculates and prints the total cost.\n\n```python\nprice = 9.99\nquantity = 5\ntotal = price * quantity\nprint(f'Total: {total}')\n```" },
        ],
      },
      {
        title: "Control Flow & Logic",
        duration: "4 hours",
        content: `# Control Flow & Logic

In this session, we dive into how programs make decisions and repeat tasks. Control flow is the heart of programming logic.

---

## 1. Conditional Statements

Conditional statements allow your code to execute different blocks based on whether a condition is True or False.

### If Statement
\`\`\`python
if x > 10:
    print("Greater than 10")
\`\`\`

### Elif and Else
Use \`elif\` (else if) for multiple conditions and \`else\` as a catch-all.
\`\`\`python
score = 85
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")
\`\`\`

---

## 2. Logical Operators

Combine multiple conditions using \`and\`, \`or\`, and \`not\`.

*   **and**: True if both are true.
*   **or**: True if at least one is true.
*   **not**: Flips the boolean value.

---

## 3. Loops

Loops are used for repeating a block of code.

### For Loops
Perfect for iterating over a sequence (list, string, range).
\`\`\`python
for i in range(5):
    print(i)
\`\`\`

### While Loops
Repeats as long as a condition remains true. Be careful of infinite loops!
\`\`\`python
count = 0
while count < 3:
    print(count)
    count += 1
\`\`\`

---

## Summary
Understanding conditionals and loops allows you to build programs that can handle complex scenarios and automate repetitive tasks.`,
        lessons: [
          { title: "If/Else Statements & Conditionals", duration: "25 min", type: "video", content: "### Conditional Logic\n\nConditionals allow your code to make decisions. The `if`, `elif`, and `else` keywords are used to branch your logic.\n\n```python\nage = 18\nif age >= 18:\n    print('Adult')\nelse:\n    print('Minor')\n```" },
          { title: "For Loops & While Loops", duration: "30 min", type: "video", content: "### Repeating Actions\n\nLoops are for doing things multiple times.\n\n#### For Loops\nUsed for iterating over a sequence (like a list or range).\n```python\nfor i in range(5):\n    print(i)\n```\n\n#### While Loops\nRepeats as long as a condition is true.\n```python\ncount = 0\nwhile count < 5:\n    print(count)\n    count += 1\n```" },
          { title: "Loop Practice Problems", duration: "40 min", type: "exercise", content: "### Loop Challenges\n\n1. Print the first 10 even numbers.\n2. Calculate the sum of all numbers from 1 to 100.\n3. Create a countdown timer from 10 to 0." },
          { title: "Nested Conditions & Boolean Logic", duration: "20 min", type: "reading", content: "### Nested Conditions and Boolean Logic\n\nIn Python, you can nest `if` statements inside each other to create complex logical paths. For example:\n\n```python\nx = 10\ny = 5\nif x > 0:\n    if y > 0:\n        print('Both are positive')\n```\n\n#### Boolean Operators\n- `and`: True if both conditions are true\n- `or`: True if at least one condition is true\n- `not`: Inverts the boolean value\n\nCombining these allows you to express complex ideas concisely. Remember to use parentheses to group logic for better readability." },
        ],
      },
      {
        title: "Functions & Modules",
        duration: "5 hours",
        content: `# Functions & Modules

Functions allow you to write reusable blocks of code. Instead of repeating logic, you define it once and call it whenever needed.

---

## 1. Defining Functions

Use the \`def\` keyword followed by the function name and parentheses.

\`\`\`python
def greet(name):
    print(f"Hello, {name}!")
\`\`\`

### Calling a Function
\`\`\`python
greet("Alice")
\`\`\`

---

## 2. Return Values

Functions can send results back to the caller using the \`return\` statement.

\`\`\`python
def add(a, b):
    return a + b

result = add(10, 5)
\`\`\`

---

## 3. Modules

Modules are Python files containing code that you can include in other programs. This helps organize large projects.

### Built-in Modules
Python comes with many useful modules like \`math\`, \`random\`, and \`datetime\`.
\`\`\`python
import math
print(math.sqrt(16))
\`\`\`

### Custom Modules
You can import your own \`.py\` files as modules.

---

## Summary
Functions make your code **DRY** (Don't Repeat Yourself), and modules help you keep your project structured and manageable.`,
        lessons: [
          { title: "Defining & Calling Functions", duration: "25 min", type: "video", content: "### Function Fundamentals\n\nFunctions are reusable blocks of code. You define them with the `def` keyword.\n\n```python\ndef greet(name):\n    print(f'Hello, {name}!')\n\ngreet('Student')\n```" },
          { title: "Parameters, Return Values & Scope", duration: "30 min", type: "video", content: "### Advanced Functions\n\n#### Return Values\nFunctions can send back data using `return`.\n```python\ndef add(a, b):\n    return a + b\n```\n\n#### Scope\nVariables defined inside a function are 'local' and cannot be accessed outside." },
          { title: "Lambda Functions & Map/Filter", duration: "20 min", type: "reading", content: "### Lambda Functions\n\nLambda functions are small anonymous functions defined with the `lambda` keyword. They can have any number of arguments but only one expression.\n\n```python\nadd = lambda x, y: x + y\nprint(add(5, 3))  # Output: 8\n```\n\n#### Map and Filter\n- `map(function, iterable)`: Applies a function to all items in an input list.\n- `filter(function, iterable)`: Creates a list of elements for which a function returns true." },
          { title: "Build a Calculator Function", duration: "45 min", type: "exercise", content: "### Project: Math Utility\n\nCreate a function that takes two numbers and an operator (+, -, *, /) and returns the result. Handle division by zero!" },
          { title: "Importing & Creating Modules", duration: "25 min", type: "video", content: "### Modular Code\n\nModules allow you to organize code into separate files. Use `import` to bring in functionality from other files or standard libraries like `math` or `random`.\n\n```python\nimport math\nprint(math.sqrt(16))  # 4.0\n```" },
        ],
      },
      {
        title: "Data Structures",
        duration: "6 hours",
        content: `# Data Structures

Data structures are formats for organizing, managing, and storing data. Python provides several powerful built-in structures.

---

## 1. Lists

Lists are ordered, mutable (changeable) collections.
\`\`\`python
fruits = ["apple", "banana", "cherry"]
fruits.append("orange")
print(fruits[0]) # apple
\`\`\`

---

## 2. Tuples

Tuples are ordered and **immutable** (cannot be changed).
\`\`\`python
coordinates = (10.5, 20.0)
\`\`\`

---

## 3. Dictionaries

Dictionaries store data in **key-value** pairs.
\`\`\`python
student = {
    "name": "Navin",
    "age": 21,
    "course": "Python"
}
print(student["name"])
\`\`\`

---

## 4. Sets

Sets are unordered collections of **unique** elements.
\`\`\`python
numbers = {1, 2, 3, 3, 4}
print(numbers) # {1, 2, 3, 4}
\`\`\`

---

## Summary
Choosing the right data structure is crucial for writing efficient and readable code.`,
        lessons: [
          { title: "Lists & Tuples", duration: "30 min", type: "video", content: "### Collections\n\n#### Lists\nMutable, ordered sequences. You can change them.\n`items = ['apple', 'banana']`\n\n#### Tuples\nImmutable, ordered sequences. Fixed once created.\n`coords = (10, 20)`" },
          { title: "Dictionaries & Sets", duration: "30 min", type: "video", content: "### Key-Value and Unique Data\n\n#### Dictionaries\nStore data in pairs.\n`user = {'name': 'John', 'age': 30}`\n\n#### Sets\nUnordered collections of unique elements.\n`unique_ids = {101, 102, 103}`" },
          { title: "List Comprehensions", duration: "20 min", type: "reading", content: "### List Comprehensions\n\nList comprehensions provide a concise way to create lists. Common applications are to make new lists where each element is the result of some operations applied to each member of another sequence or iterable.\n\n```python\nsquares = [x**2 for x in range(10)]\n# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]\n```" },
          { title: "Data Structures Practice", duration: "50 min", type: "exercise", content: "### Collection Challenges\n\n1. Create a list of 5 cities and print the 3rd one.\n2. Store contact info for 3 friends in a dictionary.\n3. Find common elements between two sets." },
        ],
      },
      {
        title: "File I/O & Error Handling",
        duration: "4 hours",
        content: `# File I/O & Error Handling

Learn how to interact with the file system and how to handle unexpected errors gracefully.

---

## 1. Working with Files

Use the \`open()\` function to read from or write to files. It's best practice to use the \`with\` statement to handle files safely.

### Reading a File
\`\`\`python
with open("data.txt", "r") as file:
    content = file.read()
\`\`\`

### Writing to a File
\`\`\`python
with open("output.txt", "w") as file:
    file.write("Hello Python!")
\`\`\`

---

## 2. Error Handling (Exceptions)

Exceptions are errors that happen during execution. Use \`try\` and \`except\` blocks to prevent your program from crashing.

\`\`\`python
try:
    num = int(input("Enter a number: "))
    result = 10 / num
except ValueError:
    print("That's not a valid number!")
except ZeroDivisionError:
    print("You cannot divide by zero!")
finally:
    print("Execution finished.")
\`\`\`

---

## Summary
File handling allows your data to persist, and error handling makes your applications robust and user-friendly.`,
        lessons: [
          { title: "Reading & Writing Files", duration: "25 min", type: "video", content: "### Working with Files\n\nUse the `open()` function to work with external files.\n\n```python\nwith open('data.txt', 'r') as f:\n    content = f.read()\n```\n\nThe `with` statement ensures the file is closed automatically." },
          { title: "Working with CSV & JSON", duration: "30 min", type: "video", content: "### Structured Data Files\n\nPython has built-in modules for common formats:\n- `import csv` for spreadsheets.\n- `import json` for web data." },
          { title: "Try/Except & Error Handling", duration: "25 min", type: "video", content: "### Prevent Crashes\n\nUse `try` and `except` to handle errors gracefully.\n\n```python\ntry:\n    res = 10 / 0\nexcept ZeroDivisionError:\n    print('Cannot divide by zero!')\n```" },
          { title: "Build a File Processing Script", duration: "45 min", type: "exercise", content: "### Final Project: Log Analyzer\n\nWrite a script that reads a text file line by line and counts how many times a specific word appears. Handle the 'File Not Found' error." },
        ],
      },
    ],
    tasks: [
      {
        title: "Build a Calculator",
        description: "Create a command-line calculator that supports addition, subtraction, multiplication, division, and handles edge cases like division by zero.",
        difficulty: "easy",
        estimatedTime: "1 hour",
        skills: ["Functions", "Input/Output", "Error Handling"],
        content: `### Task: Build a Python Calculator

In this task, you will create a versatile command-line calculator. This will help you practice functions, user input, and basic error handling.

#### Requirements:
1. **User Input**: Ask the user for two numbers and an operator (+, -, *, /).
2. **Operations**: Implement a function for each operation.
3. **Logic**: Use if/elif/else to call the correct function based on the operator.
4. **Edge Cases**: Prevent the program from crashing if the user tries to divide by zero.
5. **Looping**: Allow the user to perform multiple calculations without restarting the program.

#### Example Code Snippet:
\`\`\`python
def add(x, y):
    return x + y

# Your logic here...
\`\`\``,
      },
      {
        title: "Student Grade Manager",
        description: "Build a program that reads student grades from a CSV file, calculates averages, finds the highest/lowest scores, and generates a summary report.",
        difficulty: "medium",
        estimatedTime: "2 hours",
        skills: ["File I/O", "Dictionaries", "Data Processing"],
        content: `### Task: Student Grade Manager

You will build a system to process academic data from a file. This is a common real-world scenario for data automation.

#### Requirements:
1. **File Reading**: Read a CSV file (\`students.csv\`) where each line is \`Name,Grade\`.
2. **Data Structure**: Store this data in a dictionary for easy access.
3. **Calculations**: Compute the class average, the highest grade, and the lowest grade.
4. **Report Generation**: Write these results into a new text file called \`report.txt\`.

#### Bonus Challenge:
Add functionality to search for a specific student's grade by their name.`,
      },
      {
        title: "Password Strength Checker",
        description: "Create a function that evaluates password strength based on length, character variety (uppercase, lowercase, digits, special chars), and common patterns.",
        difficulty: "easy",
        estimatedTime: "45 min",
        skills: ["Strings", "Conditionals", "Functions"],
        content: `### Task: Password Strength Checker

Security is paramount! Build a tool that gives users feedback on their chosen password.

#### Criteria:
- **Weak**: Length < 8 characters.
- **Medium**: Length >= 8 but lacks numbers or special characters.
- **Strong**: Length >= 8, includes uppercase, lowercase, numbers, and special characters (!@#$%^&*).

#### Instructions:
1. Create a function \`check_password(pwd)\`.
2. Use string methods like \`.isupper()\`, \`.islower()\`, and \`.isdigit()\` to inspect the content.
3. Print a helpful message to the user explaining why their password was rated a certain way.`,
      },
      {
        title: "Contact Book Application",
        description: "Build a contact book that stores names, phone numbers, and emails. Support add, search, update, delete operations with data persisted to a JSON file.",
        difficulty: "hard",
        estimatedTime: "3 hours",
        skills: ["File I/O", "JSON", "CRUD Operations", "Data Structures"],
        content: `### Task: Contact Book Application (Persistent)

This project combines data structures with file persistence using the JSON format.

#### Features to Implement:
1. **Persistence**: Load existing contacts from \`contacts.json\` on startup and save changes back to it.
2. **CRUD Operations**:
   - **Create**: Add a new contact with name, phone, and email.
   - **Read**: Search for a contact by name.
   - **Update**: Change the phone or email of an existing contact.
   - **Delete**: Remove a contact.
3. **User Interface**: Create a simple menu-driven loop in the terminal.

#### Key Modules:
\`\`\`python
import json
import os
\`\`\``,
      },
    ],
    assessments: [
      {
        title: "Python Data Types & Syntax Quiz",
        type: "quiz",
        description: "Test your understanding of Python variables, data types, operators, and basic syntax rules.",
        questions: 20,
        passingScore: 70,
      },
      {
        title: "Control Flow & Functions Quiz",
        type: "quiz",
        description: "Evaluate your knowledge of conditionals, loops, function definitions, and scope.",
        questions: 25,
        passingScore: 75,
      },
      {
        title: "CLI Todo Application",
        type: "project",
        description: "Build a fully functional command-line todo application with persistent storage.",
        deliverables: [
          "Add, complete, and delete tasks",
          "Save/load tasks from a JSON file",
          "Filter tasks by status (pending/completed)",
          "Display tasks in a formatted table",
          "Include input validation and error handling",
        ],
      },
    ],
  },
  {
    id: "fullstack-web-dev",
    title: "Full-Stack Web Development Bootcamp",
    description: "Build complete web applications using React, Node.js, Express, and MongoDB. From frontend to backend mastery.",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80",
    level: "intermediate",
    duration: "12 weeks",
    lessons: 78,
    students: 8934,
    rating: 4.9,
    instructor: "James Rodriguez",
    category: "Web Development",
    curriculum: [
      {
        title: "Frontend Fundamentals",
        duration: "4 hours",
        content: `# Frontend Fundamentals

The foundation of every web page. Learn how to structure content with HTML and style it with basic CSS.

---

## 1. HTML (HyperText Markup Language)
HTML provides the structure of the web. It uses **tags** to define elements like headings, paragraphs, links, and images.

### Key Elements
- \`<h1>\` to \`<h6>\`: Headings
- \`<p>\`: Paragraphs
- \`<a>\`: Hyperlinks
- \`<img>\`: Images

---

## 2. CSS (Cascading Style Sheets)
CSS makes your plain HTML look beautiful. It controls colors, fonts, spacing, and layouts.

### CSS Selectors
Select elements by tag, class (\`.\`), or ID (\`#\`).
\`\`\`css
p {
    color: blue;
}
.highlight {
    background: yellow;
}
\`\`\`

---

## 3. The Box Model
Every element on a web page is a box. Understanding margins, borders, padding, and content is essential for layout design.

---

## Summary
By the end of this session, you'll be able to create static, well-structured, and styled web pages.`,
        lessons: [
          { title: "HTML5 Semantic Elements", duration: "30 min", type: "video", content: "### Semantic HTML\n\nSemantic elements clearly describe their meaning to both the browser and the developer.\n\n#### Key Elements\n- `<header>`: Introductory content\n- `<nav>`: Navigation links\n- `<main>`: Main content of the document\n- `<article>`: Self-contained composition\n- `<section>`: Generic standalone section\n- `<footer>`: Footer information\n\nUsing these improves SEO and accessibility." },
          { title: "CSS Flexbox & Grid Deep Dive", duration: "45 min", type: "video", content: "### Layout Mastery\n\n#### Flexbox\nDesigned for one-dimensional layouts (row or column).\n- `display: flex`\n- `justify-content`: Horizontal alignment\n- `align-items`: Vertical alignment\n\n#### Grid\nDesigned for two-dimensional layouts.\n- `display: grid`\n- `grid-template-columns`: Define columns" },
          { title: "Responsive Design Patterns", duration: "30 min", type: "reading", content: "### Mobile First Design\n\nResponsive design ensures your site looks great on all devices.\n\n#### Media Queries\n```css\n@media (max-width: 768px) {\n  .container {\n    flex-direction: column;\n  }\n}\n```\n\n#### Fluid Layouts\nUse `%`, `vw`, `vh`, and `rem` instead of fixed pixel values." },
          { title: "Build a Responsive Landing Page", duration: "60 min", type: "exercise", content: "### Practice: Landing Page\n\nCreate a layout with a header, a 3-column feature section, and a footer. Use Flexbox for the header and Grid for the features. Ensure it stacks on mobile." },
        ],
      },
      {
        title: "Frontend Frameworks (React)",
        duration: "7 hours",
        content: `# Frontend Frameworks (React)

React is the world's most popular library for building user interfaces. It uses a component-based architecture.

---

## 1. Components & Props
Break your UI into small, reusable pieces called components. Pass data between them using props.

---

## 2. State & Hooks
State allows components to remember data. Use the \`useState\` hook for local state and \`useEffect\` for side effects.

---

## 3. Virtual DOM
Learn how React efficiently updates the UI by only re-rendering the parts that changed.

---

## Summary
React's declarative approach makes it easier to build and maintain complex web applications.`,
        lessons: [
          { title: "React Components & JSX", duration: "30 min", type: "video", content: "### React Basics\n\nReact is a library for building UIs using components.\n\n#### JSX\nJavaScript XML allows you to write HTML-like code inside JS.\n\n```jsx\nfunction Welcome() {\n  return <h1>Hello, World!</h1>;\n}\n```" },
          { title: "State Management with useState & useReducer", duration: "40 min", type: "video", content: "### Managing Data\n\n#### useState\nFor simple state tracking.\n`const [count, setCount] = useState(0);`\n\n#### useReducer\nFor complex state logic.\n`const [state, dispatch] = useReducer(reducer, initialState);`" },
          { title: "React Router & Navigation", duration: "35 min", type: "video", content: "### Single Page Apps\n\nReact Router enables navigation without page refreshes.\n\n```jsx\n<BrowserRouter>\n  <Routes>\n    <Route path='/' element={<Home />} />\n  </Routes>\n</BrowserRouter>\n```" },
          { title: "Build a Multi-Page React App", duration: "90 min", type: "exercise", content: "### Practice: Navigation App\n\nBuild a small app with a Home, About, and Contact page. Use `Link` for navigation and `useParams` to create dynamic routes like `/profile/:id`." },
          { title: "API Integration with Fetch & Axios", duration: "30 min", type: "video", content: "### Data from Servers\n\nUse `useEffect` to fetch data when a component mounts.\n\n```jsx\nuseEffect(() => {\n  fetch('api/data')\n    .then(res => res.json())\n    .then(setData);\n}, []);\n```" },
        ],
      },
      {
        title: "Intermediate Styling & Responsive Design",
        duration: "5 hours",
        content: `# Intermediate Styling & Responsive Design

Modern web design requires pages to look great on all devices, from mobile phones to giant monitors.

---

## 1. Flexbox
A powerful 1D layout model. It allows items to grow and shrink to fill space efficiently.
\`\`\`css
.container {
    display: flex;
    justify-content: space-around;
}
\`\`\`

---

## 2. CSS Grid
The ultimate 2D layout system. Use it to create complex, table-like layouts with ease.

---

## 3. Responsive Web Design
Mobile-first is the standard. Use **Media Queries** to apply different styles based on screen size.
\`\`\`css
@media (max-width: 600px) {
    .menu {
        display: none;
    }
}
\`\`\`

---

## Summary
Mastering layout systems and responsiveness is the key to building professional-grade user interfaces.`,
        lessons: [
          { title: "Advanced Flexbox Techniques", duration: "30 min", type: "video", content: "### Flexbox Deep Dive\n\nExplore advanced flexbox properties like `flex-grow`, `flex-shrink`, `flex-basis`, and `align-self` to create complex one-dimensional layouts." },
          { title: "CSS Grid Layouts", duration: "45 min", type: "video", content: "### Two-Dimensional Layouts\n\nMaster CSS Grid for powerful two-dimensional layouts. Learn `grid-template-columns`, `grid-template-rows`, `grid-area`, and `gap`." },
          { title: "Media Queries & Breakpoints", duration: "30 min", type: "video", content: "### Adapting to Devices\n\nImplement responsive design using media queries. Understand common breakpoints and mobile-first development strategies." },
          { title: "Responsive Images & Typography", duration: "25 min", type: "reading", content: "### Fluid Content\n\nLearn techniques for responsive images (`srcset`, `picture` element) and fluid typography using `rem`, `em`, and `vw` units." },
          { title: "Build a Responsive Portfolio Page", duration: "60 min", type: "exercise", content: "### Practice: Responsive Portfolio\n\nCreate a multi-section portfolio page that uses Flexbox for navigation, Grid for a project gallery, and media queries to adapt to mobile and tablet views." },
        ],
      },
      {
        title: "Dynamic Web with JavaScript",
        duration: "6 hours",
        content: `# Dynamic Web with JavaScript

JavaScript brings your web pages to life. It allows for interaction, data fetching, and real-time updates without reloading the page.

---

## 1. The DOM (Document Object Model)
JavaScript interacts with HTML through the DOM. You can select elements, change their content, and listen for events.
\`\`\`javascript
document.querySelector("button").addEventListener("click", () => {
    alert("Button clicked!");
});
\`\`\`

---

## 2. Asynchronous JavaScript
Modern web apps rely on fetching data from APIs. Learn to use \`fetch\`, \`Promises\`, and \`async/await\`.

---

## 3. ES6+ Features
Master modern syntax: arrow functions, template literals, destructuring, and spread/rest operators.

---

## Summary
JavaScript is the most important skill for a frontend developer. It transforms static documents into interactive applications.`,
        lessons: [
          { title: "Node.js Fundamentals", duration: "30 min", type: "video", content: "### Backend with JavaScript\n\nNode.js is a runtime that allows JavaScript to run on the server. Key features:\n- Event-driven\n- Non-blocking I/O\n- NPM (Node Package Manager)" },
          { title: "Express.js Routing & Middleware", duration: "40 min", type: "video", content: "### Express Framework\n\nExpress simplifies server creation.\n\n```javascript\nconst app = express();\napp.use(express.json()); // Middleware\napp.get('/', (req, res) => res.send('Hi!'));\n```" },
          { title: "RESTful API Design Principles", duration: "25 min", type: "reading", content: "### API Rules\n\nREST (Representational State Transfer) guidelines:\n- Use HTTP verbs: GET, POST, PUT, DELETE\n- Statless communication\n- Use JSON for data exchange" },
          { title: "Build a REST API from Scratch", duration: "75 min", type: "exercise", content: "### Practice: Todo API\n\nCreate an Express server that handles CRUD operations for a Todo list stored in memory. Test it using Postman or Thunder Client." },
        ],
      },
      {
        title: "Backend & Database Integration",
        duration: "6 hours",
        content: `# Backend & Database Integration

A full-stack app isn't complete without a server and a database to store user data.

---

## 1. Node.js & Express
Learn to build web servers and RESTful APIs using JavaScript on the backend.

---

## 2. Databases (SQL vs NoSQL)
Explore the differences between relational databases like PostgreSQL and document-based databases like MongoDB.

---

## 3. Authentication & Security
Secure your app with JWT (JSON Web Tokens), password hashing, and CORS protection.

---

## Summary
This session connects your frontend to the real world, enabling data persistence and user management.`,
        lessons: [
          { title: "MongoDB Basics & CRUD Operations", duration: "35 min", type: "video", content: "### NoSQL Databases\n\nMongoDB stores data in flexible, JSON-like documents.\n\n#### Key Commands\n- `db.collection.insertOne()`\n- `db.collection.find()`\n- `db.collection.updateMany()`" },
          { title: "Mongoose ODM & Schema Design", duration: "40 min", type: "video", content: "### Mongoose\n\nAn Object Data Modeling (ODM) library for MongoDB and Node.js.\n\n```javascript\nconst userSchema = new mongoose.Schema({ name: String });\nconst User = mongoose.model('User', userSchema);\n```" },
          { title: "Data Modeling Best Practices", duration: "20 min", type: "reading", content: "### Database Design\n\nWhen modeling data:\n- Decide between Embedding vs Referencing (Linking) datasets.\n- Use indexes for performance.\n- Validate data at the schema level." },
          { title: "Connect API to MongoDB", duration: "60 min", type: "exercise", content: "### Practice: Database Connection\n\nUpdate your Todo API to store tasks in MongoDB instead of memory. Use Mongoose to define the task schema and model." },
        ],
      },
      {
        title: "Authentication & Deployment",
        duration: "5 hours",
        lessons: [
          { title: "JWT Authentication Flow", duration: "35 min", type: "video", content: "### Secure Access\n\nJSON Web Tokens are used for stateless authentication.\n1. User logs in.\n2. Server returns a JWT.\n3. Client sends JWT in headers for future requests." },
          { title: "Implementing Auth Middleware", duration: "30 min", type: "video", content: "### Protecting Routes\n\nCreate a function that verifies the JWT before allowing access to a route.\n\n```javascript\nconst protect = (req, res, next) => {\n  const token = req.headers.authorization;\n  // verify token...\n  next();\n};\n```" },
          { title: "Deploying to Vercel & Railway", duration: "40 min", type: "video", content: "### Going Live\n\n- **Vercel**: Best for frontend (React).\n- **Railway/Heroku**: Best for backend (Node/Mongo)." },
          { title: "CI/CD Pipeline Setup", duration: "25 min", type: "reading", content: "### DevOps Basics\n\nContinuous Integration and Continuous Deployment (CI/CD) automate the testing and deployment of your code using tools like GitHub Actions." },
        ],
      },
    ],
    tasks: [
      {
        title: "Build a REST API",
        description: "Create a fully functional RESTful API with Express.js supporting CRUD operations, input validation, error handling, and proper HTTP status codes.",
        difficulty: "medium",
        estimatedTime: "3 hours",
        skills: ["Express.js", "REST API", "Middleware", "Validation"],
        content: `### Task: Build a REST API with Express

In this task, you will create the backbone of a web application: a RESTful API.

#### Requirements:
1. **Setup**: Initialize a Node.js project and install \`express\`.
2. **Endpoints**:
   - \`GET /api/tasks\`: Fetch all tasks.
   - \`POST /api/tasks\`: Create a new task.
   - \`PUT /api/tasks/:id\`: Update an existing task.
   - \`DELETE /api/tasks/:id\`: Remove a task.
3. **Validation**: Use a library like \`Joi\` or simple if-statements to ensure the request body contains valid data.
4. **Status Codes**: Return \`201 Created\` for success, \`400 Bad Request\` for validation errors, and \`404 Not Found\` for missing resources.

#### Tools Provided:
Use physical RAM (an array in your code) as a temporary database for this task.`,
      },
      {
        title: "React Dashboard with Charts",
        description: "Build an interactive admin dashboard with React, featuring data visualization charts, sortable tables, and a responsive sidebar layout.",
        difficulty: "hard",
        estimatedTime: "5 hours",
        skills: ["React", "Charts", "State Management", "CSS Grid"],
        content: `### Task: React Admin Dashboard

Create a professional dashboard to visualize business data.

#### Requirements:
1. **Layout**: Use CSS Grid or Flexbox to create a sidebar and a main content area.
2. **Components**:
   - **StatCard**: Display quick metrics like "Total Revenue" or "Active Users".
   - **RevenueChart**: Use \`recharts\` or \`chart.js\` to show a line graph of growth.
   - **UserTable**: Display a list of users with sorting functionality by name or date.
3. **Interactivity**: Implement a toggle for the sidebar's visibility on smaller screens.
4. **State**: Manage the dashboard's "global" settings (like time range) using React Context.`,
      },
      {
        title: "User Authentication System",
        description: "Implement a complete auth system with registration, login, JWT tokens, protected routes, and password hashing using bcrypt.",
        difficulty: "hard",
        estimatedTime: "4 hours",
        skills: ["JWT", "bcrypt", "Express Middleware", "Security"],
        content: `### Task: Full-Stack Authentication

Security is the most critical part of a web app. Build a secure login flow from scratch.

#### Requirements:
1. **Password Hashing**: Use \`bcrypt\` to hash passwords before saving them to your "database".
2. **JWT Issuance**: On successful login, generate a JSON Web Token containing the user's ID.
3. **Protected Middleware**: Create an \`isAuth\` middleware that checks the \`Authorization\` header for a valid token.
4. **Frontend Integration**: Build a simple React login form that stores the token in \`localStorage\` or a cookie on success.`,
      },
      {
        title: "Responsive Product Listing",
        description: "Create a product listing page with search, filters, sorting, pagination, and responsive card layout that pulls data from your API.",
        difficulty: "medium",
        estimatedTime: "2.5 hours",
        skills: ["React", "API Integration", "CSS", "UX"],
        content: `### Task: Responsive E-commerce UI

Build the product discovery part of an online store.

#### Requirements:
1. **Data Fetching**: Use \`useEffect\` and \`fetch\` (or \`axios\`) to get data from a placeholder API like JSONPlaceholder or your own local server.
2. **Filtering**: Add a text input to search for products by title and a dropdown to filter by category.
3. **Grid Layout**: Ensure the products are displayed in a responsive grid (1 column on mobile, 3-4 columns on desktop).
4. **Performance**: Use \`useMemo\` to optimize the filtering logic so it doesn't run unnecessarily on every render.`,
      },
    ],
    assessments: [
      {
        title: "HTTP & REST Principles Quiz",
        type: "quiz",
        description: "Test your knowledge of HTTP methods, status codes, REST conventions, and API design best practices.",
        questions: 30,
        passingScore: 75,
      },
      {
        title: "React Lifecycle & Hooks Quiz",
        type: "quiz",
        description: "Evaluate your understanding of component lifecycle, hooks, state management, and React rendering.",
        questions: 25,
        passingScore: 70,
      },
      {
        title: "Full-Stack Blog Platform",
        type: "project",
        description: "Build a complete blog platform with React frontend and Node.js/Express backend.",
        deliverables: [
          "User registration and login with JWT",
          "Create, edit, and delete blog posts (Markdown support)",
          "Comment system with nested replies",
          "Tag-based filtering and search",
          "Responsive design with dark mode toggle",
          "Deployed to production with CI/CD",
        ],
      },
    ],
  },
  {
    id: "javascript-mastery",
    title: "JavaScript: The Complete Guide",
    description: "Deep dive into JavaScript including ES6+, async programming, DOM manipulation, and modern frameworks.",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80",
    level: "beginner",
    duration: "6 weeks",
    lessons: 52,
    students: 23150,
    rating: 4.7,
    instructor: "Emily Watson",
    category: "JavaScript",
    curriculum: [
      {
        title: "JavaScript Basics & History",
        duration: "3 hours",
        content: `# JavaScript Basics & History

JavaScript is the programming language of the web. It's used by 98% of websites to add interactive behavior.

---

## 1. History of JavaScript
Created in just 10 days by Brendan Eich in 1995, JavaScript has evolved from a simple scripting language (LiveScript) to a powerful, multi-paradigm language that runs on browsers and servers alike.

---

## 2. Variables & Data Types
JS is dynamically typed. Learn about \`let\`, \`const\`, and the legacy \`var\`, along with primary types like String, Number, Boolean, Null, and Undefined.

---

## 3. Basic Arithmetic & Comparison
Master basic operations and the famous (or infamous) triple equality (\`===\`) versus double equality (\`==\`).

---

## Summary
Building a solid understanding of the foundation of JavaScript is critical for your journey into modern frontend frameworks.`,
        lessons: [
          { title: "Variables: var, let, const", duration: "20 min", type: "video", content: "### Variable Declaration\n\nJavaScript has three ways to declare variables:\n- **var**: Functional scope, hoisted. (Avoid in modern JS)\n- **let**: Block scope, mutable. (Preferred for changing values)\n- **const**: Block scope, immutable. (Preferred for constants)\n\nUse `const` by default, and `let` only if you need to reassign the value." },
          { title: "Primitive vs Reference Types", duration: "25 min", type: "video", content: "### Value vs Reference\n\n#### Primitives\nStored by value. Includes: String, Number, Boolean, Null, Undefined, Symbol, BigInt.\n\n#### Reference types\nStored by reference (memory address). Includes: Objects, Arrays, Functions.\n\n```javascript\nlet a = { name: 'John' };\nlet b = a;\nb.name = 'Doe';\nconsole.log(a.name); // 'Doe' - both point to same object\n```" },
          { title: "Type Coercion & Equality", duration: "15 min", type: "reading", content: "### Truthy and Falsy\n\nJavaScript will automatically convert types in certain contexts.\n\n#### Equality Operators\n- `==` (Loose): Checks value after type coercion.\n- `===` (Strict): Checks both value and type without coercion. (Always use this!)\n\n#### Falsy Values\n`false`, `0`, `''`, `null`, `undefined`, `NaN`." },
          { title: "Practice: Type Challenges", duration: "30 min", type: "exercise", content: "### Practice: Logic Quiz\n\nPredict the output of the following:\n1. `5 == '5'`\n2. `5 === '5'`\n3. `true + 1`\n4. `![]` (Hint: arrays are truthy objects)" },
        ],
      },
      {
        title: "Modern ES6+ & Functional Programming",
        duration: "5 hours",
        content: `# Modern ES6+ & Functional Programming

The ECMAScript 2015 update (ES6) brought massive improvements to the language, making it more expressive and easier to read.

---

## 1. Arrow Functions & Template Literals
Clean up your syntax with \`() => {}\` and \`\`\` \`backticks\` \`\`\`.

---

## 2. Destructuring & Rest/Spread
Easily unpack values from arrays or objects and handle variable amounts of data with the spread operator (\`...\`).

---

## 3. Functional Programming Basics
Learn to treat data as immutable and use pure functions. Master powerful array methods like \`.map()\`, \`.filter()\`, and \`.reduce()\`.

---

## Summary
Modern JavaScript development relies heavily on these patterns. They are the backbone of React and other modern frameworks.`,
        lessons: [
          { title: "Function Declarations vs Expressions", duration: "20 min", type: "video", content: "### Defining Functions\n\n#### Declaration\nHoisted to the top of the scope.\n`function add(a, b) { return a + b; }`\n\n#### Expression\nNot hoisted. Treated like any other variable.\n`const add = function(a, b) { return a + b; };`" },
          { title: "Arrow Functions & 'this' Keyword", duration: "30 min", type: "video", content: "### Modern Functions\n\nArrow functions provide a concise syntax and don't have their own `this` binding (they inherit from parent scope).\n\n```javascript\nconst greet = name => `Hello ${name}`;\n```" },
          { title: "Closures Explained", duration: "25 min", type: "video", content: "### Closures\n\nA closure is the combination of a function and the lexical environment within which that function was declared.\n\n```javascript\nfunction outer() {\n  const secret = 'I am a secret';\n  return function inner() {\n    console.log(secret);\n  };\n}\n```\nThe `inner` function 'closes over' the `secret` variable." },
          { title: "Higher-Order Functions: map, filter, reduce", duration: "35 min", type: "video", content: "### Functional Methods\n\n- `map`: Transforms each element.\n- `filter`: Keeps elements that match a condition.\n- `reduce`: Combines all elements into a single value." },
          { title: "Closure & HOF Challenge", duration: "40 min", type: "exercise", content: "### Practice: Data Transformer\n\nWrite a function that takes a list of numbers and returns a function that, when called, returns the sum of all elements that are greater than a provided threshold." },
        ],
      },
      {
        title: "DOM Manipulation",
        duration: "5 hours",
        lessons: [
          { title: "Selecting & Modifying Elements", duration: "25 min", type: "video", content: "### The DOM\n\nDocument Object Model allows JS to change the webpage.\n- `document.querySelector('#id')`: Selects first match.\n- `element.textContent`: Changes text.\n- `element.style.color`: Changes CSS." },
          { title: "Event Listeners & Event Delegation", duration: "30 min", type: "video", content: "### Interactivity\n\n#### Event Listeners\n`btn.addEventListener('click', () => { ... })`\n\n#### Event Delegation\nAdding a single listener to a parent instead of many to children. Extremely efficient for large lists." },
          { title: "Creating Dynamic UI Components", duration: "35 min", type: "video", content: "### Building with Code\n\nUse `document.createElement('div')` to build UI elements dynamically. Remember to `appendChild` to put them in the document!" },
          { title: "Build an Interactive Quiz UI", duration: "60 min", type: "exercise", content: "### Practice: Mini Quiz App\n\nUse the DOM API to build a quiz where clicking an answer highlights it green/red and updates a score counter at the top of the page." },
        ],
      },
      {
        title: "Asynchronous JavaScript & APIs",
        duration: "6 hours",
        content: `# Asynchronous JavaScript & APIs

Applications feel much faster when they don't block the main thread. Learn how JavaScript handles tasks that take time, like network requests.

---

## 1. The Event Loop
Understand how JS manages the Call Stack, Web APIs, and the Callback Queue.

---

## 2. Promises & Fetch API
Say goodbye to "Callback Hell". Use Promises to handle success and failure cases cleanlily.
\`\`\`javascript
fetch('/api/data')
  .then(resp => resp.json())
  .catch(err => console.error(err));
\`\`\`

---

## 3. Async/Await
A modern, synchronous-feeling way to write asynchronous code. It's the standard for modern JS projects.

---

## Summary
Mastering async patterns allows you to build responsive applications that can communicate with data servers globally.`,
        lessons: [
          { title: "Callbacks & the Event Loop", duration: "25 min", type: "video", content: "### Modern JS Runtime\n\nJavaScript is single-threaded but handles async tasks via the **Event Loop**. Callbacks are functions passed to other functions to be run later (e.g., after a timer)." },
          { title: "Promises & Promise Chaining", duration: "30 min", type: "video", content: "### Handling Future Data\n\nPromises represent a value that might be available now, later, or never. They avoid 'callback hell'.\n`fetchData().then(res => ...).catch(err => ...)`" },
          { title: "Async/Await Deep Dive", duration: "30 min", type: "video", content: "### Modern Async Syntax\n\n`async/await` makes async code look and behave like synchronous code, making it much easier to read and maintain." },
          { title: "Fetch API & Error Handling", duration: "25 min", type: "video", content: "### External Data\n\n`fetch()` is the native way to make network requests. Always wrap in `try/catch` and check `response.ok`!" },
          { title: "Build an API Data Fetcher", duration: "50 min", type: "exercise", content: "### Practice: User List\n\nFetch a list of users from JSONPlaceholder and display their names and emails in a styled grid on the page." },
        ],
      },
      {
        title: "Advanced Patterns (Closure, Prototypal Inheritance)",
        duration: "4 hours",
        content: `# Advanced Patterns

Go beyond basic syntax and understand the inner workings of the JavaScript engine.

---

## 1. Closures & Scopes
A closure gives you access to an outer function's scope from an inner function. It's the secret to data privacy in JS.

---

## 2. The 'this' Keyword & Context
This is often the most confusing part of JS. Learn how \`this\` changes depending on how a function is called (strict mode vs regular, methods vs global).

---

## 3. Prototypal Inheritance
JavaScript uses prototypes, not traditional classes (though the \`class\` keyword exists as syntactic sugar). Understand how objects inherit properties from other objects.

---

## Summary
These core concepts differentiate a JavaScript 'user' from a JavaScript 'expert'. Mastery here is essential for senior developer roles.`,
        lessons: [
          { title: "Destructuring & Spread Operator", duration: "20 min", type: "video", content: "### Modern Syntax Shortcuts\n\n#### Destructuring\n`const { name } = person;` - Pull properties out of objects.\n\n#### Spread (`...`)\n`const newArr = [...oldArr, newItem];` - Copy or expand arrays/objects." },
          { title: "Template Literals & Modules", duration: "20 min", type: "video", content: "### Organization\n\n#### Template Literals\n`` `Hello ${name}` `` - Dynamic strings.\n\n#### Modules\n`export const x = 5;` and `import { x } from './file';` - Split code across files." },
          { title: "Classes & Prototypal Inheritance", duration: "30 min", type: "video", content: "### OOP in JS\n\nJavaScript uses prototypal inheritance. `class` is mostly 'syntactic sugar' over this system.\n\n```javascript\nclass User {\n  constructor(name) { this.name = name; }\n  greet() { ... }\n}\n```" },
          { title: "Optional Chaining & Nullish Coalescing", duration: "15 min", type: "reading", content: "### Modern JS Operators\n\n#### Optional Chaining (`?.`)\n\nThe optional chaining operator (`?.`) allows you to read the value of a property located deep within a chain of connected objects without having to check that each reference in the chain is valid.\n\n```javascript\nconst adventurer = { name: 'Alice', cat: { name: 'Dinah' } };\nconst dogName = adventurer.dog?.name; // undefined instead of error\n```\n\n#### Nullish Coalescing (`??`)\n\nThe nullish coalescing operator (`??`) is a logical operator that returns its right-hand side operand when its left-hand side operand is `null` or `undefined`." },
          { title: "ES6+ Refactoring Challenge", duration: "40 min", type: "exercise", content: "### Practice: Modernization\n\nTake a piece of legacy JS code (using `var`, string concatenation, and complex if-checks for nulls) and refactor it using ES6+ features." },
        ],
      },
    ],
    tasks: [
      {
        title: "Interactive Quiz Game",
        description: "Build a DOM-based quiz game with multiple choice questions, score tracking, timer, and animated transitions between questions.",
        difficulty: "medium",
        estimatedTime: "2.5 hours",
        skills: ["DOM Manipulation", "Events", "CSS Animations", "State"],
        content: `### Task: Interactive Quiz Game

Leverage the power of the DOM to build a dynamic application.

#### Requirements:
1. **Dynamic Generation**: Questions should not be hard-coded in HTML. Use JS to create and inject elements.
2. **Scoring System**: Keep track of correct and incorrect answers and display a final score at the end.
3. **Timer**: Add a 'race against time' feel. If the timer hits zero, move to the next question automatically.
4. **Visual Feedback**: When an answer is clicked, use CSS classes to highlight it (green for correct, red for incorrect).
5. **Persistence**: Use \`localStorage\` to save the user's high score.`,
      },
      {
        title: "Async API Data Fetcher",
        description: "Create a utility that fetches data from a public API, handles loading/error states, implements retry logic, and caches results.",
        difficulty: "medium",
        estimatedTime: "2 hours",
        skills: ["Async/Await", "Fetch API", "Error Handling", "Caching"],
        content: `### Task: Robust API Data Fetcher

Build a production-ready utility for fetching data from external services.

#### Requirements:
1. **Async/Await**: Use the modern async syntax instead of callbacks or raw promises.
2. **Error Handling**: Use \`try/catch\` blocks. Don't forget that \`fetch()\` only rejects on network failure! You must check \`response.ok\`.
3. **Retry Logic**: If a request fails due to a network error, try again up to 3 times before giving up.
4. **Caching**: Store successful responses in an object. If the same URL is requested again, return the cached data immediately.`,
      },
      {
        title: "Array Methods Toolkit",
        description: "Implement your own versions of map, filter, reduce, find, and flatMap using closures and recursion to master how they work internally.",
        difficulty: "easy",
        estimatedTime: "1.5 hours",
        skills: ["Closures", "Higher-Order Functions", "Recursion"],
        content: `### Task: Array Methods Under the Hood

Understand exactly how JavaScript's array methods work by building them yourself.

#### Requirements:
1. **No Built-in Methods**: You cannot use \`Array.prototype.map\`, etc., in your implementation! Use basic \`for\` loops.
2. **Custom Reducer**: Implement \`myReduce(arr, callback, initialValue)\`.
3. **Functional Style**: Ensure your methods do not mutate the original array. They should follow the "immutable" pattern.
4. **Closures**: Use a closure to create a 'multiplier' function that you then pass into your custom \`myMap\`.`,
      },
      {
        title: "Local Storage Task Manager",
        description: "Build a fully functional task manager that persists data to localStorage, supports drag-and-drop reordering, categories, and due dates.",
        difficulty: "hard",
        estimatedTime: "4 hours",
        skills: ["DOM", "localStorage", "Drag & Drop API", "Events"],
        content: `### Task: Advanced Task Manager

This project proves your ability to build complex, stateful UI components.

#### Core Features:
1. **Persistence**: Every task added, changed, or deleted must be synced with \`localStorage\`.
2. **Drag and Drop**: Use the HTML5 Drag and Drop API to allow users to manually reorder their tasks.
3. **Categorization**: Use tabs or tags to organize tasks into groups (e.g., Work, Personal, Shopping).
4. **Filtering**: Allow users to filter by completion status and sort by due date.`,
      },
    ],
    assessments: [
      {
        title: "Closures & Scope Quiz",
        type: "quiz",
        description: "Test your understanding of lexical scope, closures, hoisting, and the execution context.",
        questions: 20,
        passingScore: 75,
      },
      {
        title: "Async JavaScript Quiz",
        type: "quiz",
        description: "Evaluate your knowledge of Promises, async/await, the event loop, and error handling patterns.",
        questions: 20,
        passingScore: 70,
      },
      {
        title: "Weather Dashboard App",
        type: "project",
        description: "Build a weather dashboard that fetches real-time data from a weather API.",
        deliverables: [
          "Search cities and display current weather",
          "5-day forecast with temperature charts",
          "Geolocation support for current location",
          "Save favorite cities to localStorage",
          "Responsive design with weather-themed animations",
        ],
      },
    ],
  },
  {
    id: "react-advanced",
    title: "Advanced React Patterns & Hooks",
    description: "Master advanced React concepts including custom hooks, context, performance optimization, and state management.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    level: "advanced",
    duration: "5 weeks",
    lessons: 38,
    students: 5672,
    rating: 4.9,
    instructor: "Mike Thompson",
    category: "React",
    curriculum: [
      {
        title: "Advanced Hooks Deep Dive",
        duration: "5 hours",
        content: `# Advanced Hooks Deep Dive

Move beyond \`useState\` and \`useEffect\`. Master the full suite of React hooks to handle complex state and side effects.

---

## 1. useReducer for State Logic
When state updates depend on previous state or involve multiple sub-values, \`useReducer\` is often cleaner than multiple \`useState\` calls.

---

## 2. useMemo & useCallback
Learn to avoid expensive re-calculations and prevent unnecessary child re-renders by memoizing values and functions.

---

## 3. useRef for Persistence
Use \`useRef\` to hold values that persist across renders without triggering a new render when changed. Perfect for DOM access or tracking previous prop values.

---

## Summary
Hooks are the primary way to manage component data and lifecycle in modern React. Mastering advanced hooks is the first step towards senior-level React development.`,
        lessons: [
          { title: "useReducer for Complex State", duration: "30 min", type: "video", content: "### Managing Complex State\n\n`useReducer` is often preferable to `useState` when you have complex state logic that involves multiple sub-values or when the next state depends on the previous one.\n\n```jsx\nconst [state, dispatch] = useReducer(reducer, { count: 0 });\n```" },
          { title: "useMemo & useCallback Optimization", duration: "35 min", type: "video", content: "### React Performance hooks\n\n- `useMemo`: Memoizes a calculated value. Only re-runs when dependencies change.\n- `useCallback`: Memoizes a function definition. Useful to prevent unnecessary re-renders of children that rely on reference equality." },
          { title: "useRef Beyond DOM Access", duration: "25 min", type: "video", content: "### Persistent Values\n\n`useRef` returns a mutable ref object whose `.current` property is persisted for the full lifetime of the component. It's perfect for keeping track of any value that doesn't trigger a re-render when changed (like timers or previous props)." },
          { title: "Build a Custom useLocalStorage Hook", duration: "40 min", type: "exercise", content: "### Practice: Custom Hook\n\nCreate a `useLocalStorage` hook that synchronizes a state variable with the browser's `localStorage` API. It should handle initial value loading and updates seamlessly." },
        ],
      },
      {
        title: "Custom Hook Patterns",
        duration: "6 hours",
        content: `# Custom Hooks & Logic Reuse

The real power of hooks lies in your ability to create your own. Learn to extract component logic into reusable functions.

---

## 1. Designing Clean Hooks
A good custom hook should do one thing well. Learn the naming conventions and best practices for hook parameters and return values.

---

## 2. Abstractions (useFetch, useAuth)
Build common patterns like data fetching, authentication status, and form handling into hooks that can be shared across your entire app.

---

## 3. Composing Hooks
A custom hook can call other hooks (both built-in and custom). Learn how to build high-level abstractions by composing smaller, focused hooks.

---

## Summary
Custom hooks allow you to write dry, maintainable, and highly testable frontend logic.`,
        lessons: [
          { title: "Designing Reusable Custom Hooks", duration: "30 min", type: "video", content: "### Hook Composition\n\nLearn to extract component logic into reusable functions. Good custom hooks are small, do one thing well, and can be composed together to build complex features." },
          { title: "Data Fetching Hooks (useFetch, useQuery)", duration: "40 min", type: "video", content: "### Abstracting Side Effects\n\nBuild a robust fetching hook that manages loading states, errors, and data caching. This pattern is widely used in libraries like TanStack Query." },
          { title: "Form Handling Hooks (useForm)", duration: "35 min", type: "video", content: "### Simplifying Forms\n\nManage form state, validation, and submission logic in a single hook to keep your UI components clean and focused on layout." },
          { title: "Hook Composition Patterns", duration: "20 min", type: "reading", content: "### Advanced Hook Design\n\nExplore how hooks can call other hooks. This allows you to build high-level abstractions like `useAuth` which might use `useContext`, `useLocalStorage`, and `useReducer` internally." },
          { title: "Build a Custom Hook Library", duration: "60 min", type: "exercise", content: "### Practice: Hook Utility Box\n\nImplement a set of common utility hooks: `useEventListener`, `useWindowSize`, and `useDebounce`." },
        ],
      },
      {
        title: "Context & State Architecture",
        duration: "5 hours",
        content: `# Context API & State Management

Manage global state without the complexity of external libraries. Learn when and how to use React's built-in Context API.

---

## 1. Context API Patterns
Avoid "Prop-Drilling" by providing data at the top level of your component tree. Learn how to structure Providers and Consumers effectively.

---

## 2. Combining Context with useReducer
Create a localized "Redux-like" store using the native React API. This is the gold standard for mid-sized application state.

---

## 3. State Management Alternatives
A brief look at when to use external libraries like **Zustand**, **Redux Toolkit**, or **Jotai** for massive, complex state needs.

---

## Summary
Choosing the right state management strategy is the difference between a scalable application and an unmaintainable "spaghetti-code" mess.`,
        lessons: [
          { title: "Context API Patterns & Anti-Patterns", duration: "30 min", type: "video", content: "### Effective Context\n\nAvoid using Context for every piece of state. Learn when to use prop-drilling, composition, and when Context is truly the right solution (e.g., Auth, Themes)." },
          { title: "State Machines with useReducer", duration: "35 min", type: "video", content: "### Structured State Logic\n\nModel your component states using finite state machines. This prevents impossible states (like being both 'loading' and 'error' at the same time)." },
          { title: "Zustand & Jotai Overview", duration: "25 min", type: "reading", content: "### Modern State Libraries\n\nQuick look at lightweight alternatives to Redux. **Zustand** offers a simple store-based approach, while **Jotai** focuses on an atomic state model." },
          { title: "Build a Global State Store", duration: "50 min", type: "exercise", content: "### Practice: Cart Context\n\nImplement a shopping cart using Context and `useReducer`. It should support adding/removing items and calculating the total price globally." },
        ],
      },
      {
        title: "Performance Optimization",
        duration: "5 hours",
        content: `# Performance Optimization

Learn to build React apps that stay fast even as they grow. Master the tools and techniques for identifying and fixing bottlenecks.

---

## 1. Profiling with React DevTools
Use the Profiler tab to see exactly which components are rendering, why they are rendering, and how long they take.

---

## 2. Memoization (React.memo)
Prevent entire component trees from re-rendering if their props haven't changed.

---

## 3. Code Splitting & Suspense
Reduce your initial bundle size by loading components only when they are needed using \`React.lazy()\`.

---

## Summary
Performance isn't just about speed; it's about providing a smooth, responsive experience for all users, regardless of their device.`,
        lessons: [
          { title: "React.memo & Component Memoization", duration: "25 min", type: "video", content: "### Controlling Re-renders\n\nUse `React.memo` to skip re-rendering a component if its props haven't changed. Learn when this provides a real boost and when it's overkill." },
          { title: "Virtual List Rendering (react-window)", duration: "30 min", type: "video", content: "### Handling Huge Lists\n\nVirtualization only renders the items currently visible on screen. This is crucial for performance when dealing with thousands of rows of data." },
          { title: "Code Splitting & Lazy Loading", duration: "25 min", type: "video", content: "### Faster Load Times\n\nUse `React.lazy` and `Suspense` to split your bundle into smaller chunks. Users only download the code they need for the current page." },
          { title: "Profiling & DevTools Analysis", duration: "30 min", type: "video", content: "### Finding Bottlenecks\n\nMaster the React Profiler to identify which components are rendering too often or taking too long." },
          { title: "Optimize a Slow React App", duration: "50 min", type: "exercise", content: "### Practice: Performance Audit\n\nAnalyze a provided 'laggy' app and apply the techniques learned (memoization, virtualization) to achieve 60fps interactions." },
        ],
      },
    ],
    tasks: [
      {
        title: "Custom Hook Library",
        description: "Build a collection of reusable custom hooks: useDebounce, useLocalStorage, useMediaQuery, usePrevious, and useOnClickOutside with full TypeScript support.",
        difficulty: "medium",
        estimatedTime: "3 hours",
        skills: ["Custom Hooks", "TypeScript", "Generics", "API Design"],
        content: `### Task: Custom Hook Library

Build a suite of reusable hooks to solve common frontend problems.

#### Hooks to Implement:
1. **useDebounce**: Delays updating a value until a specified time has passed since the last change.
2. **useLocalStorage**: Syncs a state variable with \`localStorage\`.
3. **useMediaQuery**: Returns a boolean based on whether a CSS media query matches.
4. **useOnClickOutside**: Triggers a callback when the user clicks outside a specified element (perfect for modals).

#### Requirements:
- Use TypeScript generics to ensure your hooks are type-safe.
- Provide clear documentation/comments for each hook's parameters and return values.`,
      },
      {
        title: "Context-Based Theme System",
        description: "Implement a complete theme system using Context API with dark/light/custom themes, CSS variables, persistence, and smooth transitions.",
        difficulty: "medium",
        estimatedTime: "2.5 hours",
        skills: ["Context API", "CSS Variables", "useReducer", "localStorage"],
        content: `### Task: Advanced Theme System

Build a theme engine that goes beyond a simple "dark mode" toggle.

#### Requirements:
1. **Dynamic Themes**: Support Light, Dark, and a "Midnight" theme.
2. **CSS Variables**: Define your colors as CSS variables in a global stylesheet and update them dynamically via React.
3. **Persistence**: The user's choice must be saved and restored on page reload.
4. **Themed Components**: Create a \`Button\` and a \`Card\` that automatically adapt their styles based on the current theme provided by Context.`,
      },
      {
        title: "Performance Audit & Fix",
        description: "Given a deliberately slow React application, identify performance bottlenecks using React DevTools Profiler, then optimize rendering with memoization, virtualization, and code splitting.",
        difficulty: "hard",
        estimatedTime: "4 hours",
        skills: ["React.memo", "useMemo", "Code Splitting", "Profiling"],
        content: `### Task: Performance Rescue

A legacy application is lagging. It's your job to identify why and fix it.

#### Instructions:
1. **Profile**: Use the React Profiler to find "wasteful" re-renders.
2. **Memoize**: Apply \`React.memo\` to terminal components that receive the same props frequently.
3. **Optimize Lists**: Replace a long list of items with a virtualized list using \`react-window\`.
4. **Bundle Size**: Identify a large, rarely-used component and move it behind a \`React.lazy\` boundary with \`Suspense\`.`,
      },
      {
        title: "Form Builder with Validation",
        description: "Create a dynamic form builder using compound components pattern. Support text, select, checkbox, radio fields with schema-based validation using Zod.",
        difficulty: "hard",
        estimatedTime: "5 hours",
        skills: ["Compound Components", "Zod", "TypeScript", "useForm"],
        content: `### Task: Compound Component Form Builder

Create a highly flexible form system using the Compound Components pattern.

#### Pattern Example:
\`\`\`jsx
<Form onSubmit={...}>
  <Form.Input name="email" label="Email" />
  <Form.Select name="role" options={...} />
  <Form.Submit>Update Profile</Form.Submit>
</Form>
\`\`\`

#### Requirements:
1. **Validation**: Integrate \`Zod\` to define a schema and display error messages in real-time as the user types.
2. **Type Safety**: Use TypeScript to ensure that the form's \`values\` object matches the provided schema.
3. **Flexible Layout**: The developer using your component should be able to wrap inputs in any layout (divs, sections) without breaking the form's logic.`,
      },
    ],
    assessments: [
      {
        title: "React Lifecycle & Rendering Quiz",
        type: "quiz",
        description: "Test your understanding of concurrent rendering, reconciliation, fiber architecture, and the React component lifecycle.",
        questions: 25,
        passingScore: 80,
      },
      {
        title: "Hooks & Patterns Quiz",
        type: "quiz",
        description: "Evaluate your knowledge of custom hooks, memoization strategies, context patterns, and common anti-patterns.",
        questions: 20,
        passingScore: 75,
      },
      {
        title: "Real-Time Analytics Dashboard",
        type: "project",
        description: "Build a production-grade analytics dashboard with real-time data updates and advanced React patterns.",
        deliverables: [
          "Real-time data visualization with WebSocket updates",
          "Custom hooks for data fetching, caching, and polling",
          "Global state management with Context + useReducer",
          "Virtualized lists rendering 10,000+ rows smoothly",
          "Lazy-loaded route-based code splitting",
          "Full TypeScript support with strict mode",
        ],
      },
    ],
  },
  {
    id: "data-science-python",
    title: "Data Science with Python",
    description: "Learn data analysis, visualization, and machine learning using Python, Pandas, NumPy, and Scikit-learn.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    level: "intermediate",
    duration: "10 weeks",
    lessons: 65,
    students: 7845,
    rating: 4.8,
    instructor: "Dr. Alex Kim",
    category: "Data Science",
    curriculum: [
      {
        title: "NumPy Fundamentals",
        duration: "4 hours",
        content: `# NumPy Fundamentals

Numerical Python (NumPy) is the essential library for scientific computing in Python. It provides the high-performance multidimensional array objects that everything else in Data Science is built upon.

---

## 1. Why NumPy?
Standard Python lists are slow for large datasets. NumPy arrays are implemented in C, making them significantly faster and more memory-efficient.

---

## 2. Array Shapes & Reshaping
A NumPy array can have any number of dimensions. Learn how to inspect shapes with \`.shape\` and change them with \`.reshape()\` without losing data.

---

## 3. Vectorization & Broadcasting
Perform math on entire arrays at once! Broadcasting allows NumPy to handle operations between arrays of different shapes automatically.

---

## Summary
NumPy is the 'engine' of Data Science. Mastering its array manipulation techniques is vital before moving to higher-level tools like Pandas.`,
        lessons: [
          { title: "Arrays, Shapes & Data Types", duration: "25 min", type: "video", content: "### High-Performance Arrays\n\nNumPy arrays are faster and more memory-efficient than Python lists. Learn about N-dimensional arrays (`ndarrays`) and how to check their `shape`, `size`, and `dtype`." },
          { title: "Array Operations & Broadcasting", duration: "30 min", type: "video", content: "### Vectorized Operations\n\nNumPy allows you to perform operations on whole arrays without explicit loops. **Broadcasting** enables operations between arrays of different shapes under certain conditions." },
          { title: "Linear Algebra with NumPy", duration: "25 min", type: "video", content: "### Matrix Math\n\nUse `np.dot`, `np.linalg.inv`, and `np.linalg.eig` to perform complex linear algebra operations required for machine learning algorithms." },
          { title: "NumPy Array Manipulation Exercises", duration: "40 min", type: "exercise", content: "### Practice: Array Ninja\n\n1. Create a 5x5 identity matrix.\n2. Reshape a 1D array of 12 elements into a 3x4 matrix.\n3. Extract all elements greater than 5 using boolean indexing." },
        ],
      },
      {
        title: "Pandas for Data Analysis",
        duration: "7 hours",
        content: `# Pandas for Data Analysis

Pandas is the go-to library for data manipulation. It introduces the **DataFrame**, which is essentially a powerful, programmable Excel spreadsheet inside your code.

---

## 1. DataFrames & Series
Learn to load data from CSV, Excel, or SQL databases. Master the two main structures: the 1D \`Series\` and the 2D \`DataFrame\`.

---

## 2. Cleaning & Missing Data
Real-world data is almost always "dirty". Learn techniques to identify and handle missing values (\`NaN\`), remove duplicates, and fix data types.

---

## 3. Grouping & Aggregating
Just like SQL's \`GROUP BY\`, Pandas allows you to split your data into groups and calculate statistics like means, sums, or custom aggregations.

---

## Summary
Data manipulation is 80% of a Data Scientist's job. Pandas provides the ultimate toolkit to make this process efficient and reproducible.`,
        lessons: [
          { title: "Series & DataFrames", duration: "30 min", type: "video", content: "### Tabular Data\n\n#### Series\n1D labeled array.\n\n#### DataFrame\n2D labeled data structure, like an Excel sheet or SQL table. It's the primary tool for data manipulation in Python." },
          { title: "Data Cleaning & Missing Values", duration: "35 min", type: "video", content: "### Preparing Your Data\n\nReal-world data is messy. Use `.isnull()`, `.dropna()`, and `.fillna()` to handle missing information before analysis." },
          { title: "GroupBy, Merge & Pivot Tables", duration: "40 min", type: "video", content: "### Aggregation & Reshaping\n\nSimilar to SQL, Pandas allows you to group data for statistics (`groupby`), combine datasets (`merge`), and create summaries (`pivot_table`)." },
          { title: "Time Series Analysis", duration: "30 min", type: "reading", content: "### Data over Time\n\nPandas has built-in support for dates and times. Learn to resample data, shift time indices, and calculate rolling averages." },
          { title: "Analyze a Real-World Dataset", duration: "60 min", type: "exercise", content: "### Practice: Dataset Deep Dive\n\nLoad a CSV file containing global temperature data. Clean it, group it by decade, and find the average temperature increase per region." },
        ],
      },
      {
        title: "Data Visualization",
        duration: "5 hours",
        content: `# Data Visualization

A picture is worth a thousand rows. Data Scientists use visualization to communicate insights and discover hidden patterns in data.

---

## 1. Matplotlib (The Foundation)
The most widely used plotting library. Learn the low-level controls to build almost any type of 2D or 3D chart.

---

## 2. Seaborn (Statistical Charts)
Built on top of Matplotlib, Seaborn provides a high-level interface for drawing attractive and informative statistical graphics with very little code.

---

## 3. Interactive Charts (Plotly)
Go beyond static images. Learn to create interactive, web-ready charts that users can explore by hovering and zooming.

---

## Summary
Effective visualization isn't just about making "pretty" graphs; it's about telling a clear, accurate story with your data.`,
        lessons: [
          { title: "Matplotlib Fundamentals", duration: "30 min", type: "video", content: "### Base Plotting\n\nMatplotlib is the foundation of visualization in Python. Learn to create line plots, scatter plots, and histograms using the `pyplot` module." },
          { title: "Seaborn Statistical Visualizations", duration: "35 min", type: "video", content: "### Beautiful Charts\n\nSeaborn is built on top of Matplotlib and provides a high-level interface for drawing attractive statistical graphics like box plots and heatmaps." },
          { title: "Interactive Charts with Plotly", duration: "30 min", type: "video", content: "### Web-Ready Charts\n\nPlotly creates interactive plots that users can zoom into and hover over. Perfect for dashboards and web reports." },
          { title: "Visualization Best Practices", duration: "20 min", type: "reading", content: "### Telling a Story\n\nEffective visualization isn't just about pretty colors. Learn about choosing the right chart for your data and avoiding common pitfalls (like misleading axes)." },
          { title: "Create a Data Story with Charts", duration: "50 min", type: "exercise", content: "### Practice: Visual Report\n\nUse Seaborn to visualize the relationship between advertising spend and sales revenue. Add clear titles, labels, and annotations to tell a compelling story." },
        ],
      },
      {
        title: "Machine Learning Basics",
        duration: "8 hours",
        content: `# Machine Learning Basics

Machine Learning (ML) is the field of AI that provides systems the ability to automatically learn and improve from experience without being explicitly programmed.

---

## 1. Scikit-learn Ecosystem
Scikit-learn is the standard library for traditional ML in Python. Learn the consistent \`fit()\` and \`predict()\` interface used for nearly all models.

---

## 2. Supervised Learning
Train models using labeled data to make predictions. We'll cover **Regression** (predicting numbers) and **Classification** (predicting categories).

---

## 3. Model Evaluation
How do you know if your model is good? Learn about metrics like Accuracy, Precision, Recall, and the "Confusion Matrix".

---

## Summary
This session provides a solid foundation in the core principles of ML, preparing you for more advanced topics like Deep Learning and Neural Networks.`,
        lessons: [
          { title: "Supervised vs Unsupervised Learning", duration: "25 min", type: "video", content: "### AI Fundamentals\n\n#### Supervised\nLearning from labeled data (e.g., predicting house prices).\n\n#### Unsupervised\nFinding patterns in unlabeled data (e.g., customer segmentation)." },
          { title: "Linear & Logistic Regression", duration: "40 min", type: "video", content: "### Prediction Basics\n\n- **Linear**: Predicting continuous values.\n- **Logistic**: Predicting categories (Probability of Yes/No)." },
          { title: "Decision Trees & Random Forests", duration: "35 min", type: "video", content: "### Tree-Based Models\n\nPowerful algorithms that make decisions by splitting data based on feature values. Random Forests combine many trees for better accuracy." },
          { title: "Model Evaluation & Cross-Validation", duration: "30 min", type: "video", content: "### Testing Your Model\n\nDon't just trust your results. Use metrics like accuracy, precision, and recall. **Cross-validation** ensures your model performs well on unseen data." },
          { title: "Build a Classification Model", duration: "60 min", type: "exercise", content: "### Practice: Spam Detector\n\nUse Scikit-learn to build a model that classifies emails as 'Spam' or 'Ham' using a provided dataset of text messages." },
        ],
      },
    ],
    tasks: [
      {
        title: "Exploratory Data Analysis",
        description: "Perform a complete EDA on a provided dataset: clean missing values, detect outliers, compute statistical summaries, and create 5+ meaningful visualizations.",
        difficulty: "medium",
        estimatedTime: "3 hours",
        skills: ["Pandas", "Matplotlib", "Statistics", "Data Cleaning"],
        content: `### Task: Exploratory Data Analysis (EDA)

Master the art of understanding your data before building models.

#### Requirements:
1. **Cleaning**: Use Pandas to identify and handle missing values (impute or drop) and remove duplicates.
2. **Statistics**: Compute the mean, median, standard deviation, and quartiles for all numerical columns.
3. **Visualization**:
   - **Histogram**: Show the distribution of the target variable.
   - **Scatter Plot**: Reveal the relationship between two highly correlated features.
   - **Box Plot**: Identify outliers in your dataset.
4. **Insights**: Write a brief (3-5 sentence) summary of your findings at the bottom of your Jupyter notebook.`,
      },
      {
        title: "Sales Dashboard Visualizations",
        description: "Create an interactive dashboard with charts showing sales trends, regional performance, product categories, and seasonal patterns using Plotly.",
        difficulty: "medium",
        estimatedTime: "2.5 hours",
        skills: ["Plotly", "Pandas", "Data Aggregation", "Visualization"],
        content: `### Task: Interactive Sales Dashboard

Static charts are okay, but interactive ones are better. Build a dashboard that lets users explore the data.

#### Requirements:
1. **Tool**: Use \`Plotly Express\` to create high-quality, interactive charts.
2. **Views**:
   - **Trend Line**: Monthly sales over the last 2 years.
   - **Pie Chart**: Market share by product category.
   - **Geo Map**: Sales performance by region/country.
3. **Interactivity**: Add a dropdown menu to filter the entire dashboard by "Region".
4. **Export**: Save the final dashboard as a standalone HTML file.`,
      },
      {
        title: "Predictive Model Pipeline",
        description: "Build an end-to-end ML pipeline: data preprocessing, feature engineering, model selection (compare 3+ algorithms), hyperparameter tuning, and evaluation.",
        difficulty: "hard",
        estimatedTime: "5 hours",
        skills: ["Scikit-learn", "Pipeline", "Feature Engineering", "Model Selection"],
        content: `### Task: Machine Learning Pipeline

Building a model is just one part of the process. Automate the entire flow.

#### Requirements:
1. **Preprocessing**: Use Scikit-learn's \`ColumnTransformer\` to handle numerical (scaling) and categorical (one-hot encoding) data separately.
2. **Model Selection**: Compare the performance of **Logistic Regression**, **Random Forest**, and **XGBoost**.
3. **Tuning**: Use \`GridSearchCV\` to find the optimal hyperparameters for your best-performing model.
4. **Scoring**: Evaluate your final model using a test set (which should not be used in tuning!). Report Accuracy, F1-score, and the ROC-AUC curve.`,
      },
      {
        title: "Web Scraping & Analysis",
        description: "Scrape data from a public website, clean and structure it into a DataFrame, perform analysis, and export results as a formatted HTML report.",
        difficulty: "medium",
        estimatedTime: "2 hours",
        skills: ["BeautifulSoup", "Requests", "Pandas", "Data Cleaning"],
        content: `### Task: Web Scraping & Analysis

Gather your own data from the web.

#### Requirements:
1. **Scraping**: Use \`BeautifulSoup\` and \`Requests\` to extract product names and prices from an e-commerce site.
2. **Cleaning**: Remove currency symbols and convert prices to floats.
3. **Analysis**: Find the average price, the cheapest product, and the most expensive one.
4. **Reporting**: Use Pandas' \`.to_html()\` method to generate a clean table of your results and save it as an index.html file.`,
      },
    ],
    assessments: [
      {
        title: "Statistics & Probability Quiz",
        type: "quiz",
        description: "Test your knowledge of descriptive statistics, probability distributions, hypothesis testing, and correlation analysis.",
        questions: 25,
        passingScore: 70,
      },
      {
        title: "Pandas & NumPy Operations Quiz",
        type: "quiz",
        description: "Evaluate your ability to manipulate DataFrames, perform aggregations, handle missing data, and use NumPy operations.",
        questions: 30,
        passingScore: 75,
      },
      {
        title: "End-to-End Data Pipeline",
        type: "project",
        description: "Build a complete data science pipeline from raw data to actionable insights.",
        deliverables: [
          "Data collection and cleaning from multiple sources",
          "Exploratory analysis with 10+ visualizations",
          "Feature engineering and selection",
          "Train and compare 3+ ML models",
          "Generate a PDF report with key findings",
          "Jupyter notebook with documented code",
        ],
      },
    ],
  },
  {
    id: "nodejs-backend",
    title: "Node.js Backend Development",
    description: "Build scalable REST APIs and server-side applications with Node.js, Express, and database integration.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    level: "intermediate",
    duration: "7 weeks",
    lessons: 48,
    students: 6234,
    rating: 4.7,
    instructor: "David Park",
    category: "Backend",
    curriculum: [
      {
        title: "Node.js Core Concepts",
        duration: "4 hours",
        content: `# Node.js Core Concepts

Understand the internal architecture of Node.js and why it's the preferred choice for high-performance, real-time applications.

---

## 1. The Event Loop
Node.js is single-threaded but handles concurrency through a non-blocking event loop. Learn how the Call Stack, Event Loop, and Callback Queue work together to handle thousands of requests.

---

## 2. Modules & NPM
Master the module system (CommonJS vs ES Modules) and learn to manage external dependencies effectively using NPM or Yarn.

---

## 3. Streams & Buffers
For processing large files or real-time data, streams are essential. Learn to pipe data piece-by-piece to minimize memory usage.

---

## Summary
Building a strong conceptual foundation in Node.js is the first step toward building truly scalable and efficient backend systems.`,
        lessons: [
          { title: "The Event Loop & Non-Blocking I/O", duration: "30 min", type: "video", content: "### How Node.js Works\n\nNode.js is built on the V8 engine and uses a single-threaded event loop. This allows it to handle thousands of concurrent connections by offloading I/O tasks to the system kernel." },
          { title: "Modules: CommonJS vs ES Modules", duration: "20 min", type: "video", content: "### Code Organization\n\n- **CommonJS**: The original way (`require`, `module.exports`).\n- **ES Modules**: The modern standard (`import`, `export`).\n\nMost modern Node.js projects are moving towards ES Modules for better consistency with frontend code." },
          { title: "Streams & Buffers", duration: "25 min", type: "video", content: "### Processing Large Data\n\n**Streams** allow you to read/write data piece by piece without loading the entire file into memory. **Buffers** are temporary storage areas for raw binary data." },
          { title: "Build a File Stream Processor", duration: "45 min", type: "exercise", content: "### Practice: Stream Master\n\nCreate a script that reads a 1GB text file using `fs.createReadStream`, transforms the text to uppercase, and writes it to a new file using `fs.createWriteStream`." },
        ],
      },
      {
        title: "Express.js Framework",
        duration: "6 hours",
        content: `# Express.js Framework

Express is the minimal and flexible web application framework for Node.js. It's the industry standard for building RESTful APIs.

---

## 1. Routing System
Learn to define clear, semantic routes for your API using GET, POST, PUT, and DELETE methods. Handle parameters and query strings effortlessly.

---

## 2. Middleware Architecture
Middleware is the most important concept in Express. Learn to use built-in, third-party, and custom middleware for logging, parsing, and auth.

---

## 3. Error Handling
Build robust applications by implementing centralized error-handling middleware that catches all unexpected issues and returns consistent JSON responses.

---

## Summary
Express provides the structure your backend needs without getting in your way. Its middleware-based design makes it incredibly powerful and extensible.`,
        lessons: [
          { title: "Routing & Request Handling", duration: "30 min", type: "video", content: "### Defining Endpoints\n\nExpress makes it easy to define routes for different HTTP methods and URL paths.\n\n```javascript\napp.get('/users', (req, res) => { ... });\n```" },
          { title: "Middleware Architecture", duration: "35 min", type: "video", content: "### The Middleware Chain\n\nMiddleware functions have access to the request and response objects. They can execute code, make changes, and end the request-response cycle or call `next()` to pass control." },
          { title: "Error Handling Middleware", duration: "25 min", type: "video", content: "### Centralized Error Handling\n\nDefine a special middleware with 4 arguments `(err, req, res, next)` to catch all errors in your application and return consistent JSON responses." },
          { title: "Request Validation with Joi/Zod", duration: "20 min", type: "reading", content: "### Ensuring Data Quality\n\nNever trust client data. Use libraries like **Zod** to define schemas and validate incoming `req.body` and `req.params` before processing them." },
          { title: "Build a CRUD API with Middleware", duration: "60 min", type: "exercise", content: "### Practice: Product Manager\n\nBuild an Express API for a product catalog. Include middleware for logging, authentication, and validation." },
        ],
      },
      {
        title: "Database Integration",
        duration: "6 hours",
        content: `# Database Integration

Learn to connect your server to the persistent world. We'll explore the two main paradigms: Relational (SQL) and Document-based (NoSQL).

---

## 1. PostgreSQL & Prisma (SQL)
Master the power of relational data. Use Prisma ORM for a type-safe, developer-friendly way to interact with your Postgres database.

---

## 2. MongoDB & Mongoose (NoSQL)
Explore the flexibility of JSON-like document storage. Use Mongoose to define schemas and validate your data before it hits the database.

---

## 3. Optimizing Queries
Learn about indexing, pagination, and the N+1 problem. Ensure your database remains fast as your user base grows.

---

## Summary
Choosing and integrating the right database is one of the most critical architectural decisions you'll make in any project.`,
        lessons: [
          { title: "SQL with PostgreSQL & Prisma", duration: "40 min", type: "video", content: "### Relational Data\n\nPostgreSQL is a powerful SQL database. **Prisma** is a modern ORM that provides type-safe queries and easy migrations for Node.js." },
          { title: "NoSQL with MongoDB & Mongoose", duration: "35 min", type: "video", content: "### Document-Based Data\n\nMongoDB is great for flexible schemas. **Mongoose** provides a straight-forward, schema-based solution to model your application data." },
          { title: "Database Migrations & Seeding", duration: "25 min", type: "video", content: "### Versioning Your Schema\n\nMigrations allow you to evolve your database schema over time without losing data. Seeding helps you populate your database with initial test data." },
          { title: "ORM Patterns & Query Optimization", duration: "20 min", type: "reading", content: "### High Performance DB\n\nLearn about the N+1 query problem and how to avoid it. Use indexing and selective field fetching to keep your API fast." },
          { title: "Build a Database-Backed API", duration: "60 min", type: "exercise", content: "### Practice: Blog Backend\n\nConnect your Express API to a database. Implement a Blog post model and create endpoints to list, create, and delete posts." },
        ],
      },
      {
        title: "Authentication & Security",
        duration: "5 hours",
        content: `# Authentication & Security

Security is not an 'add-on'; it must be built into the core of your application. Learn to protect user data and your API from common attacks.

---

## 1. JWT & Sessions
Implement stateless authentication using JSON Web Tokens. Learn to manage access tokens and refresh tokens securely.

---

## 2. Password Protection (Bcrypt)
Never store plain-text passwords. Learn to salt and hash passwords using Bcrypt to ensure user data remains safe even if your database is compromised.

---

## 3. General API Security (CORS, Rate Limiting)
Protect your server from brute-force attacks and control which domains can access your data.

---

## Summary
By following industry-standard security practices, you build trust with your users and ensure the longevity of your application.`,
        lessons: [
          { title: "Password Hashing with bcrypt", duration: "20 min", type: "video", content: "### Protecting Passwords\n\nNever store passwords in plain text! Use **bcrypt** to salt and hash passwords before saving them to the database." },
          { title: "JWT Tokens & Refresh Tokens", duration: "35 min", type: "video", content: "### Persistent Sessions\n\nUse JWTs for authentication. Implement refresh tokens to allow users to stay logged in securely without sending their password every time." },
          { title: "Rate Limiting & CORS", duration: "25 min", type: "video", content: "### API Security\n\n#### Rate Limiting\nPrevent brute-force attacks by limiting the number of requests a user can make.\n\n#### CORS\nCross-Origin Resource Sharing controls which domains can access your API." },
          { title: "OWASP Security Best Practices", duration: "20 min", type: "reading", content: "### Hardening Your Server\n\nLearn about the top 10 security risks (like Injection and Broken Auth) and how to mitigate them in a Node.js environment." },
          { title: "Implement Auth Flow End-to-End", duration: "50 min", type: "exercise", content: "### Practice: User Auth System\n\nBuild a complete registration and login system with password hashing and JWT issuance." },
        ],
      },
      {
        title: "Testing & Deployment",
        duration: "5 hours",
        content: `# Testing & Deployment

Your job isn't done until your code is shipping. Learn to verify your work with automated tests and deploy it to the world.

---

## 1. Automated Testing (Jest, Supertest)
Write unit tests for your logic and integration tests for your API endpoints. Ensure that new changes don't break existing features.

---

## 2. Containerization (Docker)
Package your app and all its dependencies into a Docker container. This ensures it runs exactly the same on your machine, your team's machines, and the production server.

---

## 3. Cloud Deployment
Learn to push your code to platforms like AWS or Railway. Set up CI/CD pipelines for automatic updates on every push.

---

## Summary
Testing and automated deployment are what separate 'hobby' projects from professional, production-ready software.`,
        lessons: [
          { title: "Unit Testing with Jest", duration: "30 min", type: "video", content: "### Testing Logic\n\nJest is a delightful testing framework. Learn to write small, isolated tests for your utility functions and business logic." },
          { title: "Integration Testing with Supertest", duration: "30 min", type: "video", content: "### Testing Endpoints\n\nSupertest allows you to programmatically 'hit' your API endpoints and verify their responses without actually running the server." },
          { title: "Docker Containerization", duration: "35 min", type: "video", content: "### Environment Consistency\n\nDocker allows you to package your app with all its dependencies into a container, ensuring it runs exactly same on your machine and in production." },
          { title: "Deploying to AWS/Railway", duration: "30 min", type: "video", content: "### Scaling Up\n\nLearn how to push your Node.js app to the cloud. We'll explore Railway for simple deploys and AWS for production-scale applications." },
        ],
      },
    ],
    tasks: [
      {
        title: "Express CRUD API",
        description: "Build a complete CRUD API for a resource (e.g., products) with input validation, pagination, sorting, filtering, and proper error responses.",
        difficulty: "medium",
        estimatedTime: "3 hours",
        skills: ["Express.js", "Validation", "Pagination", "Error Handling"],
        content: `### Task: Pro-Level Express API

Move beyond samples and build a robust, production-ready API.

#### Requirements:
1. **Validation**: Use \`Zod\` or \`Joi\` to validate all incoming request bodies and parameters.
2. **Filtering & Sorting**: Allow users to pass query parameters like \`?category=electronics&sort=price_asc\`.
3. **Pagination**: Implement a \`limit\` and \`offset\` system. Return the total count of items in the response headers.
4. **Error Handling**: Use a centralized error-handling middleware. Never leak internal stack traces to the client in production!`,
      },
      {
        title: "Authentication Middleware",
        description: "Create a reusable authentication middleware system supporting JWT access/refresh tokens, role-based authorization, and token blacklisting.",
        difficulty: "hard",
        estimatedTime: "4 hours",
        skills: ["JWT", "bcrypt", "Middleware", "Role-Based Access"],
        content: `### Task: Enterprise Auth Middleware

Build a security layer that can be dropped into any project.

#### Requirements:
1. **Refresh Strategy**: Implement a system where access tokens have a short life (15m) and refresh tokens have a long life (7d).
2. **Role-Based Access Control (RBAC)**: Create a \`checkRole('admin')\` middleware that ensures the user has the required permissions.
3. **Security**: Store refresh tokens in an \`HttpOnly\` cookie to prevent XSS attacks.
4. **Blacklisting**: Use a memory store (or Redis) to blacklist tokens that have been logged out before they expire.`,
      },
      {
        title: "Rate Limiter from Scratch",
        description: "Implement a custom rate limiting middleware using sliding window algorithm with Redis for distributed rate limiting across multiple instances.",
        difficulty: "hard",
        estimatedTime: "3 hours",
        skills: ["Redis", "Middleware", "Algorithms", "Distributed Systems"],
        content: `### Task: Distributed Rate Limiter

Protect your API from abuse by limiting the number of requests per user.

#### Requirements:
1. **Algorithm**: Implement the "Sliding Window Log" or "Fixed Window Counter" algorithm.
2. **Persistence**: Use **Redis** as the backend store so the limit persists even if you have multiple server instances.
3. **Headers**: Automatically add \`X-RateLimit-Limit\`, \`X-RateLimit-Remaining\`, and \`X-RateLimit-Reset\` headers to every response.
4. **Customization**: Allow different limits for different API keys or user roles.`,
      },
      {
        title: "API Documentation Generator",
        description: "Create an automated API documentation system using JSDoc comments and Swagger/OpenAPI that generates interactive docs for all endpoints.",
        difficulty: "easy",
        estimatedTime: "1.5 hours",
        skills: ["Swagger", "OpenAPI", "Documentation", "JSDoc"],
        content: `### Task: Automated Swagger Docs

Your API is only as good as its documentation. Let's automate it.

#### Requirements:
1. **JSDoc**: Annotate your Express routes with JSDoc comments describing the parameters, request body, and possible responses.
2. **Swagger UI**: Set up \`swagger-ui-express\` to host an interactive playground at the \`/api-docs\` endpoint.
3. **Schema Definition**: Use the OpenAPI 3.0 specification to define your data models (schemas) so they appear in the documentation.`,
      },
    ],
    assessments: [
      {
        title: "REST API Principles Quiz",
        type: "quiz",
        description: "Test your knowledge of RESTful conventions, HTTP methods, status codes, idempotency, and API versioning.",
        questions: 20,
        passingScore: 75,
      },
      {
        title: "Node.js Internals Quiz",
        type: "quiz",
        description: "Evaluate your understanding of the event loop, streams, cluster module, and Node.js performance patterns.",
        questions: 20,
        passingScore: 70,
      },
      {
        title: "Real-Time Chat API",
        type: "project",
        description: "Build a scalable real-time chat API with WebSocket support and persistent storage.",
        deliverables: [
          "RESTful API for user management and chat rooms",
          "WebSocket integration for real-time messaging",
          "Message persistence with MongoDB",
          "JWT authentication with refresh tokens",
          "Rate limiting and input sanitization",
          "Docker Compose setup with all services",
          "Automated test suite with 80%+ coverage",
        ],
      },
    ],
  },
];

export const enrolledCourses: EnrolledCourse[] = [
  {
    id: "python-fundamentals",
    title: "Python Programming Fundamentals",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    progress: 68,
    completedLessons: 31,
    totalLessons: 45,
    lastAccessed: "2 hours ago",
    category: "Python",
  },
  {
    id: "javascript-mastery",
    title: "JavaScript: The Complete Guide",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80",
    progress: 100,
    completedLessons: 52,
    totalLessons: 52,
    lastAccessed: "3 days ago",
    category: "JavaScript",
  },
  {
    id: "react-advanced",
    title: "Advanced React Patterns & Hooks",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    progress: 25,
    completedLessons: 10,
    totalLessons: 38,
    lastAccessed: "Yesterday",
    category: "React",
  },
];

export const userStats = {
  totalCourses: 3,
  completedCourses: 1,
  certificatesEarned: 1,
  hoursLearned: 48,
  currentStreak: 7,
  totalPoints: 2450,
};
