import { QuizQuestion } from "@/components/courses/CourseCard";

// Python Fundamentals - Quiz 1: Data Types & Syntax
export const pythonDataTypesQuiz: QuizQuestion[] = [
  {
    question: "What is the output of type(3.14) in Python?",
    options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'decimal'>"],
    correctAnswer: 1,
    explanation: "3.14 is a floating-point number, so Python classifies it as a 'float' type.",
  },
  {
    question: "Which of the following is an immutable data type in Python?",
    options: ["List", "Dictionary", "Set", "Tuple"],
    correctAnswer: 3,
    explanation: "Tuples are immutable — once created, their elements cannot be modified.",
  },
  {
    question: "What does the // operator do in Python?",
    options: ["Regular division", "Floor division", "Modulus", "Exponentiation"],
    correctAnswer: 1,
    explanation: "The // operator performs floor division, which divides and rounds down to the nearest integer.",
  },
  {
    question: "Which keyword is used to define a variable with no value?",
    options: ["null", "undefined", "None", "void"],
    correctAnswer: 2,
    explanation: "In Python, 'None' represents the absence of a value. It is Python's equivalent of null.",
  },
  {
    question: "What is the result of 'Hello' + ' ' + 'World' in Python?",
    options: ["HelloWorld", "Hello World", "Error", "Hello + World"],
    correctAnswer: 1,
    explanation: "The + operator concatenates strings in Python, joining them together.",
  },
  {
    question: "Which method converts a string to lowercase?",
    options: [".lower()", ".toLower()", ".downcase()", ".casefold()"],
    correctAnswer: 0,
    explanation: "The .lower() method returns a copy of the string with all characters converted to lowercase.",
  },
  {
    question: "What is the correct way to create a dictionary?",
    options: ["dict = [1, 2, 3]", "dict = (1, 2, 3)", "dict = {1, 2, 3}", "dict = {'key': 'value'}"],
    correctAnswer: 3,
    explanation: "Dictionaries use curly braces with key-value pairs separated by colons.",
  },
  {
    question: "What does len([1, 2, 3, 4]) return?",
    options: ["3", "4", "5", "Error"],
    correctAnswer: 1,
    explanation: "The len() function counts the number of elements in a list. This list has 4 elements.",
  },
  {
    question: "Which operator is used for exponentiation in Python?",
    options: ["^", "**", "^^", "pow"],
    correctAnswer: 1,
    explanation: "The ** operator is used for exponentiation. For example, 2**3 equals 8.",
  },
  {
    question: "What is the output of bool('') in Python?",
    options: ["True", "False", "None", "Error"],
    correctAnswer: 1,
    explanation: "An empty string is considered falsy in Python, so bool('') returns False.",
  },
];

// Python Fundamentals - Quiz 2: Control Flow & Functions
export const pythonControlFlowQuiz: QuizQuestion[] = [
  {
    question: "What is the correct syntax for a for loop in Python?",
    options: ["for (i = 0; i < 5; i++)", "for i in range(5):", "for (i in range(5))", "foreach i in range(5):"],
    correctAnswer: 1,
    explanation: "Python uses 'for variable in iterable:' syntax. range(5) generates numbers 0 through 4.",
  },
  {
    question: "What does the 'break' statement do in a loop?",
    options: ["Skips the current iteration", "Exits the loop entirely", "Restarts the loop", "Pauses the loop"],
    correctAnswer: 1,
    explanation: "'break' immediately terminates the loop and continues with the next statement after the loop.",
  },
  {
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "func", "def", "define"],
    correctAnswer: 2,
    explanation: "The 'def' keyword is used to define functions in Python, followed by the function name and parameters.",
  },
  {
    question: "What is the scope of a variable defined inside a function?",
    options: ["Global scope", "Local scope", "Module scope", "Universal scope"],
    correctAnswer: 1,
    explanation: "Variables defined inside a function have local scope and are only accessible within that function.",
  },
  {
    question: "What does 'elif' stand for?",
    options: ["else if not", "else in for", "else if", "element if"],
    correctAnswer: 2,
    explanation: "'elif' is Python's shorthand for 'else if', used for multiple conditional checks.",
  },
  {
    question: "What is a lambda function?",
    options: ["A named function", "An anonymous one-line function", "A recursive function", "A generator function"],
    correctAnswer: 1,
    explanation: "Lambda functions are small anonymous functions defined with the 'lambda' keyword, useful for short operations.",
  },
  {
    question: "What does the 'return' keyword do?",
    options: ["Prints output", "Exits the program", "Sends a value back from a function", "Creates a variable"],
    correctAnswer: 2,
    explanation: "'return' exits the function and sends a value back to the caller.",
  },
  {
    question: "What is the output of range(2, 8, 2)?",
    options: ["[2, 4, 6]", "[2, 4, 6, 8]", "[2, 3, 4, 5, 6, 7]", "[2, 8]"],
    correctAnswer: 0,
    explanation: "range(2, 8, 2) starts at 2, stops before 8, with step 2: gives 2, 4, 6.",
  },
  {
    question: "What is *args used for in function parameters?",
    options: ["Keyword arguments", "Variable-length positional arguments", "Default arguments", "Required arguments"],
    correctAnswer: 1,
    explanation: "*args allows a function to accept any number of positional arguments as a tuple.",
  },
  {
    question: "What happens if a function has no return statement?",
    options: ["Error is raised", "Returns 0", "Returns None", "Returns empty string"],
    correctAnswer: 2,
    explanation: "If a function has no return statement, it implicitly returns None.",
  },
];

// Full-Stack Web Dev - Quiz 1: HTTP & REST
export const httpRestQuiz: QuizQuestion[] = [
  {
    question: "Which HTTP method is used to update an existing resource?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correctAnswer: 2,
    explanation: "PUT is used to update/replace an existing resource at a specific URI.",
  },
  {
    question: "What does a 404 status code mean?",
    options: ["Server Error", "Unauthorized", "Not Found", "Bad Request"],
    correctAnswer: 2,
    explanation: "404 means the server cannot find the requested resource — 'Not Found'.",
  },
  {
    question: "Which HTTP method is idempotent?",
    options: ["POST", "PATCH", "GET", "None of these"],
    correctAnswer: 2,
    explanation: "GET is idempotent — making the same request multiple times produces the same result.",
  },
  {
    question: "What is the correct Content-Type header for JSON data?",
    options: ["text/html", "application/json", "text/json", "application/xml"],
    correctAnswer: 1,
    explanation: "application/json is the standard MIME type for JSON data.",
  },
  {
    question: "In REST, what does CRUD stand for?",
    options: ["Create, Read, Update, Deploy", "Create, Read, Update, Delete", "Connect, Read, Upload, Delete", "Create, Remove, Update, Delete"],
    correctAnswer: 1,
    explanation: "CRUD stands for Create, Read, Update, Delete — the four basic operations on data.",
  },
  {
    question: "What status code indicates a successful POST request that created a resource?",
    options: ["200 OK", "201 Created", "204 No Content", "301 Moved"],
    correctAnswer: 1,
    explanation: "201 Created indicates that the request succeeded and a new resource was created.",
  },
  {
    question: "Which header is used for authentication tokens?",
    options: ["Content-Type", "Authorization", "X-Auth", "Cookie"],
    correctAnswer: 1,
    explanation: "The Authorization header is the standard way to send authentication tokens (e.g., Bearer tokens).",
  },
  {
    question: "What is the purpose of CORS?",
    options: ["Data encryption", "Cross-origin resource sharing", "Cookie management", "Session tracking"],
    correctAnswer: 1,
    explanation: "CORS (Cross-Origin Resource Sharing) is a security mechanism that allows controlled access from different domains.",
  },
  {
    question: "Which HTTP method should be used to partially update a resource?",
    options: ["PUT", "PATCH", "POST", "UPDATE"],
    correctAnswer: 1,
    explanation: "PATCH is used for partial updates, unlike PUT which replaces the entire resource.",
  },
  {
    question: "What does a 500 status code indicate?",
    options: ["Client-side error", "Redirect", "Internal Server Error", "Authentication required"],
    correctAnswer: 2,
    explanation: "500 Internal Server Error means something went wrong on the server side.",
  },
];

// Full-Stack Web Dev - Quiz 2: React Lifecycle & Hooks
export const reactHooksBasicQuiz: QuizQuestion[] = [
  {
    question: "What hook is used to manage state in functional components?",
    options: ["useEffect", "useState", "useRef", "useContext"],
    correctAnswer: 1,
    explanation: "useState returns a state variable and a setter function to manage component state.",
  },
  {
    question: "When does useEffect run by default?",
    options: ["Only on mount", "Only on unmount", "After every render", "Before every render"],
    correctAnswer: 2,
    explanation: "Without a dependency array, useEffect runs after every render (mount and updates).",
  },
  {
    question: "What does an empty dependency array [] in useEffect mean?",
    options: ["Runs on every render", "Runs only on mount", "Never runs", "Runs on unmount"],
    correctAnswer: 1,
    explanation: "An empty dependency array makes useEffect run only once after the initial render (mount).",
  },
  {
    question: "What is the purpose of React.Fragment?",
    options: ["State management", "Group elements without adding DOM nodes", "Error boundaries", "Performance optimization"],
    correctAnswer: 1,
    explanation: "React.Fragment lets you group children elements without adding extra nodes to the DOM.",
  },
  {
    question: "Which hook provides access to the DOM directly?",
    options: ["useState", "useCallback", "useRef", "useMemo"],
    correctAnswer: 2,
    explanation: "useRef creates a mutable ref object whose .current property can hold a DOM reference.",
  },
  {
    question: "What is JSX?",
    options: ["A new programming language", "A syntax extension for JavaScript", "A CSS framework", "A build tool"],
    correctAnswer: 1,
    explanation: "JSX is a syntax extension that lets you write HTML-like code in JavaScript, which React transforms.",
  },
  {
    question: "What happens when you call setState with the same value?",
    options: ["Component re-renders", "Component doesn't re-render", "Error is thrown", "State resets"],
    correctAnswer: 1,
    explanation: "React bails out of re-rendering if the new state is the same as the current state (by Object.is comparison).",
  },
  {
    question: "What is the virtual DOM?",
    options: ["A copy of the real DOM in memory", "A CSS rendering engine", "A browser API", "A testing framework"],
    correctAnswer: 0,
    explanation: "The virtual DOM is a lightweight in-memory representation of the real DOM that React uses for efficient diffing and updates.",
  },
  {
    question: "Which is the correct way to conditionally render in JSX?",
    options: ["if/else inside JSX", "{condition && <Component />}", "switch inside JSX", "for loop in JSX"],
    correctAnswer: 1,
    explanation: "The logical && operator is commonly used for conditional rendering in JSX expressions.",
  },
  {
    question: "What is prop drilling?",
    options: ["A performance technique", "Passing props through many component levels", "A testing method", "A state pattern"],
    correctAnswer: 1,
    explanation: "Prop drilling is passing data through multiple component layers, which Context API helps avoid.",
  },
];

// JavaScript Complete - Quiz 1: Closures & Scope
export const jsClosuresQuiz: QuizQuestion[] = [
  {
    question: "What is a closure in JavaScript?",
    options: ["A function that closes the browser", "A function that has access to its outer scope variables", "A way to close a connection", "A method to end a loop"],
    correctAnswer: 1,
    explanation: "A closure is a function that retains access to variables from its outer (enclosing) scope, even after the outer function returns.",
  },
  {
    question: "What is hoisting in JavaScript?",
    options: ["Moving declarations to the top of their scope", "Importing modules", "Creating nested functions", "Error handling"],
    correctAnswer: 0,
    explanation: "Hoisting moves variable and function declarations to the top of their scope during compilation.",
  },
  {
    question: "What is the difference between let and var?",
    options: ["No difference", "let is block-scoped, var is function-scoped", "var is block-scoped, let is function-scoped", "let is faster"],
    correctAnswer: 1,
    explanation: "let has block scope (within { }), while var has function scope and is hoisted.",
  },
  {
    question: "What does 'this' refer to in an arrow function?",
    options: ["The function itself", "The global object", "The enclosing lexical context", "undefined"],
    correctAnswer: 2,
    explanation: "Arrow functions don't have their own 'this' — they inherit it from the enclosing lexical scope.",
  },
  {
    question: "What is the output of typeof null?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correctAnswer: 2,
    explanation: "This is a well-known JavaScript bug — typeof null returns 'object' due to historical implementation reasons.",
  },
  {
    question: "What is the Temporal Dead Zone?",
    options: ["A time-related API", "Period between variable hoisting and initialization for let/const", "A memory leak pattern", "A debugging zone"],
    correctAnswer: 1,
    explanation: "The TDZ is the period from entering a scope to the variable's declaration where accessing let/const throws ReferenceError.",
  },
  {
    question: "What does IIFE stand for?",
    options: ["Internal Interface Function Expression", "Immediately Invoked Function Expression", "Inline Invoked Function Execution", "Iterative Invoked Function Expression"],
    correctAnswer: 1,
    explanation: "IIFE (Immediately Invoked Function Expression) is a function that runs as soon as it's defined: (function(){})().",
  },
  {
    question: "Which keyword prevents a variable from being reassigned?",
    options: ["let", "var", "const", "static"],
    correctAnswer: 2,
    explanation: "const creates a variable that cannot be reassigned, though object properties can still be modified.",
  },
  {
    question: "What is lexical scoping?",
    options: ["Scope determined at runtime", "Scope determined by position in source code", "Global scope only", "Dynamic scope"],
    correctAnswer: 1,
    explanation: "Lexical (static) scoping means a variable's scope is determined by where it's written in the code, not where it's called.",
  },
  {
    question: "What does the spread operator (...) do?",
    options: ["Creates a closure", "Expands an iterable into individual elements", "Defines a rest parameter", "Both B and C depending on context"],
    correctAnswer: 3,
    explanation: "The ... syntax serves dual purpose: spread (expands iterables) and rest (collects arguments), depending on context.",
  },
];

// JavaScript Complete - Quiz 2: Async JavaScript
export const jsAsyncQuiz: QuizQuestion[] = [
  {
    question: "What is a Promise in JavaScript?",
    options: ["A synchronous operation", "An object representing eventual completion or failure of async operation", "A callback function", "A timer"],
    correctAnswer: 1,
    explanation: "A Promise represents a value that may be available now, in the future, or never.",
  },
  {
    question: "What are the three states of a Promise?",
    options: ["start, middle, end", "pending, fulfilled, rejected", "loading, success, error", "open, closed, cancelled"],
    correctAnswer: 1,
    explanation: "A Promise can be pending (initial), fulfilled (success), or rejected (failure).",
  },
  {
    question: "What does async/await simplify?",
    options: ["DOM manipulation", "Working with Promises", "Array operations", "CSS animations"],
    correctAnswer: 1,
    explanation: "async/await is syntactic sugar that makes Promise-based code look synchronous and easier to read.",
  },
  {
    question: "What does the event loop do?",
    options: ["Manages CSS animations", "Handles the execution order of callbacks and async tasks", "Creates new threads", "Manages DOM events only"],
    correctAnswer: 1,
    explanation: "The event loop monitors the call stack and callback queue, executing tasks in order when the stack is empty.",
  },
  {
    question: "What is the difference between microtasks and macrotasks?",
    options: ["No difference", "Microtasks run before macrotasks in each event loop cycle", "Macrotasks run first", "They run simultaneously"],
    correctAnswer: 1,
    explanation: "Microtasks (Promises) have higher priority and execute before macrotasks (setTimeout) in the event loop.",
  },
  {
    question: "What does Promise.all() do?",
    options: ["Runs promises sequentially", "Resolves when all promises resolve, rejects if any reject", "Only returns the fastest promise", "Ignores rejected promises"],
    correctAnswer: 1,
    explanation: "Promise.all() takes an array of promises and resolves when all succeed, or rejects if any single one fails.",
  },
  {
    question: "What happens if you forget to use await with an async function?",
    options: ["Error is thrown", "You get a Promise object instead of the value", "It runs synchronously", "Nothing different"],
    correctAnswer: 1,
    explanation: "Without await, you receive the Promise object itself rather than the resolved value.",
  },
  {
    question: "Where does a try/catch block go with async/await?",
    options: ["Before the async function", "Around the await expression", "After the function definition", "It's not needed"],
    correctAnswer: 1,
    explanation: "Wrap await calls in try/catch to handle potential rejections (errors) from the awaited Promise.",
  },
  {
    question: "What does setTimeout(fn, 0) do?",
    options: ["Runs fn immediately", "Defers fn to the next event loop cycle", "Does nothing", "Throws an error"],
    correctAnswer: 1,
    explanation: "setTimeout with 0ms delay defers execution to the next event loop cycle, after the current synchronous code.",
  },
  {
    question: "What is Promise.race() used for?",
    options: ["Running promises in order", "Returning the first promise to settle (resolve or reject)", "Cancelling slow promises", "Creating new promises"],
    correctAnswer: 1,
    explanation: "Promise.race() returns a promise that settles with the result of the first promise to resolve or reject.",
  },
];

// Advanced React - Quiz 1: Lifecycle & Rendering
export const reactLifecycleQuiz: QuizQuestion[] = [
  {
    question: "What triggers a React component re-render?",
    options: ["Only state changes", "State changes, prop changes, or parent re-render", "Only prop changes", "Only forced updates"],
    correctAnswer: 1,
    explanation: "A component re-renders when its state changes, its props change, or its parent component re-renders.",
  },
  {
    question: "What does React.memo() do?",
    options: ["Manages lifecycle methods", "Memoizes a component to prevent re-renders with same props", "Creates a memo note", "Stores state in memory"],
    correctAnswer: 1,
    explanation: "React.memo() is a HOC that skips re-rendering if the component's props haven't changed (shallow comparison).",
  },
  {
    question: "What is the purpose of useMemo?",
    options: ["Memoize callback functions", "Memoize expensive computations", "Create side effects", "Access DOM elements"],
    correctAnswer: 1,
    explanation: "useMemo caches the result of an expensive computation and only recalculates when dependencies change.",
  },
  {
    question: "What is reconciliation in React?",
    options: ["Error recovery", "The diffing algorithm to update the DOM efficiently", "State synchronization", "Component mounting"],
    correctAnswer: 1,
    explanation: "Reconciliation is React's process of comparing virtual DOM trees to determine the minimal changes needed to update the real DOM.",
  },
  {
    question: "When should you use useCallback?",
    options: ["Always", "When passing callbacks to optimized child components", "For all functions", "Only in class components"],
    correctAnswer: 1,
    explanation: "useCallback memoizes functions so they maintain referential equality, useful when passing to React.memo wrapped children.",
  },
  {
    question: "What is the purpose of a key prop in lists?",
    options: ["Styling", "Helps React identify which items changed, added, or removed", "Sorting", "Filtering"],
    correctAnswer: 1,
    explanation: "Keys help React's reconciliation algorithm efficiently track list items and determine what needs to re-render.",
  },
  {
    question: "What is a React portal?",
    options: ["A routing mechanism", "A way to render children outside the parent DOM hierarchy", "A state container", "A testing tool"],
    correctAnswer: 1,
    explanation: "Portals let you render a child into a different DOM node, useful for modals and tooltips that need to break out of overflow or z-index constraints.",
  },
  {
    question: "What is Suspense used for?",
    options: ["Error handling", "Showing fallback UI while waiting for lazy-loaded content", "State management", "Routing"],
    correctAnswer: 1,
    explanation: "Suspense lets you show a fallback (like a loading spinner) while waiting for lazy-loaded components or data to resolve.",
  },
  {
    question: "What is the difference between controlled and uncontrolled components?",
    options: ["No difference", "Controlled components have state managed by React, uncontrolled use DOM directly", "Uncontrolled is always better", "Controlled uses refs"],
    correctAnswer: 1,
    explanation: "Controlled components have their state managed by React via state/props, while uncontrolled components store state in the DOM (using refs).",
  },
  {
    question: "What is concurrent rendering in React 18?",
    options: ["Multi-threaded rendering", "React can interrupt and resume rendering work", "Server-side rendering", "Parallel DOM updates"],
    correctAnswer: 1,
    explanation: "Concurrent rendering allows React to interrupt long-running renders to handle more urgent updates, improving responsiveness.",
  },
];

// Advanced React - Quiz 2: Hooks & Patterns
export const reactPatternsQuiz: QuizQuestion[] = [
  {
    question: "What is the compound components pattern?",
    options: ["Using many components together", "Components that share implicit state through a parent", "Combining CSS with components", "Using multiple hooks"],
    correctAnswer: 1,
    explanation: "Compound components share implicit state through a parent, allowing flexible API design (like <Select> and <Option>).",
  },
  {
    question: "What is a render prop?",
    options: ["A CSS property", "A prop that is a function returning React elements", "A lifecycle method", "A routing technique"],
    correctAnswer: 1,
    explanation: "A render prop is a function prop that a component uses to know what to render, enabling code sharing between components.",
  },
  {
    question: "Why should you avoid creating objects in JSX props?",
    options: ["Syntax error", "Creates new references each render, causing unnecessary re-renders", "Performance is unaffected", "It's invalid JSX"],
    correctAnswer: 1,
    explanation: "Inline objects/arrays in JSX create new references every render, breaking memoization in child components.",
  },
  {
    question: "What is a custom hook?",
    options: ["A built-in React hook", "A function starting with 'use' that composes other hooks", "A class method", "A DOM event handler"],
    correctAnswer: 1,
    explanation: "Custom hooks are functions prefixed with 'use' that encapsulate reusable stateful logic using other hooks.",
  },
  {
    question: "When should you use Context vs prop drilling?",
    options: ["Always use Context", "Context for widely shared data, props for component-specific data", "Never use Context", "Props are deprecated"],
    correctAnswer: 1,
    explanation: "Context is best for global/widely shared data (theme, auth). Props are preferable for component-specific data to keep components decoupled.",
  },
  {
    question: "What is the provider pattern?",
    options: ["A server rendering pattern", "Wrapping a component tree with a context provider to share state", "A testing pattern", "A routing pattern"],
    correctAnswer: 1,
    explanation: "The provider pattern uses React Context to wrap a subtree with shared state that any descendant can consume.",
  },
  {
    question: "What is the purpose of useReducer over useState?",
    options: ["useReducer is always faster", "Better for complex state logic with multiple sub-values", "useReducer replaces Redux", "No practical difference"],
    correctAnswer: 1,
    explanation: "useReducer centralizes complex state transitions and is preferable when state logic involves multiple sub-values or actions.",
  },
  {
    question: "What is the hook exhaustive-deps rule?",
    options: ["A styling convention", "ESLint rule ensuring all dependencies are listed in hooks", "A testing requirement", "A TypeScript feature"],
    correctAnswer: 1,
    explanation: "The exhaustive-deps ESLint rule warns when hook dependency arrays are missing values, preventing stale closure bugs.",
  },
  {
    question: "What is the Container/Presentational pattern?",
    options: ["A CSS layout technique", "Separating data logic (container) from UI rendering (presentational)", "A testing strategy", "A routing approach"],
    correctAnswer: 1,
    explanation: "This pattern separates concerns: containers handle data/state, presentational components only handle rendering UI.",
  },
  {
    question: "How do you prevent a context from causing unnecessary re-renders?",
    options: ["You can't", "Split contexts and memoize values", "Use global state only", "Avoid context entirely"],
    correctAnswer: 1,
    explanation: "Split large contexts into separate ones for different data, and memoize context values to prevent consumers from re-rendering unnecessarily.",
  },
];

// Data Science - Quiz 1: Statistics & Probability
export const statisticsQuiz: QuizQuestion[] = [
  {
    question: "What is the mean of the dataset [2, 4, 6, 8, 10]?",
    options: ["4", "5", "6", "8"],
    correctAnswer: 2,
    explanation: "Mean = sum / count = (2+4+6+8+10) / 5 = 30 / 5 = 6.",
  },
  {
    question: "What is the median of [3, 1, 7, 5, 9]?",
    options: ["3", "5", "7", "25"],
    correctAnswer: 1,
    explanation: "Sort the data [1, 3, 5, 7, 9]. The middle value is 5.",
  },
  {
    question: "What does standard deviation measure?",
    options: ["Central tendency", "Spread/dispersion of data from the mean", "Data frequency", "Data correlation"],
    correctAnswer: 1,
    explanation: "Standard deviation quantifies how spread out data points are from the mean — higher values indicate more variability.",
  },
  {
    question: "What type of correlation has a negative slope?",
    options: ["Positive correlation", "Negative correlation", "No correlation", "Perfect correlation"],
    correctAnswer: 1,
    explanation: "Negative correlation means as one variable increases, the other decreases — the scatter plot trends downward.",
  },
  {
    question: "What is a p-value in hypothesis testing?",
    options: ["The probability of the data being correct", "Probability of observing results as extreme as obtained, if null hypothesis is true", "The error rate", "The confidence level"],
    correctAnswer: 1,
    explanation: "A p-value measures the probability of seeing results at least as extreme as observed, assuming the null hypothesis is true.",
  },
  {
    question: "What is the normal distribution also called?",
    options: ["Uniform distribution", "Bell curve / Gaussian distribution", "Poisson distribution", "Exponential distribution"],
    correctAnswer: 1,
    explanation: "The normal distribution is called a bell curve or Gaussian distribution, characterized by its symmetric bell shape.",
  },
  {
    question: "What is the mode of [1, 2, 2, 3, 3, 3, 4]?",
    options: ["1", "2", "3", "4"],
    correctAnswer: 2,
    explanation: "The mode is the value that appears most frequently. 3 appears three times, more than any other value.",
  },
  {
    question: "What does R² (R-squared) represent?",
    options: ["Correlation coefficient", "Proportion of variance explained by the model", "Error rate", "Sample size"],
    correctAnswer: 1,
    explanation: "R² indicates how well a model explains the variation in the data. An R² of 0.85 means 85% of variance is explained.",
  },
  {
    question: "What is a Type I error?",
    options: ["Failing to reject a false null hypothesis", "Rejecting a true null hypothesis (false positive)", "A coding error", "A data entry error"],
    correctAnswer: 1,
    explanation: "A Type I error (false positive) occurs when you reject the null hypothesis even though it's actually true.",
  },
  {
    question: "What is the interquartile range (IQR)?",
    options: ["Max - Min", "Q3 - Q1", "Mean - Median", "Q2 - Q1"],
    correctAnswer: 1,
    explanation: "IQR = Q3 - Q1, representing the range of the middle 50% of data. It's resistant to outliers.",
  },
];

// Data Science - Quiz 2: Pandas & NumPy
export const pandasNumpyQuiz: QuizQuestion[] = [
  {
    question: "How do you select a column 'name' from a Pandas DataFrame df?",
    options: ["df.get('name')", "df['name']", "df.column('name')", "df.select('name')"],
    correctAnswer: 1,
    explanation: "df['name'] or df.name are the standard ways to select a column in Pandas.",
  },
  {
    question: "What does df.dropna() do?",
    options: ["Drops all columns", "Removes rows with missing values", "Fills missing values", "Drops duplicate rows"],
    correctAnswer: 1,
    explanation: "dropna() removes rows (by default) that contain any missing (NaN) values.",
  },
  {
    question: "How do you create a NumPy array of zeros with shape (3, 4)?",
    options: ["np.zeros(3, 4)", "np.zeros((3, 4))", "np.array(zeros, (3, 4))", "np.create_zeros(3, 4)"],
    correctAnswer: 1,
    explanation: "np.zeros((3, 4)) creates a 3x4 array filled with zeros. The shape is passed as a tuple.",
  },
  {
    question: "What does df.groupby('column').mean() do?",
    options: ["Sorts by column", "Groups data by column values and calculates mean for each group", "Filters by mean", "Renames columns"],
    correctAnswer: 1,
    explanation: "groupby splits the DataFrame into groups based on column values, then mean() computes the average for each group.",
  },
  {
    question: "What is broadcasting in NumPy?",
    options: ["Sending data over network", "Automatically expanding arrays to compatible shapes for operations", "Printing arrays", "Copying arrays"],
    correctAnswer: 1,
    explanation: "Broadcasting allows NumPy to perform operations on arrays of different shapes by expanding the smaller array.",
  },
  {
    question: "How do you merge two DataFrames on a common column?",
    options: ["df1.join(df2)", "pd.merge(df1, df2, on='column')", "df1.append(df2)", "df1.combine(df2)"],
    correctAnswer: 1,
    explanation: "pd.merge() joins DataFrames on specified columns, similar to SQL JOIN operations.",
  },
  {
    question: "What does df.describe() return?",
    options: ["Column names", "Summary statistics (count, mean, std, min, max, quartiles)", "Data types", "Missing value counts"],
    correctAnswer: 1,
    explanation: "describe() generates descriptive statistics including count, mean, standard deviation, min, max, and percentiles.",
  },
  {
    question: "What is the difference between loc and iloc?",
    options: ["No difference", "loc uses labels, iloc uses integer positions", "iloc uses labels, loc uses positions", "loc is faster"],
    correctAnswer: 1,
    explanation: "loc selects by label-based indexing, iloc selects by integer position-based indexing.",
  },
  {
    question: "How do you apply a function to every element in a DataFrame column?",
    options: ["df['col'].map(func)", "df['col'].apply(func)", "df['col'].for_each(func)", "Both A and B"],
    correctAnswer: 3,
    explanation: "Both map() and apply() can apply a function element-wise. map() is for Series, apply() works on both Series and DataFrames.",
  },
  {
    question: "What does np.reshape() do?",
    options: ["Sorts the array", "Changes the array's shape without changing data", "Resizes by adding elements", "Flattens the array"],
    correctAnswer: 1,
    explanation: "reshape() changes the shape of an array while keeping the same data — the total number of elements must remain the same.",
  },
];

// Node.js - Quiz 1: REST API Principles
export const restPrinciplesQuiz: QuizQuestion[] = [
  {
    question: "What does REST stand for?",
    options: ["Remote Execution State Transfer", "Representational State Transfer", "Request State Transaction", "Resource State Transfer"],
    correctAnswer: 1,
    explanation: "REST stands for Representational State Transfer, an architectural style for web services.",
  },
  {
    question: "Which HTTP method should be used for creating a new resource?",
    options: ["GET", "PUT", "POST", "PATCH"],
    correctAnswer: 2,
    explanation: "POST is conventionally used to create new resources. The server typically assigns the resource's URI.",
  },
  {
    question: "What makes an API RESTful?",
    options: ["Using JSON only", "Statelessness, resource-based URIs, standard HTTP methods", "Using Express.js", "Having documentation"],
    correctAnswer: 1,
    explanation: "RESTful APIs are stateless, use resource-based URIs, leverage standard HTTP methods, and support representations.",
  },
  {
    question: "What is middleware in Express.js?",
    options: ["A database", "Functions that execute during the request-response cycle", "A templating engine", "A routing library"],
    correctAnswer: 1,
    explanation: "Middleware functions have access to req, res, and next, and can modify the request/response or end the cycle.",
  },
  {
    question: "What is the purpose of API versioning?",
    options: ["Performance improvement", "Allowing changes without breaking existing clients", "Security enhancement", "Data compression"],
    correctAnswer: 1,
    explanation: "API versioning (e.g., /api/v1/) allows you to make breaking changes in new versions while maintaining backward compatibility.",
  },
  {
    question: "What status code should be returned for a successful DELETE?",
    options: ["200 OK", "204 No Content", "202 Accepted", "All are acceptable"],
    correctAnswer: 3,
    explanation: "All three are acceptable: 200 (with response body), 204 (without body), or 202 (if deletion is queued).",
  },
  {
    question: "What is rate limiting used for?",
    options: ["Speeding up responses", "Preventing abuse by limiting request frequency", "Data validation", "Authentication"],
    correctAnswer: 1,
    explanation: "Rate limiting restricts the number of requests a client can make in a time window, preventing abuse and ensuring fair usage.",
  },
  {
    question: "What is the Express.js next() function?",
    options: ["Sends a response", "Passes control to the next middleware function", "Restarts the server", "Creates a new route"],
    correctAnswer: 1,
    explanation: "next() passes control to the next middleware/route handler in the chain. Without it, the request hangs.",
  },
  {
    question: "What is HATEOAS?",
    options: ["A security protocol", "Hypermedia As The Engine Of Application State", "A testing framework", "A database pattern"],
    correctAnswer: 1,
    explanation: "HATEOAS is a REST constraint where API responses include links to related actions/resources, making the API self-discoverable.",
  },
  {
    question: "What is request validation?",
    options: ["Checking user authentication", "Verifying request data meets expected format and constraints", "Monitoring API performance", "Rate limiting"],
    correctAnswer: 1,
    explanation: "Request validation checks that incoming data (body, params, query) conforms to expected types, formats, and constraints.",
  },
];

// Node.js - Quiz 2: Node.js Internals
export const nodeInternalsQuiz: QuizQuestion[] = [
  {
    question: "What is the event loop in Node.js?",
    options: ["A JavaScript loop construct", "A mechanism that handles async callbacks and I/O operations", "A CPU scheduler", "A memory manager"],
    correctAnswer: 1,
    explanation: "The event loop is Node's core mechanism for handling non-blocking I/O by offloading operations and executing their callbacks.",
  },
  {
    question: "What is the difference between process.nextTick() and setImmediate()?",
    options: ["No difference", "nextTick fires before setImmediate in the event loop", "setImmediate fires first", "They are aliases"],
    correctAnswer: 1,
    explanation: "process.nextTick() callbacks execute before setImmediate() — nextTick runs between event loop phases, setImmediate runs in the check phase.",
  },
  {
    question: "What is a Buffer in Node.js?",
    options: ["A temporary variable", "A way to handle binary data directly in memory", "A caching mechanism", "A file system API"],
    correctAnswer: 1,
    explanation: "Buffers represent fixed-length sequences of bytes, used for handling binary data like file I/O and network streams.",
  },
  {
    question: "What are Streams in Node.js?",
    options: ["CSS animations", "Objects for reading/writing data piece by piece", "Database connections", "API endpoints"],
    correctAnswer: 1,
    explanation: "Streams process data in chunks rather than loading everything into memory, essential for handling large files.",
  },
  {
    question: "What is the cluster module used for?",
    options: ["Database clustering", "Creating child processes to handle load across CPU cores", "File organization", "Error clustering"],
    correctAnswer: 1,
    explanation: "The cluster module forks the Node.js process to create workers that share the same port, utilizing multiple CPU cores.",
  },
  {
    question: "What is libuv?",
    options: ["A JavaScript library", "The C library that provides Node.js with async I/O and event loop", "A UV light library", "A rendering engine"],
    correctAnswer: 1,
    explanation: "libuv is the cross-platform C library that provides Node.js with asynchronous I/O, the event loop, and thread pool.",
  },
  {
    question: "What is the Worker Threads module?",
    options: ["Web Workers", "Enables multi-threading for CPU-intensive tasks", "Thread pool management", "Async iterator"],
    correctAnswer: 1,
    explanation: "Worker Threads allow running JavaScript in parallel threads, useful for CPU-intensive operations without blocking the event loop.",
  },
  {
    question: "What is the difference between CommonJS and ES Modules?",
    options: ["No difference", "CommonJS uses require(), ESM uses import/export", "ESM uses require()", "CommonJS is newer"],
    correctAnswer: 1,
    explanation: "CommonJS (require/module.exports) is Node's original module system. ES Modules (import/export) is the JavaScript standard.",
  },
  {
    question: "What does the --inspect flag do?",
    options: ["Inspects file system", "Enables debugging with Chrome DevTools", "Validates code syntax", "Runs tests"],
    correctAnswer: 1,
    explanation: "The --inspect flag starts Node.js with a debugging protocol, allowing you to debug with Chrome DevTools or VS Code.",
  },
  {
    question: "What is backpressure in streams?",
    options: ["Memory overflow", "When data is written faster than it can be consumed", "Network latency", "CPU throttling"],
    correctAnswer: 1,
    explanation: "Backpressure occurs when data is produced faster than it can be consumed, and Node.js streams handle this with internal buffering and flow control.",
  },
];

// Map quiz IDs to their question sets
export const quizQuestionsMap: Record<string, QuizQuestion[]> = {
  // Python Fundamentals
  "python-fundamentals__Python Data Types & Syntax Quiz": pythonDataTypesQuiz,
  "python-fundamentals__Control Flow & Functions Quiz": pythonControlFlowQuiz,
  // Full-Stack Web Dev
  "fullstack-web-dev__HTTP & REST Principles Quiz": httpRestQuiz,
  "fullstack-web-dev__React Lifecycle & Hooks Quiz": reactHooksBasicQuiz,
  // JavaScript Complete
  "javascript-mastery__Closures & Scope Quiz": jsClosuresQuiz,
  "javascript-mastery__Async JavaScript Quiz": jsAsyncQuiz,
  // Advanced React
  "react-advanced__React Lifecycle & Rendering Quiz": reactLifecycleQuiz,
  "react-advanced__Hooks & Patterns Quiz": reactPatternsQuiz,
  // Data Science
  "data-science-python__Statistics & Probability Quiz": statisticsQuiz,
  "data-science-python__Pandas & NumPy Operations Quiz": pandasNumpyQuiz,
  // Node.js Backend
  "nodejs-backend__REST API Principles Quiz": restPrinciplesQuiz,
  "nodejs-backend__Node.js Internals Quiz": nodeInternalsQuiz,
};
